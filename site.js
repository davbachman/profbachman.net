// Links, navigation, course lists and media work without JavaScript.
const menuButton = document.querySelector(".toggle");
const menu = document.getElementById("menu");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
}
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});
document.documentElement.classList.add("js");

const viewer = document.getElementById("viewer");
if (viewer && typeof viewer.showModal === "function") {
  const title = viewer.querySelector("h2");
  const video = viewer.querySelector("video");
  const image = viewer.querySelector("img");
  const items = [...document.querySelectorAll(video ? "[data-demo]" : "[data-art]")];
  let current;

  function showArt(index) {
    current = (index + items.length) % items.length;
    const piece = items[current];
    image.src = piece.href;
    title.textContent = image.alt = piece.querySelector("img").alt;
    document.getElementById("position").textContent = (current + 1) + " / " + items.length;
  }

  items.forEach((link, index) => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      if (video) {
        title.textContent = link.dataset.demo + " demo";
        video.src = link.href;
        document.getElementById("direct").href = link.href;
      } else {
        showArt(index);
      }
      viewer.showModal();
      if (video) video.play().catch(() => { /* Native controls remain available. */ });
    });
  });
  if (image) {
    document.getElementById("previous").addEventListener("click", () => showArt(current - 1));
    document.getElementById("next").addEventListener("click", () => showArt(current + 1));
    viewer.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") showArt(current - 1);
      if (event.key === "ArrowRight") showArt(current + 1);
    });
  }
  document.getElementById("close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
  viewer.addEventListener("close", () => {
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    } else {
      image.removeAttribute("src");
    }
  });
}
