# Deployment, backup and rollback

## Overview

1. Changes are merged into `main` on GitHub.
2. GitHub Actions (`build-deploy.yml`) installs dependencies, builds the static site, fails the run on SEO or
   form-test errors, and publishes the result to the `production` branch (`site/` = web root, `deploy/` = scripts).
3. A cPanel cron job runs `deploy/deploy.sh` every 15 minutes. It exits immediately unless `production` has a
   new commit. When it does, it:
   - fetches into a private clone at `~/.ecosmartline/deploy/repo` (never inside the web root),
   - validates the release (required files, at least 10 pages, build id present),
   - backs up the whole web root to `~/.ecosmartline/deploy/backups/docroot-<time>-<sha>.tar.gz` (keeps 10),
   - copies new files in and removes **only** files that the previous deploy created and the new release no
     longer contains,
   - checks `SITE_URL/` returns 200 and `SITE_URL/build-info.json` shows the new build id,
   - rolls back automatically if the check fails, and pauses that commit until a newer one is pushed.

Never touched by deploys: `.well-known/`, `cgi-bin/`, `uploads/`, `.user.ini`, `php.ini`, `error_log`,
`.htpasswd`, Google/Bing verification files, and anything that a previous deploy did not create.
No `git reset`, `git clean` or `rm -rf` is ever run in the web root.

## One-time server setup (cPanel account that owns ecosmartline.ae)

1. **Confirm the document root** in cPanel › Domains (for a main domain usually `/home/USER/public_html`).
2. **Create** `~/.ecosmartline/deploy.env` from `deploy/deploy.env.example` (File Manager › show hidden files),
   set `DOCROOT`, then permissions `600`.
3. **Create** `~/.ecosmartline/config.php` from `deploy/config.example.php`, set the SMTP mailbox and password
   (type the password in File Manager yourself), permissions `600`.
4. **Back up and archive the old website (needs owner approval):** run once
   `bash ~/.ecosmartline/deploy/repo/deploy/deploy.sh --archive-legacy`
   This makes a full `.tar.gz` of the web root and **moves** (does not delete) the old files to
   `~/.ecosmartline/legacy-<time>/`. Verification files and `.well-known` stay in place.
   Without shell access this can be run as a one-off cron job (set it for the next minute, then remove it).
5. **Add the cron job** from `deploy/cron.txt` (cPanel › Cron Jobs). The first run clones the repository and deploys.
6. Check `~/.ecosmartline/deploy/deploy.log` for `deployed … OK`.

## Everyday commands (cron one-offs or Terminal if enabled)

| Command | Effect |
| --- | --- |
| `deploy.sh --status` | Deployed commit, latest backups, last log lines |
| `deploy.sh --dry-run` | Shows what the next deploy would change; changes nothing |
| `deploy.sh --force` | Redeploy even if the commit is unchanged |
| `deploy.sh --rollback` | Restore the latest backup and pause auto-deploy until a newer commit is pushed |
| `deploy.sh --rollback <file>` | Restore a specific backup |

Full path: `~/.ecosmartline/deploy/repo/deploy/deploy.sh`.

**Rollback via GitHub (preferred):** revert the bad commit on `main`; the fixed build reaches production on the next
cron run. Use `--rollback` for emergencies.

## Logs

| File | Content |
| --- | --- |
| `~/.ecosmartline/deploy/deploy.log` | Every deploy, backup, removal, health check and rollback |
| `~/.ecosmartline/deploy/cron.out` | Raw cron output (errors only, normally empty) |
| `~/.ecosmartline/storage/mail-errors.log` | SMTP failures from the enquiry form |
| `~/.ecosmartline/storage/enquiries-YYYY-MM.jsonl` | Backup copy of every enquiry (in case an email is lost) |
| GitHub › Actions | Build, SEO checks, form tests, publishing; weekly SEO reports as artifacts |

## Tested scenarios (local simulation, 7 Dec 2026)

Legacy archive (files moved, verification file and `uploads/` kept) · first deploy · no-change run exits silently ·
release that drops a page removes only that page · failed health check rolls back and skips that commit on the next
run · manual `--rollback` restores the previous release · `--dry-run` lists changes without applying them.
