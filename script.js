// Completá estos datos. Los links que queden vacíos se ocultan solos.
const CONFIG = {
  github: "https://github.com/BarmanJulian",
  coopRepo: "https://github.com/BarmanJulian/cooperativa-luque", // hacelo público antes de rendir
  coopDemo: "",   // URL del sitio publicado (ej: https://...pages.dev)
  chequesRepo: "https://github.com/BarmanJulian/Automatizacion-de-cheques-INGENIERIA",
  linkedin: "",   // https://www.linkedin.com/in/tu-usuario
  email: ""       // tu@email.com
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
