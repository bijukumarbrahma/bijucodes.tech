const menu = document.querySelector("#menu");
const theme = document.querySelector("#theme");
function setTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  theme.setAttribute("aria-pressed", String(dark));
}
try {
  setTheme(localStorage.getItem("portfolio-theme") === "dark");
} catch {}
theme.onclick = () => {
  const dark = !document.documentElement.classList.contains("dark");
  setTheme(dark);
  try {
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  } catch {}
};
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}
document.addEventListener("click", (event) => {
  if (menu.contains(event.target))
    menu.setAttribute(
      "aria-expanded",
      String(menu.getAttribute("aria-expanded") !== "true"),
    );
  else closeMenu();
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest("header")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
document.querySelector("form").onsubmit = (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const body =
    data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email");
  location.href =
    form.action +
    "?subject=Portfolio%20inquiry&body=" +
    encodeURIComponent(body);
};
