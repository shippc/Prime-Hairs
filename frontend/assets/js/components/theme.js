/*==================== DARK LIGHT THEME ====================*/

export function initTheme() {
  const root = document.documentElement;
  const themeButton = document.getElementById("theme-button");
  const themeIcon = themeButton?.querySelector("i");

  const darkThemeClass = "dark-theme";
  const storageKey = "prime-hairs-theme";

  // Check the current theme
  const isDarkTheme = () => {
    return root.classList.contains(darkThemeClass);
  };

  // Synchronize the theme button
  const updateThemeButton = () => {
    if (!themeButton) return;

    const isDark = isDarkTheme();

    themeIcon?.classList.toggle("ri-moon-line", !isDark);
    themeIcon?.classList.toggle("ri-sun-line", isDark);

    themeButton.setAttribute("aria-pressed", String(isDark));

    themeButton.setAttribute(
      "aria-label",
      isDark ? "Ativar tema claro" : "Ativar tema escuro",
    );
  };

  // Apply the selected theme
  const applyTheme = (theme) => {
    root.classList.toggle(darkThemeClass, theme === "dark");

    updateThemeButton();
  };

  // Restore the saved theme preference
  try {
    const savedTheme =
      localStorage.getItem(storageKey) ||
      localStorage.getItem("selected-theme") ||
      "light";

    applyTheme(savedTheme);
  } catch (error) {
    updateThemeButton();
    console.warn("Não foi possível recuperar o tema.", error);
  }

  // Validate the theme control
  if (!themeButton) return;

  // Toggle and persist the selected theme
  themeButton.addEventListener("click", () => {
    const newTheme = isDarkTheme() ? "light" : "dark";

    applyTheme(newTheme);

    try {
      localStorage.setItem(storageKey, newTheme);
    } catch (error) {
      console.warn("Não foi possível salvar o tema.", error);
    }
  });
}
