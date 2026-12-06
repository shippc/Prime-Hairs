/*==================== MENU TOGGLE ====================*/

export function initNavigation() {
  const navMenu = document.getElementById("nav-menu");
  const navToggle = document.getElementById("nav-toggle");
  const navClose = document.getElementById("nav-close");
  const navLinks = document.querySelectorAll(".nav-menu .nav-link");
  const desktopMedia = window.matchMedia("(min-width: 1024px)");

  // Validate required elements
  if (!navMenu || !navToggle || !navClose) return;

  // Check the current menu state
  const isMenuOpen = () => navMenu.classList.contains("show-menu");

  // Open the mobile menu
  const openMenu = () => {
    if (desktopMedia.matches || isMenuOpen()) return;

    navMenu.classList.add("show-menu");
    navToggle.setAttribute("aria-expanded", "true");

    navClose.focus({ preventScroll: true });
  };

  // Close the mobile menu
  const closeMenu = ({ restoreFocus = true } = {}) => {
    navMenu.classList.remove("show-menu");
    navToggle.setAttribute("aria-expanded", "false");

    if (restoreFocus && !desktopMedia.matches) {
      navToggle.focus({ preventScroll: true });
    }
  };

  // Toggle the mobile menu
  navToggle.addEventListener("click", () => {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Register the close control
  navClose.addEventListener("click", () => closeMenu());

  // Close the menu when selecting a navigation link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (isMenuOpen()) closeMenu();
    });
  });

  // Close the menu when pressing Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen()) {
      closeMenu();
    }
  });

  // Close the menu when clicking outside
  document.addEventListener("click", (event) => {
    if (!isMenuOpen()) return;

    const clickedInsideMenu = navMenu.contains(event.target);
    const clickedToggle = navToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      closeMenu({ restoreFocus: false });
    }
  });

  // Synchronize the menu with the desktop breakpoint
  desktopMedia.addEventListener("change", (event) => {
    const focusedElement = document.activeElement;

    closeMenu({ restoreFocus: false });

    if (event.matches && focusedElement === navClose) {
      navLinks[0]?.focus({ preventScroll: true });
    }

    if (!event.matches && navMenu.contains(focusedElement)) {
      navToggle.focus({ preventScroll: true });
    }
  });

  // Initialize the menu state
  closeMenu({ restoreFocus: false });
}
