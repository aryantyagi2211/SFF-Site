# Deploying Smart File Finder Website to Cloudflare Pages + R2

Follow these steps in order. Never commit `node_modules`, `.env`, `dist/`, or any `.exe` installer to git.

## 1. Create a GitHub repository for the website
1. Create a new GitHub repository (for example, `smart-file-finder-site`). Keep it separate from the Windows desktop app repository.
2. Never put the Windows installer (`.exe`) inside this website repository.
3. Push this `smart-file-finder-site` folder to GitHub:
   ```powershell
   git remote add origin https://github.com/<your-username>/smart-file-finder-site.git
   git branch -M main
   git push -u origin main
   ```

## 2. Create a Cloudflare Pages project
1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select your `smart-file-finder-site` repository.
3. Configure the build settings:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Add environment variables if needed (see `.env.example`), then click **Save and Deploy**.

## 3. Create a Cloudflare R2 bucket for releases
1. In the Cloudflare Dashboard, go to **R2 Object Storage** → **Create bucket** (for example, `smart-file-finder-releases`).
2. Make the bucket public:
   - **Recommended (production):** Connect a custom domain such as `releases.smartfilefinder.com` under **Settings** → **Public Access** → **Custom Domains**.
   - **Beta / testing only:** Enable the `r2.dev` public URL. Note that `r2.dev` is rate-limited and meant for testing only.

## 4. Upload the ~2 GB installer using multipart upload
`wrangler r2 object put` single-file uploads may refuse files around 2 GB. Use **rclone** or an **S3-compatible** tool that supports multipart uploads:

```powershell
# Example using rclone configured with your Cloudflare R2 S3 credentials:
rclone copyto .\SmartFileFinder-Setup.exe r2:smart-file-finder-releases/v0.1.0/SmartFileFinder-Setup.exe `
  --header-upload "Content-Disposition: attachment; filename=SmartFileFinder-Setup.exe" `
  --header-upload "Cache-Control: public, max-age=31536000"
```

## 5. Compute SHA-256 and update `src/data/release.json`
1. Run PowerShell `Get-FileHash` on the exact installer you uploaded:
   ```powershell
   Get-FileHash .\SmartFileFinder-Setup.exe -Algorithm SHA256
   ```
2. Update `src/data/release.json` with the real `version`, `releaseDate`, `installerSize`, `sha256`, and `downloadUrl` (your R2 public URL).
3. Update `public/_headers` if your R2 download host differs from `self`.
4. Commit and push to trigger a Cloudflare Pages rebuild.

## 6. Set a Cloudflare billing alert and keep storage under 10 GB
1. In Cloudflare Dashboard → **Manage Account** → **Billing** → **Notifications**, set a billing alert.
2. Keep at most **3 installer versions** in the R2 bucket at any time so total storage stays within Cloudflare R2's 10 GB free tier.

## 7. Add your custom domain
1. In your Cloudflare Pages project → **Custom domains** → **Set up a custom domain** (e.g., `smartfilefinder.com`).
2. Update `PUBLIC_SITE_URL` in Cloudflare Pages environment variables to match your domain so canonical URLs and `sitemap-index.xml` point to it.

## 8. Final pre-launch checklist
- [ ] Real `DOWNLOAD_URL`, `VERSION`, `INSTALLER_SIZE`, and `SHA256` in `src/data/release.json`
- [ ] Zero `[TODO: ...]` badges visible in `npm run dev`
- [ ] All real app screenshots placed in `public/shots/*.webp`
- [ ] `src/data/test-results.json` refreshed after running the golden test set
- [ ] `npm run test`, `npm run typecheck`, `npm run lint`, `npm run build`, and `npm run check:links` all pass
