/*==================== MODULE IMPORTS ====================*/

import { initNavigation } from "./components/navigation.js";
import { initLoginModal } from "./components/login-modal.js";
import { initAdminSidebar } from "./components/admin-sidebar.js";
import { initSwiperServices } from "./components/swiper-services.js";
import { initScrollUp } from "./components/scroll-up.js";
import { initScrollActiveLink } from "./components/scroll-active-link.js";
import { initTheme } from "./components/theme.js";
import { initAuthViews } from "./components/auth-views.js";
import { initProductStock } from "./pages/product-stock.js";
import { initCutRegistration } from "./pages/cut-registration.js";
import { initHaircutScheduling } from "./pages/haircut-scheduling.js";
import { initProductAdministration } from "./pages/product-administration.js";

/*==================== APPLICATION INITIALIZATION ====================*/

document.addEventListener("DOMContentLoaded", initNavigation);
document.addEventListener("DOMContentLoaded", initLoginModal);

/*==================== PROFILE COMPLETION ====================*/

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("profile-form");
  const fields = document.getElementById("profile-fields");
  const feedback = document.getElementById("profile-feedback");

  // Initialize only on the profile page.
  if (!form || !fields || !feedback) return;

  const cpf = form.elements.namedItem("cpf");
  const phone = form.elements.namedItem("telefone");
  const cep = form.elements.namedItem("cep");
  const birthdate = form.elements.namedItem("data_nascimento");

  // Format digits without storing or transmitting any information.
  const digits = (value, limit) => value.replace(/\D/g, "").slice(0, limit);

  const maskCPF = (value) =>
    digits(value, 11)
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3}\.\d{3})(\d)/, "$1.$2")
      .replace(/(\.\d{3})(\d)/, "$1-$2");

  const maskPhone = (value) => {
    const number = digits(value, 11);
    if (!number) return "";
    if (number.length <= 2) return `(${number}`;
    if (number.length <= 7) return `(${number.slice(0, 2)}) ${number.slice(2)}`;
    return `(${number.slice(0, 2)}) ${number.slice(2, 7)}-${number.slice(7)}`;
  };

  const maskCEP = (value) => digits(value, 8).replace(/^(\d{5})(\d)/, "$1-$2");

  const bindMask = (input, format) => {
    if (!input) return;
    input.addEventListener("input", () => {
      const formatted = format(input.value);
      if (formatted !== input.value) input.value = formatted;
    });
  };

  bindMask(cpf, maskCPF);
  bindMask(phone, maskPhone);
  bindMask(cep, maskCEP);

  // Prevent future birth dates using the local calendar date.
  if (birthdate) {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    birthdate.max = `${year}-${month}-${day}`;
  }

  // Validate optional CPF check digits.
  const isValidCPF = (value) => {
    const number = digits(value, 11);
    if (number.length !== 11 || /^(\d)\1{10}$/.test(number)) return false;
    for (const size of [9, 10]) {
      let total = 0;
      for (let i = 0; i < size; i++) {
        total += Number(number[i]) * (size + 1 - i);
      }
      const remainder = (total * 10) % 11;
      const check = remainder === 10 ? 0 : remainder;
      if (check !== Number(number[size])) return false;
    }
    return true;
  };

  cpf?.addEventListener("input", () => cpf.setCustomValidity(""));
  form.addEventListener("input", () => {
    feedback.textContent = "";
  });

  // Prototype only: block submission before enabling the controls.
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (cpf?.value && !isValidCPF(cpf.value)) {
      cpf.setCustomValidity(
        "Informe um CPF com dígitos verificadores válidos.",
      );
      cpf.reportValidity();
      return;
    }

    if (!form.reportValidity()) return;

    form.reset();
    feedback.textContent =
      "Validação local concluída. Nenhum dado foi enviado ou salvo.";
  });

  fields.disabled = false;
});

/*==================== ADMINISTRATIVE SIDEBAR ====================*/

document.addEventListener("DOMContentLoaded", initAdminSidebar);

/*==================== PRODUCT ADMINISTRATION ====================*/

document.addEventListener("DOMContentLoaded", initProductAdministration);

/*==================== SEARCH TOGGLE ====================*/
// Search is disabled until the search button is available.
/*
document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("search");
  const searchBtn = document.getElementById("search-btn");
  const searchClose = document.getElementById("search-close");

  if (!search || !searchBtn || !searchClose) return;

  searchBtn.addEventListener("click", () => search.classList.add("show-search"));
  searchClose.addEventListener("click", () => search.classList.remove("show-search"));
});
*/

/*==================== SWIPER SERVICES ====================*/

document.addEventListener("DOMContentLoaded", initSwiperServices);

/*==================== EMAIL JS ====================*/
/*document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");
  const contactMessage = document.getElementById("contact-message");

  // Validate elements before registering the event listener
  if (contactForm && contactMessage) {
    const serviceID = "service_jovs1ae";
    const templateID = "template_ngtimpg";
    const userID = "dGNXLaxyY9AODOLkj";

    const sendEmail = async (e) => {
      e.preventDefault();
      contactMessage.textContent = "Sending..."; // Display feedback while sending

      try {
        await emailjs.sendForm(serviceID, templateID, contactForm, userID);
        contactMessage.textContent = "Message sent successfully";
      } catch (error) {
        console.error("EmailJS error:", error);
        contactMessage.textContent = "Message not sent (service error)";
      } finally {
        setTimeout(() => (contactMessage.textContent = ""), 5000);
        contactForm.reset();
      }
    };

    contactForm.addEventListener("submit", sendEmail);
  }
});*/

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

const initializePreloader = () => {
  const preloader = document.getElementById("preloader");
  const heroImage = document.querySelector(".home-img");

  // Hide the loading overlay.
  const hidePreloader = () => {
    document.documentElement.classList.remove("is-loading");
  };

  // Validate the loading overlay.
  if (!preloader) {
    hidePreloader();
    return;
  }

  // Release the overlay when keyboard navigation begins.
  document.addEventListener("focusin", hidePreloader, {
    once: true,
  });

  // Hide immediately when the main image is already available.
  if (!heroImage || heroImage.complete) {
    hidePreloader();
    return;
  }

  // Wait only for the main image instead of all page resources.
  heroImage.addEventListener("load", hidePreloader, {
    once: true,
  });

  // Release the overlay if the main image fails to load.
  heroImage.addEventListener("error", hidePreloader, {
    once: true,
  });
};

// Initialize when the DOM is available.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePreloader, {
    once: true,
  });
} else {
  initializePreloader();
}
