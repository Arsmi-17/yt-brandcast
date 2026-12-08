# Brandcast clip page for Cloudflare Pages

This is a static site. A QR opens `/v/<guest-name>-<timestamp>-<id>` on this site. The page reads a small public JSON record from Supabase Storage, then shows the MP4 in its own iframe player with a download button. Motion Studio publishes the JSON record automatically after each video upload. It also publishes records for previously uploaded videos when the page URL is configured.

## Deploy

1. Check `config.js`. It contains only this project's public Supabase URL and bucket name. Never add a secret or service-role key to this folder.
2. In Cloudflare **Workers & Pages**, create a **Pages** project using **Connect to Git**. Select the `Arsmi-17/yt-brandcast` repository and its `main` branch. Use no framework preset, leave the build command blank, and set the output directory to `.` (the repository root). Cloudflare will give the project a public `https://<project>.pages.dev` address. A custom domain can be attached later.
3. In Motion Studio's `.env`, set `CLIP_PAGE_BASE_URL` to that exact HTTPS origin, without a trailing path. For example: `CLIP_PAGE_BASE_URL=https://brandcast-clips.pages.dev`.
4. Restart Motion Studio. Its background sync publishes public `links/*.json` records and then switches the QR and **Open video link** to the Cloudflare page. Until a record is published, the QR display keeps its loading state.
5. Open a finished clip's QR page on a phone and check video playback and **Download video** before the event.

The video remains in the public Supabase bucket. The Cloudflare page gives guests a short branded entry point; it does not make the underlying MP4 private. The site does not require a rebuild for each new guest.

Cloudflare Pages Git integration: https://developers.cloudflare.com/pages/get-started/git-integration/
