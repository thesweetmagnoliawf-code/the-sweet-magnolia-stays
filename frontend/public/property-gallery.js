const viewer = document.querySelector(".gallery-viewer");
if (typeof viewer.showModal === "function") {
  const photos = Array.from(document.querySelectorAll(".photos a"));
  const image = viewer.querySelector("img");
  const caption = viewer.querySelector("[aria-live]");
  let current = 0;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.alt = photo.querySelector("img").alt;
    image.src = photo.href;
    caption.textContent = image.alt + " · " + (current + 1) + " of " + photos.length;
  }

  for (const link of document.querySelectorAll(".preview a, .photos a")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(photos.findIndex((photo) => photo.href === link.href));
      viewer.showModal();
    });
  }

  viewer.querySelector("[data-previous]").addEventListener("click", () => showPhoto(current - 1));
  viewer.querySelector("[data-next]").addEventListener("click", () => showPhoto(current + 1));
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(current + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
}
