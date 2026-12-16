// Keep the small videos still for people who ask for less motion
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video").forEach((video) => {
    video.autoplay = false;
    video.pause();
  });
}
