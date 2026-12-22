const themeButton = document.getElementById("theme");

// aria-pressed показывает, включена ли сейчас тёмная тема.
function setTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeButton.setAttribute("aria-pressed", String(dark));
    themeButton.textContent = dark ? "Тёмная тема: вкл." : "Тёмная тема: выкл.";
}

setTheme(window.matchMedia("(prefers-color-scheme: dark)").matches);
themeButton.hidden = false;

themeButton.addEventListener("click", function () {
    setTheme(!document.body.classList.contains("dark"));
});
