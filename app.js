const config = window.CLIP_CONFIG;
const status = document.getElementById("clip-status");
const title = document.getElementById("clip-title");
const player = document.getElementById("clip-player");
const loading = document.getElementById("player-loading");
const playerError = document.getElementById("player-error");
const download = document.getElementById("download-video");

function videoUrlIsAllowed(value) {
  try {
    const url = new URL(value);
    const origin = new URL(config.supabaseUrl).origin;
    const prefix = `/storage/v1/object/public/${encodeURIComponent(config.bucket)}/`;
    return url.origin === origin && url.pathname.startsWith(prefix) &&
      url.pathname.toLowerCase().endsWith(".mp4") && !url.username && !url.password;
  } catch {
    return false;
  }
}

function showError(message) {
  status.textContent = message;
  status.classList.add("error");
  loading.hidden = true;
  player.hidden = true;
  playerError.hidden = false;
  download.hidden = true;
}

async function loadClip() {
  const match = location.pathname.match(/^\/v\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/);
  const slug = match?.[1];
  if (!slug || slug.length > 180) {
    showError("This video link is incomplete.");
    return;
  }
  try {
    const base = new URL(config.supabaseUrl).origin;
    const manifestUrl = `${base}/storage/v1/object/public/${encodeURIComponent(config.bucket)}/links/${encodeURIComponent(slug)}.json`;
    const response = await fetch(manifestUrl, { cache: "no-store" });
    if (!response.ok) throw new Error(response.status === 404 ? "Video link not found." : "Could not load this video right now.");
    const clip = await response.json();
    if (clip.version !== 1 || !videoUrlIsAllowed(clip.video_url) ||
        typeof clip.filename !== "string" || !/^[a-z0-9][a-z0-9-]*\.mp4$/i.test(clip.filename)) {
      throw new Error("This video link is invalid.");
    }
    const name = typeof clip.name === "string" ? clip.name.trim().slice(0, 100) : "";
    title.textContent = name ? `${name}'s video` : "Your video";
    document.title = `${name || "Your video"} · Brandcast`;
    player.src = `/player?video=${encodeURIComponent(clip.video_url)}`;
    player.hidden = false;
    loading.hidden = true;
    playerError.hidden = true;
    const separator = clip.video_url.includes("?") ? "&" : "?";
    download.href = `${clip.video_url}${separator}download=${encodeURIComponent(clip.filename)}`;
    download.hidden = false;
    status.textContent = "Ready to watch";
  } catch (error) {
    showError(error.message || "Could not load this video right now.");
  }
}

loadClip();
