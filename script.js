// Completá estos datos. Los links que queden vacíos se ocultan solos.
const CONFIG = {
  github: "https://github.com/BarmanJulian",
  coopDemo: "",   // URL del sitio publicado (ej: https://...pages.dev)
  chequesRepo: "https://github.com/BarmanJulian/ChequesAutomaticosIA",
  chequesDemo: "https://barmanjulian.github.io/ChequesAutomaticosIA/",
  chequesRepoV1: "https://github.com/BarmanJulian/Automatizacion-de-cheques-INGENIERIA",
  linkedin: "https://www.linkedin.com/in/julian-barman-8714b9292",
  email: "barmanjuliannahuel@gmail.com"
};

document.querySelectorAll("[data-link]").forEach((el) => {
  const key = el.dataset.link;
  const value = CONFIG[key];
  if (!value) { el.remove(); return; }
  el.href = key === "email" ? `mailto:${value}` : value;
});

// Lightbox para ampliar capturas
const box = document.getElementById("lightbox");
const boxImg = box.querySelector("img");
document.querySelectorAll(".shot img").forEach((img) => {
  img.addEventListener("click", () => { boxImg.src = img.src; boxImg.alt = img.alt; box.hidden = false; });
});
box.addEventListener("click", () => (box.hidden = true));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") box.hidden = true; });
