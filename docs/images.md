# Adding photos

1. Put the original (JPG/PNG/WebP, ideally ≥ 2000 px wide) in `src/images/originals/` **or** give a URL the business
   owns or has a licence for.
2. Add an entry to `src/images/images.json`:
   ```json
   "svc-louvre": { "file": "originals/bioclimatic-pergola-arabian-ranches.jpg", "name": "bioclimatic-pergola-arabian-ranches-villa",
                   "source": "https://…optional…", "licence": "Own project photo", "credit": "" }
   ```
   The key must match the one used in the page (`svc-louvre`, `svc-fixed`, `svc-glassroof`, `svc-glassroom`,
   `svc-sliding`, `detail-*`, `use-*`). `name` becomes the SEO file name.
3. Build: AVIF + WebP at 480/800/1200/1600/2000 px are generated with width/height set (no layout shift).

Never caption a stock or AI image as a completed project. Project photos go on `/projects/` with location and system.
