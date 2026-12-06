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

document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector(".products-page")) return;

  // Initialize the local product form only.
  const form = document.getElementById("product-form");
  const fields = document.getElementById("product-fields");
  const newButton = document.getElementById("product-new");
  const resetButton = document.getElementById("product-reset");
  const saveButton = document.getElementById("product-save");
  const description = document.getElementById("descricao");
  const minimum = document.getElementById("estoque_minimo");
  const maximum = document.getElementById("estoque_maximo");
  const fileInput = document.getElementById("imagem");
  const preview = document.getElementById("product-image-preview");
  const image = document.getElementById("product-image");
  const message = document.getElementById("product-message");

  if (
    !form ||
    !fields ||
    !newButton ||
    !resetButton ||
    !saveButton ||
    !description ||
    !minimum ||
    !maximum ||
    !fileInput ||
    !preview ||
    !image ||
    !message
  )
    return;

  const tabs = Array.from(form.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((tab) =>
    document.getElementById(tab.getAttribute("aria-controls")),
  );
  const previousButton = document.getElementById("product-previous");
  const nextButton = document.getElementById("product-next");
  if (
    !tabs.length ||
    panels.some((panel) => !panel) ||
    !previousButton ||
    !nextButton
  )
    return;

  const mobileTabSelect = document.getElementById("product-tab-select");
  const moreToggle = document.getElementById("product-more-toggle");
  const moreActions = document.getElementById("product-more-actions");
  const compactLayout = window.matchMedia("(max-width: 767px)");

  const closeMoreActions = () => {
    moreToggle?.setAttribute("aria-expanded", "false");
  };

  if (moreToggle && moreActions) {
    moreToggle.disabled = false;
    moreToggle.addEventListener("click", () => {
      const expanded = moreToggle.getAttribute("aria-expanded") === "true";
      moreToggle.setAttribute("aria-expanded", String(!expanded));
    });
    document.addEventListener("click", (event) => {
      if (
        !moreToggle.contains(event.target) &&
        !moreActions.contains(event.target)
      )
        closeMoreActions();
    });
    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        moreToggle.getAttribute("aria-expanded") === "true"
      ) {
        closeMoreActions();
        moreToggle.focus({ preventScroll: true });
      }
    });
    compactLayout.addEventListener("change", closeMoreActions);
  }

  let activeTab = 0;

  // Activate one panel without disabling or clearing its form controls.
  const activateTab = (index, { focus = false } = {}) => {
    if (index < 0 || index >= tabs.length) return;
    activeTab = index;
    if (mobileTabSelect) mobileTabSelect.value = String(index);
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });
    const last = index === tabs.length - 1;
    previousButton.disabled = index === 0;
    nextButton.hidden = last;
    saveButton.hidden = !last;
    if (focus) {
      const target =
        compactLayout.matches && mobileTabSelect
          ? mobileTabSelect
          : tabs[index];
      target.focus({ preventScroll: true });
    }
    if (compactLayout.matches) return;
    // Keep the active desktop tab visible inside the tab strip.
    const strip = tabs[index].parentElement;
    const tabRect = tabs[index].getBoundingClientRect();
    const stripRect = strip.getBoundingClientRect();
    if (tabRect.left < stripRect.left)
      strip.scrollLeft -= stripRect.left - tabRect.left;
    if (tabRect.right > stripRect.right)
      strip.scrollLeft += tabRect.right - stripRect.right;
  };

  mobileTabSelect?.addEventListener("change", () => {
    activateTab(Number(mobileTabSelect.value));
  });
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(index));
    tab.addEventListener("keydown", (event) => {
      let nextIndex;
      switch (event.key) {
        case "ArrowRight":
          nextIndex = (index + 1) % tabs.length;
          break;
        case "ArrowLeft":
          nextIndex = (index - 1 + tabs.length) % tabs.length;
          break;
        case "Home":
          nextIndex = 0;
          break;
        case "End":
          nextIndex = tabs.length - 1;
          break;
        default:
          return;
      }
      event.preventDefault();
      activateTab(nextIndex, { focus: true });
    });
  });
  previousButton.addEventListener("click", () =>
    activateTab(activeTab - 1, { focus: true }),
  );
  nextButton.addEventListener("click", () =>
    activateTab(activeTab + 1, { focus: true }),
  );

  let previewUrl = null;
  const showMessage = (text) => {
    message.textContent = text;
  };

  // Validate stock range without enforcing business rules on current inventory.
  const validateStockRange = () => {
    const min = minimum.valueAsNumber;
    const max = maximum.valueAsNumber;
    maximum.setCustomValidity(
      Number.isFinite(min) && Number.isFinite(max) && max < min
        ? "O estoque máximo não pode ser menor que o mínimo."
        : "",
    );
  };
  minimum.addEventListener("input", validateStockRange);
  maximum.addEventListener("input", validateStockRange);
  description.addEventListener("input", () => {
    description.setCustomValidity(
      description.value && !description.value.trim()
        ? "Informe uma descrição válida."
        : "",
    );
  });

  // Preview the selected file without uploading it.
  const clearPreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
    image.removeAttribute("src");
    preview.hidden = true;
  };
  fileInput.addEventListener("change", () => {
    clearPreview();
    fileInput.setCustomValidity("");
    showMessage("");
    const file = fileInput.files?.[0];
    if (!file) return;
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 5 * 1024 * 1024
    ) {
      fileInput.setCustomValidity(
        "Selecione uma imagem JPEG, PNG ou WebP de até 5 MB.",
      );
      fileInput.reportValidity();
      return;
    }
    previewUrl = URL.createObjectURL(file);
    image.src = previewUrl;
    preview.hidden = false;
  });
  image.addEventListener("error", () => {
    clearPreview();
    fileInput.setCustomValidity(
      "Não foi possível visualizar a imagem selecionada.",
    );
    showMessage("Selecione outra imagem.");
  });

  // Always prevent network submission in this prototype.
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    validateStockRange();
    description.setCustomValidity(
      description.value.trim() ? "" : "Informe uma descrição válida.",
    );
    // Reveal the first invalid field before requesting native validation feedback.
    const invalidField = Array.from(form.elements).find(
      (field) => field.willValidate && !field.validity.valid,
    );
    if (invalidField) {
      const index = panels.findIndex((panel) => panel.contains(invalidField));
      if (index >= 0) activateTab(index);
      invalidField.focus();
      invalidField.reportValidity();
      showMessage("Revise o campo indicado antes de gravar.");
      return;
    }
    showMessage("Campos validados localmente. Nenhum produto foi gravado.");
  });

  form.addEventListener("reset", () => {
    clearPreview();
    [description, maximum, fileInput].forEach((input) =>
      input.setCustomValidity(""),
    );
    showMessage("");
    activateTab(0);
  });
  newButton.addEventListener("click", () => {
    form.reset();
    description.focus();
  });
  form.addEventListener("input", () => showMessage(""));
  window.addEventListener("pagehide", (event) => {
    if (!event.persisted) clearPreview();
  });

  // Enable controls only after the submit handler is installed.
  // Handle validation ourselves so hidden invalid controls can be revealed first.
  form.noValidate = true;
  fields.disabled = false;
  [newButton, resetButton, saveButton, nextButton].forEach((button) => {
    button.disabled = false;
  });
  activateTab(0);
});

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
