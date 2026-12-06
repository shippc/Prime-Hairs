/*==================== MODULE IMPORTS ====================*/

import { initNavigation } from "./components/navigation.js";
import { initLoginModal } from "./components/login-modal.js";
import { initAdminSidebar } from "./components/admin-sidebar.js";
import { initSwiperServices } from "./components/swiper-services.js";
import { initScrollUp } from "./components/scroll-up.js";
import { initScrollActiveLink } from "./components/scroll-active-link.js";
import { initTheme } from "./components/theme.js";
import { initAuthViews } from "./components/auth-views.js";
import { initPreloader } from "./components/preloader.js";
import { initProductStock } from "./pages/product-stock.js";
import { initCutRegistration } from "./pages/cut-registration.js";
import { initHaircutScheduling } from "./pages/haircut-scheduling.js";
import { initProductAdministration } from "./pages/product-administration.js";
import { initProfileCompletion } from "./pages/profile-completion.js";

/*==================== APPLICATION INITIALIZATION ====================*/

document.addEventListener("DOMContentLoaded", initNavigation);
document.addEventListener("DOMContentLoaded", initLoginModal);

/*==================== PROFILE COMPLETION ====================*/

document.addEventListener("DOMContentLoaded", initProfileCompletion);

/*==================== ADMINISTRATIVE SIDEBAR ====================*/

document.addEventListener("DOMContentLoaded", initAdminSidebar);

/*==================== PRODUCT ADMINISTRATION ====================*/

document.addEventListener("DOMContentLoaded", initProductAdministration);

/*==================== SWIPER SERVICES ====================*/

document.addEventListener("DOMContentLoaded", initSwiperServices);

/*==================== SCROLL UP ====================*/

initScrollUp();

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/

document.addEventListener("DOMContentLoaded", initScrollActiveLink);

/*==================== DARK LIGHT THEME ====================*/

document.addEventListener("DOMContentLoaded", initTheme);

/*==================== SIGN IN AND SIGN UP VIEWS ====================*/

document.addEventListener("DOMContentLoaded", initAuthViews);

/*==================== PRODUCT STOCK OPERATIONS ====================*/

document.addEventListener("DOMContentLoaded", initProductStock);

/*==================== CUT REGISTRATION ====================*/

document.addEventListener("DOMContentLoaded", initCutRegistration);

/*==================== HAIRCUT SCHEDULING & SERVICE OPERATIONS ====================*/

document.addEventListener("DOMContentLoaded", initHaircutScheduling);

/*==================== PRELOADER ====================*/

// Initialize when the DOM is available.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPreloader, {
    once: true,
  });
} else {
  initPreloader();
}
