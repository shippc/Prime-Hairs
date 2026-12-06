/*==================== ADMINISTRATIVE SIDEBAR ====================*/

export function initAdminSidebar() {
  const page = document.querySelector(".products-page, .admin-page");
  if (!page) return;

  const sidebar = document.getElementById("nav-bar");
  const toggle = document.getElementById("header-toggle-user");
  const close = document.getElementById("product-sidebar-close");
  const overlay = document.getElementById("product-sidebar-overlay");
  const desktop = window.matchMedia("(min-width: 1024px)");

  // Keep sidebar state synchronized with the viewport.
  const syncSidebar = () => {
    if (!sidebar || !toggle || !overlay) return;

    const mobileOpen =
      !desktop.matches && page.classList.contains("sidebar-open");

    const expanded = desktop.matches
      ? !page.classList.contains("sidebar-collapsed")
      : mobileOpen;

    toggle.setAttribute("aria-expanded", String(expanded));

    toggle.setAttribute(
      "aria-label",
      expanded ? "Recolher menu lateral" : "Expandir menu lateral",
    );

    sidebar.inert = !desktop.matches && !mobileOpen;
    overlay.hidden = !mobileOpen;
  };

  const closeSidebar = ({ restoreFocus = true } = {}) => {
    const wasOpen = page.classList.contains("sidebar-open");

    if (wasOpen && restoreFocus) {
      toggle?.focus({ preventScroll: true });
    }

    page.classList.remove("sidebar-open");
    syncSidebar();
  };

  if (sidebar && toggle && overlay) {
    toggle.addEventListener("click", () => {
      if (desktop.matches) {
        page.classList.toggle("sidebar-collapsed");
        syncSidebar();
      } else if (page.classList.contains("sidebar-open")) {
        closeSidebar();
      } else {
        page.classList.add("sidebar-open");
        syncSidebar();
        close?.focus({ preventScroll: true });
      }
    });

    close?.addEventListener("click", () => closeSidebar());

    overlay.addEventListener("click", () => closeSidebar());

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && page.classList.contains("sidebar-open")) {
        closeSidebar();
      }
    });

    document.addEventListener("focusin", (event) => {
      if (
        !desktop.matches &&
        page.classList.contains("sidebar-open") &&
        !sidebar.contains(event.target) &&
        event.target !== toggle
      ) {
        closeSidebar({ restoreFocus: false });
      }
    });

    desktop.addEventListener("change", () => {
      if (!desktop.matches && sidebar.contains(document.activeElement)) {
        toggle.focus({ preventScroll: true });
      }

      if (desktop.matches && document.activeElement === close) {
        toggle.focus({ preventScroll: true });
      }

      closeSidebar({ restoreFocus: false });
    });

    syncSidebar();
  }
}
