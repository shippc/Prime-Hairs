/*==================== COMPONENT IMPORTS ====================*/

import { initNavigation } from "./components/navigation.js";
import { initLoginModal } from "./components/login-modal.js";
import { initAdminSidebar } from "./components/admin-sidebar.js";
import { initSwiperServices } from "./components/swiper-services.js";
import { initScrollUp } from "./components/scroll-up.js";
import { initScrollActiveLink } from "./components/scroll-active-link.js";
import { initTheme } from "./components/theme.js";
import { initAuthViews } from "./components/auth-views.js";
import { initPreloader } from "./components/preloader.js";

/*==================== PAGE IMPORTS ====================*/

import { initProductStock } from "./pages/product-stock.js";
import { initCutRegistration } from "./pages/cut-registration.js";
import { initHaircutScheduling } from "./pages/haircut-scheduling.js";
import { initProductAdministration } from "./pages/product-administration.js";
import { initProfileCompletion } from "./pages/profile-completion.js";

/*==================== APPLICATION MODULES ====================*/

const modules = [
  initNavigation,
  initLoginModal,
  initProfileCompletion,
  initAdminSidebar,
  initProductAdministration,
  initSwiperServices,
  initScrollUp,
  initScrollActiveLink,
  initTheme,
  initAuthViews,
  initProductStock,
  initCutRegistration,
  initHaircutScheduling,
  initPreloader,
];

/*==================== APPLICATION INITIALIZATION ====================*/

function initApplication() {
  // Initialize each module independently.
  modules.forEach((initialize) => {
    try {
      initialize();
    } catch (error) {
      console.error(
        `[Prime Hairs] Failed to initialize ${initialize.name}:`,
        error,
      );
    }
  });
}

/*==================== DOM READY ====================*/

// Initialize the application when the DOM is available.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApplication, {
    once: true,
  });
} else {
  initApplication();
}
