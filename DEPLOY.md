# Deploying Smart File Finder Website & Installer

Follow these numbered steps to deploy the website on **Cloudflare Pages** and host the Windows installer on **Cloudflare R2**.

## 1. Create a GitHub repository for the website
1. Create a **separate** GitHub repository for `smart-file-finder-site` (never put the desktop app source or the 2 GB installer binary inside this repo).
2. Push this folder to the new GitHub repository:
   ```bash
   git remote add origin https://github.com/<your-username>/smart-file-finder-site.git
   git branch -M main
   git push -u origin main
   ```

## 2. Create a Cloudflare Pages project
1. Log in to the Cloudflare dashboard and go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select your `smart-file-finder-site` repository.
3. Configure the build settings:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Add environment variable (optional): `PUBLIC_SITE_URL` = your production domain (e.g. `https://smartfilefinder.com`).
5. Click **Save and Deploy**.

## 3. Create a Cloudflare R2 bucket for releases
1. In the Cloudflare dashboard, go to **R2 Object Storage** → **Create bucket**.
2. Name the bucket (for example, `smart-file-finder-releases`).
3. Make the bucket publicly readable:
   - **Recommended for production:** Connect a **Custom Domain** under the bucket's **Settings → Public Access** (e.g. `https://downloads.smartfilefinder.com`).
   - **For beta testing only:** Enable the **r2.dev subdomain**. Note that `r2.dev` URLs are rate-limited and meant for testing, not production traffic.

## 4. Upload the 2 GB installer using multipart upload
`wrangler r2 object put` single-file uploads may refuse files around 2 GB. Use a tool that supports **multipart uploads**, such as `rclone` or the S3-compatible API (`aws s3 cp`).

Example with **rclone** (configured with your R2 S3 endpoint and API token):
```bash
rclone copyto ./SmartFileFinder-Setup.exe r2:smart-file-finder-releases/v0.1.0/SmartFileFinder-Setup.exe \
  --s3-upload-cutoff 100M \
  --s3-chunk-size 64M \
  --header-upload "Content-Disposition: attachment; filename=\"SmartFileFinder-Setup.exe\"" \
  --header-upload "Cache-Control: public, max-age=31536000, immutable"
```

## 5. Compute SHA-256 and update `src/data/release.json`
1. On Windows, run PowerShell to compute the SHA-256 hash and file size:
   ```powershell
   Get-FileHash .\SmartFileFinder-Setup.exe -Algorithm SHA256
   (Get-Item .\SmartFileFinder-Setup.exe).Length
   ```
2. Update `src/data/release.json` with the real `version`, `releaseDate`, `installerSize` (e.g. `"2.0 GB"`), `sha256`, and `downloadUrl`.
3. Update `src/site.config.ts` (or set `PUBLIC_DOWNLOAD_URL` in Cloudflare Pages) and update `public/_headers` `Content-Security-Policy` if needed.
4. Commit and push to GitHub; Cloudflare Pages will automatically rebuild.

## 6. Set a billing alert and stay within the 10 GB R2 free tier
1. In the Cloudflare dashboard, go to **Manage Account → Billing → Notifications** and create a billing alert.
2. Keep at most **3 installer versions** in your R2 bucket (about 6 GB total) so storage stays safely inside the free **10 GB/month** R2 tier (and R2 has zero egress fees).

## 7. Add your custom domain
1. In your Cloudflare Pages project, go to **Custom domains** → **Set up a custom domain**.
2. Enter your domain (e.g. `smartfilefinder.com`) and follow the DNS steps.

## 8. Final pre-launch checklist
- [ ] All placeholders in `TODO-before-launch.md` are replaced.
- [ ] `src/data/release.json` has the real version, size, date, SHA-256, and R2 `DOWNLOAD_URL`.
- [ ] `Download` button on `/download` triggers the R2 download and `/download-started` renders cleanly.
- [ ] `Get-FileHash` command on `/download` matches the uploaded file's SHA-256.
- [ ] Custom domain HTTPS and `public/_headers` security headers are active.
