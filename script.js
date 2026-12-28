const menu = document.querySelector("#menu");
const filters = document.querySelector(".filters");
const projects = document.querySelectorAll(".projects article");
filters.hidden = false;
for (const button of filters.querySelectorAll("button")) {
  button.onclick = () => {
    const category = button.dataset.filter;
    filters.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    for (const project of projects) {
      project.hidden = category !== "all" && project.dataset.category !== category;
    }
  };
}

if (navigator.clipboard?.writeText) {
  for (const link of document.querySelectorAll(".projects a.preview")) {
    const actions = link.closest("article").querySelector(".project-actions");
    const copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = "Copy link";
    copy.setAttribute("aria-live", "polite");
    let reset;
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(link.href);
        copy.textContent = "Copied!";
      } catch {
        window.prompt("Copy this project link", link.href);
      }
      clearTimeout(reset);
      reset = setTimeout(() => (copy.textContent = "Copy link"), 2000);
    };
    actions.append(copy);
  }
}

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
