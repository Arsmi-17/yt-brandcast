const video = document.getElementById("video");
const error = document.getElementById("error");

function allowedVideoUrl(value) {
  try {
    const url = new URL(value);
    const origin = new URL(window.CLIP_CONFIG.supabaseUrl).origin;
    const prefix = `/storage/v1/object/public/${encodeURIComponent(window.CLIP_CONFIG.bucket)}/`;
    return url.origin === origin && url.pathname.startsWith(prefix) &&
      url.pathname.toLowerCase().endsWith(".mp4") && !url.username && !url.password;
  } catch {
    return false;
  }
}

const source = new URLSearchParams(location.search).get("video");
if (allowedVideoUrl(source)) {
  video.src = source;
  video.addEventListener("error", () => {
    video.hidden = true;
    error.hidden = false;
  });
} else {
  video.hidden = true;
  error.hidden = false;
}
