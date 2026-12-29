const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (toggle && nav) {
  const mobile = window.matchMedia("(max-width: 760px)");
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("open", open);
  };

  toggle.addEventListener("click", () => {
    if (mobile.matches) setMenu(!isOpen());
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    if (isOpen()) setMenu(false);
  }));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && mobile.matches && isOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });
  mobile.addEventListener("change", () => setMenu(false));
  document.addEventListener("click", e => {
    if (mobile.matches && isOpen() && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
