const menu = document.querySelector(".menu-toggle");
const links = document.getElementById("nav-links");
const nav = menu.closest("nav");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}

menu.hidden = false;
document.documentElement.classList.add("js");
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
links.addEventListener("click", () => setMenu(false));
document.addEventListener("click", (event) => {
  if (!nav.contains(event.target)) setMenu(false);
});
document.addEventListener("focusin", (event) => {
  if (!nav.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
window.matchMedia("(max-width: 50rem)").addEventListener("change", () => setMenu(false));

// Keep the notes readable when JavaScript is disabled.
for (const button of document.querySelectorAll(".disclosure")) {
  const notes = document.getElementById(button.getAttribute("aria-controls"));
  const label = button.textContent;
  button.hidden = false;
  button.setAttribute("aria-expanded", "false");
  notes.hidden = true;

  button.addEventListener("click", () => {
    notes.hidden = !notes.hidden;
    button.setAttribute("aria-expanded", String(!notes.hidden));
    button.textContent = notes.hidden ? label : "Hide details";
  });
}

document.getElementById("year").textContent = String(new Date().getFullYear());
