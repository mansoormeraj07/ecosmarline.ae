#!/bin/bash
# =============================================================================
# Eco Smart Line — safe pull-based deployment for cPanel (no SSH needed).
#
# Run by cron every 15 minutes. It deploys ONLY when the `production` branch on
# GitHub has a new commit. Every deploy:
#   1. fetches the branch into a private clone (never inside the web root),
#   2. validates the build (required files, matching commit),
#   3. backs up the current web root to a .tar.gz,
#   4. copies new files in, and removes only files that the PREVIOUS deploy put
#      there and the new one no longer has (uploads, verification files,
#      .well-known, config and anything else are never touched),
#   5. checks the live site, and rolls back automatically if it fails.
#
# Usage:
#   deploy.sh                 normal run (cron)
#   deploy.sh --force         redeploy even if the commit has not changed
#   deploy.sh --dry-run       show what would change, change nothing
#   deploy.sh --status        print deployed commit and recent backups
#   deploy.sh --rollback [file]  restore the latest (or given) backup and pause
#                             auto-deploy of the current commit until a newer one is pushed
#   deploy.sh --archive-legacy  ONE-TIME: move files that are NOT part of the deployed release
#                             (the old website) into ~/.ecosmartline/legacy-<time>/ (no deletion).
#                             Only run after the owner approves.
#
# Settings are read from ~/.ecosmartline/deploy.env (outside the web root):
#   DOCROOT=/home/USER/public_html      # document root of ecosmartline.ae
#   SITE_URL=https://ecosmartline.ae
#   REPO_URL=https://github.com/mansoormeraj07/ecosmarline.ae.git
#   BRANCH=production
#   KEEP_BACKUPS=10
# =============================================================================

main() {
  set -Eeuo pipefail
  umask 022

  local STATE_DIR="$HOME/.ecosmartline"
  local ENV_FILE="$STATE_DIR/deploy.env"
  [ -f "$ENV_FILE" ] && . "$ENV_FILE"

  : "${DOCROOT:?Set DOCROOT in $ENV_FILE}"
  : "${SITE_URL:=https://ecosmartline.ae}"
  : "${REPO_URL:=https://github.com/mansoormeraj07/ecosmarline.ae.git}"
  : "${BRANCH:=production}"
  : "${KEEP_BACKUPS:=10}"

  local DEPLOY_DIR="$STATE_DIR/deploy"
  local CLONE="$DEPLOY_DIR/repo"
  local BACKUPS="$DEPLOY_DIR/backups"
  local LOG="$DEPLOY_DIR/deploy.log"
  local LOCK="$DEPLOY_DIR/deploy.lock"
  local SHA_FILE="$DEPLOY_DIR/deployed_sha"
  local MANIFEST="$DEPLOY_DIR/manifest.txt"
  local SKIP_FILE="$DEPLOY_DIR/skip_sha"
  mkdir -p "$DEPLOY_DIR" "$BACKUPS"
  chmod 700 "$STATE_DIR" "$DEPLOY_DIR"

  local MODE="${1:-run}"
  log() { printf '%s [%s] %s\n' "$(date '+%Y-%m-%d %H:%M:%S %z')" "$MODE" "$*" >> "$LOG"; [ -t 1 ] && printf '%s\n' "$*"; return 0; }
  fail() { log "ERROR: $*"; exit 1; }

  # Paths in the web root that deployment must never modify or remove.
  local PROTECT_RE='^(\.well-known|cgi-bin|uploads|\.user\.ini|php\.ini|error_log|\.htpasswd|google[0-9a-f]+\.html|BingSiteAuth\.xml|\.ecosmartline)(/|$)'

  # Single instance only.
  exec 9>"$LOCK"
  if ! flock -n 9; then log "another deploy is running; skipping"; exit 0; fi

  [ -d "$DOCROOT" ] || fail "DOCROOT $DOCROOT does not exist"
  case "$DOCROOT" in "$HOME"/*) ;; *) fail "DOCROOT must be inside $HOME";; esac

  if [ "$MODE" = "--status" ]; then
    echo "Deployed commit: $(cat "$SHA_FILE" 2>/dev/null || echo none)"
    echo "Backups:"; ls -1t "$BACKUPS" | head -n 10
    echo "Last log lines:"; tail -n 15 "$LOG" 2>/dev/null || true
    exit 0
  fi

  if [ "$MODE" = "--rollback" ]; then
    local target="${2:-$(ls -1t "$BACKUPS"/docroot-*.tar.gz 2>/dev/null | head -n 1)}"
    [ -n "$target" ] && [ -f "$target" ] || fail "no backup to roll back to"
    cat "$SHA_FILE" > "$SKIP_FILE" 2>/dev/null || true
    restore "$target"
    echo "Rolled back to $target. Auto-deploy resumes when a newer commit reaches $BRANCH (or run --force)."
    exit 0
  fi

  if [ "$MODE" = "--archive-legacy" ]; then
    local dest="$STATE_DIR/legacy-$(date +%Y%m%d-%H%M%S)"
    mkdir -p "$dest"
    log "archiving legacy site files from $DOCROOT to $dest"
    tar -czf "$dest/full-docroot-backup.tar.gz" -C "$DOCROOT" .
    local moved=0 tops entry name
    # Top-level names that belong to the current deployed release are kept in place.
    tops="$(mktemp)"
    [ -f "$MANIFEST" ] && cut -d/ -f1 "$MANIFEST" | sort -u > "$tops"
    for entry in "$DOCROOT"/* "$DOCROOT"/.[!.]* "$DOCROOT"/..?*; do
      [ -e "$entry" ] || continue
      name="${entry#"$DOCROOT"/}"
      if [[ "$name" =~ $PROTECT_RE ]]; then continue; fi
      if grep -qxF -- "$name" "$tops"; then continue; fi
      mv -- "$entry" "$dest/"
      moved=$((moved + 1))
      log "archived $name"
    done
    rm -f "$tops"
    log "archived $moved top-level entries; full tarball at $dest/full-docroot-backup.tar.gz"
    echo "Legacy files moved to $dest."
    exit 0
  fi

  # ---- fetch ----
  if [ ! -d "$CLONE/.git" ]; then
    log "cloning $REPO_URL ($BRANCH)"
    git clone --quiet --depth 1 --branch "$BRANCH" --single-branch "$REPO_URL" "$CLONE" >> "$LOG" 2>&1 || fail "clone failed"
  fi
  git -C "$CLONE" fetch --quiet --depth 1 origin "$BRANCH" >> "$LOG" 2>&1 || fail "fetch failed"
  local REMOTE; REMOTE="$(git -C "$CLONE" rev-parse FETCH_HEAD)"
  local CURRENT; CURRENT="$(cat "$SHA_FILE" 2>/dev/null || echo none)"

  if [ "$MODE" != "--force" ] && [ "$MODE" != "--dry-run" ]; then
    [ "$REMOTE" = "$CURRENT" ] && exit 0                                   # nothing new; stay quiet
    [ "$REMOTE" = "$(cat "$SKIP_FILE" 2>/dev/null)" ] && exit 0            # failed or rolled back; wait for a newer commit
  fi
  log "new commit $REMOTE (deployed: $CURRENT)"
  git -C "$CLONE" checkout --quiet --force --detach FETCH_HEAD   # private clone only, never the web root

  local SRC="$CLONE/site"
  # ---- validate ----
  for f in index.html .htaccess sitemap.xml robots.txt 404.html build-info.json api/quote.php; do
    [ -e "$SRC/$f" ] || fail "release is missing $f; aborting"
  done
  local BUILD_ID; BUILD_ID="$(grep -o '"commit": *"[0-9a-f]\{7,40\}"' "$SRC/build-info.json" | grep -o '[0-9a-f]\{7,40\}' || true)"
  [ -n "$BUILD_ID" ] || fail "build-info.json has no commit id; aborting"
  local count; count=$(find "$SRC" -name 'index.html' | wc -l)
  [ "$count" -ge 10 ] || fail "only $count pages in release; aborting"

  local NEW_MANIFEST; NEW_MANIFEST="$(mktemp)"
  (cd "$SRC" && find . -type f -printf '%P\n' | LC_ALL=C sort) > "$NEW_MANIFEST"

  local REMOVE_LIST; REMOVE_LIST="$(mktemp)"
  if [ -f "$MANIFEST" ]; then
    LC_ALL=C comm -23 "$MANIFEST" "$NEW_MANIFEST" | grep -Ev "$PROTECT_RE" > "$REMOVE_LIST" || true
  fi

  if [ "$MODE" = "--dry-run" ]; then
    echo "Would deploy $REMOTE to $DOCROOT"
    echo "Files in release: $(wc -l < "$NEW_MANIFEST")"
    echo "Files that would be removed (from previous deploy only):"; cat "$REMOVE_LIST"
    rm -f "$NEW_MANIFEST" "$REMOVE_LIST"
    exit 0
  fi

  # ---- backup ----
  local STAMP; STAMP="$(date +%Y%m%d-%H%M%S)"
  local BACKUP="$BACKUPS/docroot-$STAMP-${CURRENT:0:7}.tar.gz"
  tar -czf "$BACKUP" -C "$DOCROOT" . 2>>"$LOG" || fail "backup failed; nothing changed"
  cp -f "$MANIFEST" "$BACKUP.manifest" 2>/dev/null || : > "$BACKUP.manifest"
  echo "$CURRENT" > "$BACKUP.sha"
  log "backup written: $BACKUP"

  # ---- sync ----
  if command -v rsync >/dev/null 2>&1; then
    rsync -a --exclude='.git' "$SRC"/ "$DOCROOT"/ >> "$LOG" 2>&1 || { log "copy failed; restoring backup"; echo "$REMOTE" > "$SKIP_FILE"; restore "$BACKUP"; exit 1; }
  else
    cp -a "$SRC"/. "$DOCROOT"/ >> "$LOG" 2>&1 || { log "copy failed; restoring backup"; echo "$REMOTE" > "$SKIP_FILE"; restore "$BACKUP"; exit 1; }
  fi
  while IFS= read -r rel; do
    [ -n "$rel" ] || continue
    case "$rel" in *..*) continue;; esac
    rm -f -- "$DOCROOT/$rel" && log "removed stale file $rel"
  done < "$REMOVE_LIST"
  find "$DOCROOT" -mindepth 1 -type d -empty -not -path "$DOCROOT/.well-known*" -not -path "$DOCROOT/uploads*" -delete 2>/dev/null || true
  mv -f "$NEW_MANIFEST" "$MANIFEST"
  rm -f "$REMOVE_LIST"
  echo "$REMOTE" > "$SHA_FILE"

  # ---- health check ----
  sleep 2
  local live
  live="$(curl -fsS --max-time 20 -H 'Cache-Control: no-cache' "$SITE_URL/build-info.json?ts=$STAMP" 2>>"$LOG" || true)"
  local home_code
  home_code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$SITE_URL/" 2>/dev/null || true)"
  if [[ "$live" == *"$BUILD_ID"* ]] && [ "$home_code" = "200" ]; then
    log "deployed $REMOTE (source ${BUILD_ID:0:7}) OK (home $home_code)"
    indexnow_ping "$SRC" || true
  else
    log "health check failed (home $home_code, build-info: ${live:0:120}); rolling back"
    echo "$REMOTE" > "$SKIP_FILE"
    restore "$BACKUP"
    exit 1
  fi

  # ---- prune old backups ----
  ls -1t "$BACKUPS"/docroot-*.tar.gz 2>/dev/null | tail -n +"$((KEEP_BACKUPS + 1))" | while read -r old; do
    rm -f -- "$old" "$old.manifest" "$old.sha"; log "pruned $old"
  done
}

# Tell IndexNow search engines (Bing and others) that the sitemap URLs changed. Best effort, never fails a deploy.
indexnow_ping() {
  local src="$1" key host urls
  key="$(grep -o '"indexNowKey": *"[0-9a-f]\{8,64\}"' "$src/build-info.json" | grep -o '[0-9a-f]\{8,64\}' | tail -n 1 || true)"
  [ -n "$key" ] && [ -f "$src/$key.txt" ] || return 0
  host="${SITE_URL#https://}"; host="${host%%/*}"
  urls="$(grep -o '<loc>[^<]*</loc>' "$src/sitemap.xml" | sed 's#</\?loc>##g' | head -n 1000 | sed 's/.*/"&"/' | paste -sd, -)"
  [ -n "$urls" ] || return 0
  local code
  code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 -H 'Content-Type: application/json; charset=utf-8' \
    -d "{\"host\":\"$host\",\"key\":\"$key\",\"keyLocation\":\"$SITE_URL/$key.txt\",\"urlList\":[$urls]}" \
    https://api.indexnow.org/indexnow 2>/dev/null || true)"
  log "IndexNow ping: HTTP $code"
}

# Restore a backup tarball: remove files the failed deploy added, then extract the backup over the web root.
restore() {
  local backup="$1"
  [ -f "$backup" ] || { log "restore: $backup not found"; return 1; }
  local cur="$DEPLOY_DIR/manifest.txt" rel
  if [ -f "$cur" ] && [ -f "$backup.manifest" ]; then
    # Files the failed release added (not present in the backup's manifest) are removed first.
    # (No process substitution: /dev/fd is not available inside CageFS cron.)
    local a b added
    a="$(mktemp)"; b="$(mktemp)"; added="$(mktemp)"
    LC_ALL=C sort "$cur" > "$a"; LC_ALL=C sort "$backup.manifest" > "$b"
    LC_ALL=C comm -23 "$a" "$b" > "$added" || true
    while IFS= read -r rel; do
      [ -n "$rel" ] || continue
      [[ "$rel" =~ $PROTECT_RE ]] && continue
      case "$rel" in *..*) continue;; esac
      rm -f -- "$DOCROOT/$rel" || true
    done < "$added"
    rm -f "$a" "$b" "$added"
  fi
  if ! tar -xzf "$backup" -C "$DOCROOT" >> "$LOG" 2>&1; then
    log "restore: extracting $backup FAILED — restore manually from this file"
    return 1
  fi
  find "$DOCROOT" -mindepth 1 -type d -empty -not -path "$DOCROOT/.well-known*" -not -path "$DOCROOT/uploads*" -delete 2>/dev/null || true
  cp -f "$backup.manifest" "$cur" 2>/dev/null || true
  cp -f "$backup.sha" "$DEPLOY_DIR/deployed_sha" 2>/dev/null || true
  log "restored $backup"
  return 0
}

main "$@"
