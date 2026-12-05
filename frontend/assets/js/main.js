/*==================== MENU TOGGLE ====================*/

document.addEventListener("DOMContentLoaded", () => {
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
});

/*==================== LOGIN MODAL ====================*/

document.addEventListener("DOMContentLoaded", () => {
  const login = document.getElementById("login");
  const loginBtn = document.getElementById("login-btn");
  const loginClose = document.getElementById("login-close");
  const loginForm = document.getElementById("login-form");
  const loginMessage = document.getElementById("login-message");
  const loginForgot = document.getElementById("login-forgot");
  const passwordInput = document.getElementById("password");

  // Validate required elements
  if (!login || !loginBtn || !loginClose) return;

  // Display feedback messages
  const showMessage = (message) => {
    if (loginMessage) {
      loginMessage.textContent = message;
    }
  };

  // Open the login modal
  const openLogin = () => {
    if (login.open) return;

    showMessage("");

    login.showModal();
    document.body.classList.add("login-open");

    // Focus the close button to prevent the virtual keyboard from opening
    loginClose.focus({ preventScroll: true });
  };

  // Close the login modal
  const closeLogin = () => {
    if (login.open) {
      login.close();
    }
  };

  // Register modal events
  loginBtn.addEventListener("click", openLogin);
  loginClose.addEventListener("click", closeLogin);

  // Close the modal when clicking outside its bounds
  login.addEventListener("click", (event) => {
    if (event.target !== login) return;

    const rect = login.getBoundingClientRect();
    const isOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (isOutside) closeLogin();
  });

  // Restore the page state after closing
  login.addEventListener("close", () => {
    document.body.classList.remove("login-open");

    if (passwordInput) {
      passwordInput.value = "";
    }

    showMessage("");
    loginBtn.focus();
  });

  // Handle login submission
  loginForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    showMessage("O serviço de autenticação ainda não está disponível.");
  });

  // Handle password recovery
  loginForgot?.addEventListener("click", () => {
    showMessage("A recuperação de senha ainda não está disponível.");
  });
});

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

document.addEventListener("DOMContentLoaded", () => {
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
    if (wasOpen && restoreFocus) toggle?.focus({ preventScroll: true });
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
      if (event.key === "Escape" && page.classList.contains("sidebar-open"))
        closeSidebar();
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
      if (!desktop.matches && sidebar.contains(document.activeElement))
        toggle.focus({ preventScroll: true });
      if (desktop.matches && document.activeElement === close)
        toggle.focus({ preventScroll: true });
      closeSidebar({ restoreFocus: false });
    });
    syncSidebar();
  }
});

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

document.addEventListener("DOMContentLoaded", () => {
  const servicesContainer = document.querySelector(".services-container");
  const autoplayButton = document.getElementById("services-autoplay");

  // Validate the library and carousel container
  if (typeof Swiper !== "function" || !servicesContainer) return;

  // Prevent duplicate initialization
  if (servicesContainer.swiper) return;

  const slides = servicesContainer.querySelectorAll(".swiper-slide");
  const pagination = servicesContainer.querySelector(".swiper-pagination");
  const nextButton = servicesContainer.querySelector(".swiper-button-next");
  const prevButton = servicesContainer.querySelector(".swiper-button-prev");

  // Validate available slides
  if (!slides.length) return;

  // Respect the user's motion preference
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const swiper = new Swiper(servicesContainer, {
    // Coverflow effect
    effect: "coverflow",
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 100,
      modifier: 1,
    },

    // General settings
    grabCursor: slides.length > 1,
    centeredSlides: true,
    slidesPerView: "auto",
    loop: slides.length > 1,
    spaceBetween: 32,
    speed: reducedMotion ? 0 : 800,

    // Automatic slide transition
    autoplay:
      reducedMotion || slides.length <= 1
        ? false
        : {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          },

    // Keyboard navigation
    keyboard: {
      enabled: true,
      onlyInViewport: true,
      pageUpDown: false,
    },

    // Accessibility
    a11y: {
      enabled: true,
      prevSlideMessage: "Serviço anterior",
      nextSlideMessage: "Próximo serviço",
      firstSlideMessage: "Primeiro serviço",
      lastSlideMessage: "Último serviço",
      paginationBulletMessage: "Ir para o serviço {{index}}",
    },

    // Optional pagination
    pagination: pagination
      ? {
          el: pagination,
          clickable: true,
        }
      : false,

    // Optional navigation controls
    navigation:
      nextButton && prevButton
        ? {
            nextEl: nextButton,
            prevEl: prevButton,
          }
        : false,
  });

  // Validate autoplay availability
  if (
    !autoplayButton ||
    reducedMotion ||
    slides.length <= 1 ||
    typeof swiper.autoplay?.start !== "function" ||
    typeof swiper.autoplay?.stop !== "function"
  ) {
    return;
  }

  const autoplayIcon = autoplayButton.querySelector("i");
  const autoplayText = autoplayButton.querySelector("span");

  // Synchronize the autoplay control
  const updateAutoplayButton = () => {
    const isPlaying = swiper.autoplay.running;

    autoplayIcon?.classList.toggle("ri-pause-line", isPlaying);
    autoplayIcon?.classList.toggle("ri-play-line", !isPlaying);

    if (autoplayText) {
      autoplayText.textContent = isPlaying
        ? "Pausar animação"
        : "Retomar animação";
    }
  };

  // Toggle automatic slide transitions
  autoplayButton.addEventListener("click", () => {
    if (swiper.autoplay.running) {
      swiper.autoplay.stop();
    } else {
      swiper.autoplay.start();
    }

    updateAutoplayButton();
  });

  // Synchronize autoplay state changes
  swiper.on("autoplayStart", updateAutoplayButton);
  swiper.on("autoplayStop", updateAutoplayButton);

  // Initialize and display the control
  updateAutoplayButton();
  autoplayButton.hidden = false;
});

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
const scrollUpButton = document.getElementById("scroll-up");
const scrollThreshold = 200; // Scroll threshold for showing the button

const handleScrollUp = () => {
  if (!scrollUpButton) return;

  // Check whether the scroll threshold has been reached
  if (window.scrollY >= scrollThreshold) {
    scrollUpButton.classList.add("show-scroll");
  } else {
    scrollUpButton.classList.remove("show-scroll");
  }
};

// Register the scroll event listener
window.addEventListener("scroll", handleScrollUp);

// Set the initial button state
handleScrollUp();

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const navLinks = [
    ...document.querySelectorAll('.nav-menu .nav-link[href^="#"]'),
  ];

  // Match navigation links to section IDs exactly and keep document order.
  const sections = [...document.querySelectorAll("section[id]")]
    .map((section) => ({
      section,
      link: navLinks.find(
        (link) => link.getAttribute("href") === `#${section.id}`,
      ),
    }))
    .filter(({ link }) => link);

  if (!sections.length) return;

  let framePending = false;

  const handleScrollActive = () => {
    framePending = false;

    // Use the current header boundary instead of a fixed scroll offset.
    const activationLine =
      Math.max(0, header?.getBoundingClientRect().bottom ?? 0) + 1;

    let activeLink = sections[0].link;

    // Keep the last reached section active between sections.
    for (const { section, link } of sections) {
      if (section.getBoundingClientRect().top <= activationLine) {
        activeLink = link;
      }
    }

    // Ensure the last section can become active near the page bottom.
    const scrollHeight = document.documentElement.scrollHeight;
    const maxScroll = scrollHeight - window.innerHeight;

    if (maxScroll > 0 && window.scrollY >= maxScroll - 2) {
      activeLink = sections[sections.length - 1].link;
    }

    // Keep a single active link and expose the current location
    // to assistive technology.
    navLinks.forEach((link) => {
      const isActive = link === activeLink;

      link.classList.toggle("active-link", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  // Limit updates to one per animation frame.
  const scheduleUpdate = () => {
    if (framePending) return;

    framePending = true;
    window.requestAnimationFrame(handleScrollActive);
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("load", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);
  window.addEventListener("hashchange", scheduleUpdate);

  // Recalculate when responsive layouts change section geometry.
  if (typeof ResizeObserver === "function") {
    const observer = new ResizeObserver(scheduleUpdate);

    if (header) observer.observe(header);

    sections.forEach(({ section }) => observer.observe(section));
  }

  handleScrollActive();
});

/*==================== DARK LIGHT THEME ====================*/

document.addEventListener("DOMContentLoaded", () => {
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
});

/*===== SIGN IN AND SIGN UP VIEWS ====*/
document.addEventListener("DOMContentLoaded", () => {
  const signUp = document.getElementById("sign-up");
  const signIn = document.getElementById("sign-in");
  const loginIn = document.getElementById("login-in");
  const loginUp = document.getElementById("login-up");

  if (signUp && signIn && loginIn && loginUp) {
    const toggleLoginView = (showSignUp) => {
      // Remove and add classes based on the showSignUp flag
      if (showSignUp) {
        loginIn.classList.add("none");
        loginIn.classList.remove("block");
        loginUp.classList.add("block");
        loginUp.classList.remove("none");
      } else {
        loginIn.classList.add("block");
        loginIn.classList.remove("none");
        loginUp.classList.add("none");
        loginUp.classList.remove("block");
      }
    };

    signUp.addEventListener("click", () => toggleLoginView(true));
    signIn.addEventListener("click", () => toggleLoginView(false));
  }
});

/*==================== PRODUCT STOCK OPERATIONS ====================*/

document.addEventListener("DOMContentLoaded", () => {
  const workspace = document.getElementById("stock-workspace");
  if (!workspace) return;
  const get = (id) => document.getElementById(id);
  const navigation = [...document.querySelectorAll("[data-stock-view]")];
  const select = get("stock-product");
  const form = get("stock-adjust-form");
  const operation = get("stock-operation");
  const quantity = get("stock-quantity");
  const reason = get("stock-reason");
  const confirmButton = get("stock-confirm");
  const feedback = get("stock-feedback");
  const validation = get("stock-validation");
  const maximumStock = 1000000000;
  const money = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  const units = new Intl.NumberFormat("pt-BR");
  const date = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });

  // Demonstration data only. Costs are represented in integer cents.
  const products = [
    {
      id: "DEMO-001",
      name: "Shampoo hidratante 300 ml",
      stock: 25,
      cost: 2000,
    },
    { id: "DEMO-002", name: "Condicionador 300 ml", stock: 18, cost: 1500 },
    { id: "DEMO-003", name: "Pomada modeladora 100 g", stock: 2, cost: 1250 },
  ];
  const movements = [
    {
      product: "DEMO-001",
      at: new Date(2026, 11, 2, 14, 20),
      source: "Venda",
      delta: -5,
      before: 30,
      after: 25,
      reason: "Venda demonstrativa",
      user: "Demonstração",
    },
    {
      product: "DEMO-001",
      at: new Date(2026, 11, 1, 9, 30),
      source: "Compra",
      delta: 30,
      before: 0,
      after: 30,
      reason: "Entrada demonstrativa",
      user: "Demonstração",
    },
    {
      product: "DEMO-002",
      at: new Date(2026, 11, 1, 10),
      source: "Compra",
      delta: 18,
      before: 0,
      after: 18,
      reason: "Entrada demonstrativa",
      user: "Demonstração",
    },
    {
      product: "DEMO-003",
      at: new Date(2026, 11, 1, 10),
      source: "Compra",
      delta: 2,
      before: 0,
      after: 2,
      reason: "Entrada demonstrativa",
      user: "Demonstração",
    },
  ];
  const currentProduct = () =>
    products.find((product) => product.id === select.value);
  const text = (id, value) => {
    get(id).textContent = value;
  };
  const signed = (value, formatter) =>
    `${value > 0 ? "+" : ""}${formatter.format(value)}`;
  let activeView = "registration";

  // Render history rows using text nodes, never user-supplied HTML.
  const renderHistory = (key, positive) => {
    const rows = get(`stock-${key}-rows`);
    const records = movements.filter(
      (item) =>
        item.product === select.value &&
        (positive ? item.delta > 0 : item.delta < 0),
    );
    rows.replaceChildren();
    if (!records.length) {
      const row = rows.insertRow();
      const cell = row.insertCell();
      cell.colSpan = 7;
      cell.textContent = "Nenhuma movimentação encontrada para este produto.";
    } else {
      records.forEach((item) => {
        const row = rows.insertRow();
        [
          date.format(item.at),
          item.source,
          signed(item.delta, units),
          units.format(item.before),
          units.format(item.after),
          item.reason,
          item.user,
        ].forEach((value) => {
          row.insertCell().textContent = value;
        });
      });
    }
    text(
      `stock-${key}-count`,
      `${records.length} movimentação(ões) · produto selecionado`,
    );
  };

  // Calculate a projection without mutating the selected product.
  const calculate = () => {
    const product = currentProduct();
    if (!product) return { error: "Selecione um produto." };
    const amount = quantity.valueAsNumber;
    if (!quantity.value)
      return {
        product,
        error: "Informe a quantidade para visualizar a previsão.",
      };
    if (!quantity.validity.valid || !Number.isSafeInteger(amount))
      return {
        product,
        error: "Informe uma quantidade inteira dentro do limite permitido.",
      };
    const after =
      operation.value === "count"
        ? amount
        : product.stock + (operation.value === "add" ? amount : -amount);
    if (after < 0)
      return { product, error: "O ajuste não pode deixar o saldo negativo." };
    if (after > maximumStock)
      return {
        product,
        error: "O saldo projetado excede o limite da demonstração.",
      };
    if (after === product.stock)
      return {
        product,
        after,
        delta: 0,
        error: "O novo saldo deve ser diferente do saldo atual.",
      };
    return { product, after, delta: after - product.stock, error: "" };
  };

  const updatePreview = () => {
    const count = operation.value === "count";
    quantity.min = count ? "0" : "1";
    text(
      "stock-quantity-label",
      count
        ? "Saldo contado *"
        : operation.value === "add"
          ? "Quantidade a adicionar *"
          : "Quantidade a retirar *",
    );
    const result = calculate();
    const { product, after, delta, error } = result;
    text(
      "stock-before-units",
      product ? `${units.format(product.stock)} un.` : "—",
    );
    text(
      "stock-before-value",
      product ? money.format((product.stock * product.cost) / 100) : "—",
    );
    text(
      "stock-after-units",
      after === undefined ? "—" : `${units.format(after)} un.`,
    );
    text(
      "stock-after-value",
      after === undefined ? "—" : money.format((after * product.cost) / 100),
    );
    text(
      "stock-delta-units",
      delta === undefined ? "—" : `${signed(delta, units)} un.`,
    );
    text(
      "stock-delta-value",
      delta === undefined ? "—" : signed((delta * product.cost) / 100, money),
    );
    validation.textContent =
      error ||
      (!reason.value.trim()
        ? "Informe o motivo do ajuste para confirmar."
        : "");
    confirmButton.disabled = Boolean(
      error || !reason.value.trim() || !reason.validity.valid,
    );
    return result;
  };

  const render = () => {
    const product = currentProduct();
    text("stock-current", product ? `${units.format(product.stock)} un.` : "—");
    text("stock-cost", product ? money.format(product.cost / 100) : "—");
    renderHistory("entries", true);
    renderHistory("exits", false);
    updatePreview();
  };

  const showView = (view) => {
    activeView = view;
    get("stock-registration").hidden = view !== "registration";
    workspace.hidden = view === "registration";
    ["entries", "exits", "adjustment"].forEach((key) => {
      get(`stock-${key}`).hidden = key !== view;
    });
    navigation.forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.stockView === view),
      ),
    );
    if (view !== "registration") render();
  };

  // Switching products discards the pending adjustment, not saved demo movements.
  select.addEventListener("change", () => {
    form.reset();
    feedback.textContent = "";
    render();
  });
  navigation.forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.stockView));
    button.disabled = false;
  });
  [operation, quantity, reason].forEach((control) => {
    control.addEventListener("input", () => {
      feedback.textContent = "";
      updatePreview();
    });
  });
  form.addEventListener("reset", () => {
    queueMicrotask(updatePreview);
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const { product, after, delta, error } = updatePreview();
    if (
      activeView !== "adjustment" ||
      error ||
      !reason.value.trim() ||
      !form.reportValidity()
    )
      return;
    const previous = product.stock;
    if (
      !window.confirm(
        `Confirmar ajuste demonstrativo de ${product.name}?\nSaldo: ${previous} → ${after} unidades.`,
      )
    )
      return;
    movements.unshift({
      product: product.id,
      at: new Date(),
      source: "Ajuste",
      delta,
      before: previous,
      after,
      reason: reason.value.trim(),
      user: "Demonstração",
    });
    product.stock = after;
    form.reset();
    render();
    feedback.textContent = `Ajuste demonstrativo confirmado: ${units.format(previous)} → ${units.format(after)} un. Consulte o histórico de ${delta > 0 ? "entradas" : "saídas"}.`;
  });

  products.forEach((product) =>
    select.add(new Option(`${product.id} — ${product.name}`, product.id)),
  );
  select.disabled = false;
  get("stock-adjust-fields").disabled = false;
  showView("registration");
});

/*==================== CUT REGISTRATION ====================*/

document.addEventListener("DOMContentLoaded", () => {
  const page = document.querySelector(".cuts-page");
  if (!page) return;
  const get = (id) => document.getElementById(id);
  const form = get("cuts-form");
  const fields = get("cuts-fields");
  const name = get("nome_estilo");
  const duration = get("media_tempo_gasto");
  const price = get("valor_sugerido");
  const upload = get("imagem");
  const gallery = get("cuts-image-grid");
  const count = get("cuts-image-count");
  const imageError = get("cuts-image-error");
  const feedback = get("cuts-feedback");
  const registration = get("cuts-registration");
  const listing = get("cuts-list-view");
  const registerButton = get("cuts-register");
  const listButton = get("cuts-list-button");
  const newButton = get("cuts-new");
  const save = get("cuts-save");
  const reset = get("cuts-reset");
  const search = get("cuts-search");
  const list = get("cuts-list");
  const listCount = get("cuts-list-count");
  if (
    [
      form,
      fields,
      name,
      duration,
      price,
      upload,
      gallery,
      count,
      imageError,
      feedback,
      registration,
      listing,
      registerButton,
      listButton,
      newButton,
      save,
      reset,
      search,
      list,
      listCount,
    ].some((node) => !node)
  )
    return;

  const maxImages = 6;
  const maxBytes = 5 * 1024 * 1024;
  const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
  const money = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  let images = [];
  const records = [];

  // Build nodes safely without interpreting user-provided text as markup.
  const element = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  };
  const icon = (className) => {
    const node = element("i", className);
    node.setAttribute("aria-hidden", "true");
    return node;
  };

  // Reuse object URLs for local previews; release discarded drafts.
  const clearImages = () => {
    images.forEach(({ url }) => URL.revokeObjectURL(url));
    images = [];
    upload.value = "";
    imageError.textContent = "";
    renderGallery();
  };

  const renderGallery = () => {
    gallery.replaceChildren();
    count.textContent = `${images.length} / ${maxImages}`;
    for (let index = 0; index < maxImages; index++) {
      const item = images[index];
      const slot = element("div", `cuts-image-slot${item ? "" : " is-empty"}`);
      if (item) {
        const preview = element("img");
        preview.src = item.url;
        preview.alt = `Prévia ${index + 1} do corte`;
        slot.append(preview);
        const remove = element("button", "cuts-remove-image");
        remove.type = "button";
        remove.setAttribute("aria-label", `Remover imagem ${index + 1}`);
        remove.append(icon("ri-close-line"));
        remove.addEventListener("click", () => {
          URL.revokeObjectURL(item.url);
          images.splice(index, 1);
          imageError.textContent = "";
          renderGallery();
          const next =
            gallery.querySelectorAll(".cuts-remove-image")[
              Math.min(index, images.length - 1)
            ];
          (next || upload).focus({ preventScroll: true });
        });
        slot.append(remove);
      } else {
        const empty = element("div", "cuts-empty-icon");
        empty.append(icon("ri-image-line"));
        slot.append(empty);
      }
      slot.append(
        element(
          "span",
          "cuts-image-label",
          index === 0 ? "Capa" : `Foto ${index + 1}`,
        ),
      );
      gallery.append(slot);
    }
    upload.disabled = images.length >= maxImages;
  };

  // Reject an entire invalid batch to avoid silently dropping images.
  upload.addEventListener("change", () => {
    const incoming = [...upload.files];
    upload.value = "";
    if (!incoming.length) return;
    imageError.textContent = "";
    if (images.length + incoming.length > maxImages) {
      imageError.textContent = "Selecione no máximo seis imagens no total.";
      return;
    }
    if (
      incoming.some(
        (file) =>
          !allowedTypes.has(file.type) ||
          file.size === 0 ||
          file.size > maxBytes,
      )
    ) {
      imageError.textContent =
        "Use apenas JPEG, PNG ou WebP com até 5 MB por imagem.";
      return;
    }
    images.push(
      ...incoming.map((file) => ({ file, url: URL.createObjectURL(file) })),
    );
    renderGallery();
  });

  const renderList = () => {
    const query = search.value.trim().toLocaleLowerCase("pt-BR");
    const filtered = records.filter((record) =>
      record.name.toLocaleLowerCase("pt-BR").includes(query),
    );
    list.replaceChildren();
    listCount.textContent = `${filtered.length} de ${records.length} corte(s)`;
    if (!filtered.length) {
      list.append(
        element(
          "p",
          "cuts-empty",
          records.length
            ? "Nenhum corte encontrado."
            : "Nenhum corte cadastrado nesta demonstração.",
        ),
      );
      return;
    }
    filtered.forEach((record) => {
      const card = element("article", "cuts-card");
      const cover = element("img");
      cover.src = record.images[0].url;
      cover.alt = `Capa de ${record.name}`;
      cover.loading = "lazy";
      const content = element("div", "cuts-card-content");
      const meta = element("div", "cuts-card-meta");
      meta.append(
        element("span", "", `${record.duration} min`),
        element("span", "cuts-card-price", money.format(record.price)),
        element("span", "", `${record.images.length} foto(s)`),
      );
      content.append(element("h3", "", record.name), meta);
      card.append(cover, content);
      list.append(card);
    });
  };

  const showView = (view, { focus = false } = {}) => {
    const isList = view === "list";
    registration.hidden = isList;
    listing.hidden = !isList;
    registerButton.setAttribute("aria-pressed", String(!isList));
    listButton.setAttribute("aria-pressed", String(isList));
    if (isList) renderList();
    if (focus)
      (isList ? listButton : registerButton).focus({ preventScroll: true });
  };

  registerButton.addEventListener("click", () => showView("register"));
  listButton.addEventListener("click", () => showView("list"));
  newButton.addEventListener("click", () =>
    showView("register", { focus: true }),
  );
  search.addEventListener("input", renderList);
  name.addEventListener("input", () => name.setCustomValidity(""));
  form.addEventListener("reset", () => {
    clearImages();
    name.setCustomValidity("");
    feedback.textContent = "";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    name.setCustomValidity(name.value.trim() ? "" : "Informe o nome do corte.");
    if (!form.reportValidity()) return;
    if (!images.length) {
      imageError.textContent = "Adicione pelo menos uma imagem do corte.";
      upload.focus();
      return;
    }
    // Keep data and images in memory only. No API, storage or upload.
    records.unshift({
      name: name.value.trim(),
      duration: duration.valueAsNumber,
      price: price.valueAsNumber,
      images,
    });
    images = [];
    form.reset();
    search.value = "";
    showView("list", { focus: true });
    feedback.textContent =
      "Corte adicionado à listagem de demonstração. Nenhum dado foi enviado ao servidor.";
  });

  fields.disabled = false;
  [registerButton, listButton, save, reset].forEach((button) => {
    button.disabled = false;
  });
  renderGallery();
  showView("register");
});

/*==================== HAIRCUT SCHEDULING & SERVICE OPERATIONS ====================*/

document.addEventListener("DOMContentLoaded", () => {
  const page = document.querySelector(".scheduling-page");
  if (!page) return;
  const get = (id) => document.getElementById(id);
  const form = get("booking-form");
  if (!form) return;
  const customer = page.classList.contains("booking-customer");
  const dateField = get("booking-date"),
    timeField = get("booking-time");
  const cutField = get("booking-cut"),
    barberField = get("booking-barber");
  const cpf = get("booking-cpf"),
    phone = get("booking-phone");
  const money = (cents) =>
    (cents / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  const dateKey = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const timeLabel = (min) =>
    `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
  const dateLabel = (key) => key.split("-").reverse().join("/");
  const digits = (v) => v.replace(/\D/g, "");
  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const button = (label, handler, disabled = false, primary = false) => {
    const b = make(
      "button",
      `product-action${primary ? " product-primary" : ""}`,
      label,
    );
    b.type = "button";
    b.disabled = disabled;
    b.addEventListener("click", handler);
    return b;
  };
  const option = (value, label) => new Option(label, value);
  const fillSelect = (el, items, placeholder) =>
    el.replaceChildren(
      option("", placeholder),
      ...items.map(([value, label]) => option(value, label)),
    );
  const cuts = [
    { id: "c1", name: "Degradê baixo", duration: 40, price: 4500 },
    { id: "c2", name: "Corte clássico", duration: 30, price: 3500 },
    { id: "c3", name: "Corte e barba", duration: 60, price: 7000 },
  ];
  const barbers = [
    { id: "b1", name: "Alex (demo)" },
    { id: "b2", name: "Marina (demo)" },
  ];
  const catalog = [
    { id: "p1", name: "Shampoo hidratante 300 ml", price: 4990, stock: 25 },
    { id: "p2", name: "Condicionador 300 ml", price: 3990, stock: 18 },
    { id: "p3", name: "Pomada modeladora 100 g", price: 3590, stock: 2 },
  ];
  const states = {
    scheduled: "Agendado",
    present: "Presença confirmada",
    running: "Em atendimento",
    finished: "Finalizado",
    closed: "Baixado",
    cancelled: "Cancelado",
  };
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  // Public availability contains occupied intervals only, not other customers' identities.
  const busy = [
    { date: dateKey(tomorrow), barber: "b1", start: 600, duration: 40 },
    { date: dateKey(tomorrow), barber: "b2", start: 660, duration: 60 },
  ];
  const records = customer
    ? [
        {
          id: "DEMO-OWN",
          name: "Cliente demonstrativo",
          date: dateKey(yesterday),
          start: 540,
          barber: "b1",
          cut: "c1",
          duration: 40,
          price: 4500,
          state: "closed",
          products: [],
          rating: 0,
          feedback: "",
        },
      ]
    : [
        {
          id: "DEMO-001",
          name: "Cliente demonstrativo A",
          cpf: "000.000.000-00",
          phone: "(00) 00000-0000",
          date: dateKey(tomorrow),
          start: 600,
          barber: "b1",
          cut: "c1",
          duration: 40,
          price: 4500,
          state: "scheduled",
          products: [],
        },
        {
          id: "DEMO-002",
          name: "Cliente demonstrativo B",
          cpf: "111.111.111-11",
          phone: "(00) 00000-0000",
          date: dateKey(tomorrow),
          start: 660,
          barber: "b2",
          cut: "c3",
          duration: 60,
          price: 7000,
          state: "scheduled",
          products: [],
        },
      ];
  const loyalty = new Map(),
    stockMovements = [];
  let serial = 3,
    activeId = null;
  const cutName = (r) => cuts.find((c) => c.id === r.cut)?.name || "Corte";
  const barberName = (r) =>
    barbers.find((b) => b.id === r.barber)?.name || "Profissional";
  const total = (r) =>
    r.price + r.products.reduce((sum, p) => sum + p.price * p.qty, 0);
  const note = (id, text) => {
    get(id).textContent = text;
  };
  const dateTime = (d, m) => new Date(`${d}T${timeLabel(m)}:00`);
  const validCPF = (value) => {
    const s = digits(value);
    if (s.length !== 11 || /^(\d)\1{10}$/.test(s)) return false;
    for (let n = 9; n <= 10; n++) {
      let sum = 0;
      for (let i = 0; i < n; i++) sum += Number(s[i]) * (n + 1 - i);
      const check = (sum * 10) % 11;
      if (Number(s[n]) !== (check === 10 ? 0 : check)) return false;
    }
    return true;
  };
  cpf.addEventListener("input", () => {
    cpf.value = digits(cpf.value)
      .slice(0, 11)
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3}\.\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, (m, a, b) =>
        cpf.value && digits(cpf.value).length > 9 ? `${a}-${b}` : m,
      );
  });
  phone.addEventListener("input", () => {
    const s = digits(phone.value).slice(0, 11);
    phone.value =
      s.length <= 2
        ? s
        : s.length <= 7
          ? `(${s.slice(0, 2)}) ${s.slice(2)}`
          : `(${s.slice(0, 2)}) ${s.slice(2, -4)}-${s.slice(-4)}`;
  });
  const available = () => {
    const cut = cuts.find((c) => c.id === cutField.value),
      barber = barberField.value,
      day = dateField.value;
    if (!cut || !barber || !day || day < dateKey(new Date())) return [];
    const occupied = [
      ...records.filter((r) => r.state !== "cancelled"),
      ...(customer ? busy : []),
    ].filter((r) => r.date === day && r.barber === barber);
    const slots = [];
    // Demonstration working hours: 09:00–18:00, with 15-minute start intervals.
    for (let start = 540; start + cut.duration <= 1080; start += 15) {
      if (dateTime(day, start) <= new Date()) continue;
      if (
        !occupied.some(
          (r) => start < r.start + r.duration && start + cut.duration > r.start,
        )
      )
        slots.push(start);
    }
    return slots;
  };
  const updateSlots = () => {
    const previous = timeField.value,
      cut = cuts.find((c) => c.id === cutField.value),
      slots = available();
    fillSelect(
      timeField,
      slots.map((m) => [String(m), timeLabel(m)]),
      slots.length ? "Selecione um horário" : "Nenhum horário disponível",
    );
    if (slots.map(String).includes(previous)) timeField.value = previous;
    timeField.disabled = !slots.length;
    note("booking-duration", cut ? `${cut.duration} min` : "—");
    note("booking-price", cut ? money(cut.price) : "—");
    note(
      "booking-availability",
      !cut || !barberField.value || !dateField.value
        ? "Selecione o corte, profissional e data."
        : `${slots.length} horário(s) disponível(is).`,
    );
  };
  const showView = (view) => {
    page.querySelectorAll("[data-booking-view]").forEach((b) => {
      const active = b.dataset.bookingView === view;
      b.setAttribute("aria-pressed", String(active));
      get(`${b.dataset.bookingView}-view`).hidden = !active;
    });
    if (view === "booking") updateSlots();
    else if (view === "operations") renderOperations();
    else renderMine();
  };
  const recordCard = (r, isCustomer) => {
    const card = make("article", "booking-card");
    card.append(
      make("span", "booking-status", states[r.state]),
      make("h3", "", isCustomer ? cutName(r) : r.name),
      make(
        "p",
        "",
        `${dateLabel(r.date)} • ${timeLabel(r.start)} • ${barberName(r)}`,
      ),
    );
    if (!isCustomer)
      card.append(
        make("p", "product-hint", `${cutName(r)} • ${money(total(r))}`),
        button("Abrir atendimento", () => {
          activeId = r.id;
          renderDetail();
          get("operations-detail-title").focus();
          get("operations-detail").scrollIntoView({
            block: "start",
            behavior: "auto",
          });
        }),
      );
    return card;
  };
  const renderMine = () => {
    const list = get("mine-list");
    if (!list) return;
    list.replaceChildren();
    records.forEach((r) => {
      const card = recordCard(r, true);
      if (r.state === "closed") {
        const ratingForm = make("form", "booking-list");
        const legend = make("p", "", "Avalie o atendimento");
        const group = make("div", "booking-rating");
        group.setAttribute("role", "group");
        group.setAttribute("aria-label", "Avaliação de 1 a 5 estrelas");
        for (let i = 1; i <= 5; i++) {
          const label = make("label", "", `${i} ★`),
            input = make("input");
          input.type = "radio";
          input.name = `rating-${r.id}`;
          input.value = String(i);
          input.required = true;
          input.checked = r.rating === i;
          label.prepend(input);
          group.append(label);
        }
        const label = make("label", "", "Feedback (opcional)"),
          area = make("textarea", "form-input");
        area.rows = 3;
        area.maxLength = 500;
        area.value = r.feedback || "";
        label.append(area);
        const save = make(
          "button",
          "product-action product-primary",
          "Enviar avaliação",
        );
        save.type = "submit";
        ratingForm.append(legend, group, label, save);
        ratingForm.addEventListener("submit", (e) => {
          e.preventDefault();
          r.rating = Number(group.querySelector(":checked").value);
          r.feedback = area.value.trim();
          note(
            "mine-message",
            "Avaliação registrada somente nesta demonstração.",
          );
        });
        card.append(ratingForm);
      }
      list.append(card);
    });
  };
  const filterBarber = get("operations-barber"),
    filterDate = get("operations-date"),
    filterStatus = get("operations-status"),
    search = get("operations-search");
  const renderOperations = () => {
    const list = get("operations-list");
    if (!list) return;
    const q = search.value.trim().toLocaleLowerCase("pt-BR");
    const filtered = records
      .filter(
        (r) =>
          (!filterDate.value || r.date === filterDate.value) &&
          (!filterBarber.value || r.barber === filterBarber.value) &&
          (!filterStatus.value || r.state === filterStatus.value) &&
          (!q ||
            `${r.name} ${r.cpf} ${r.phone} ${cutName(r)}`
              .toLocaleLowerCase("pt-BR")
              .includes(q) ||
            (digits(q).length > 0 &&
              [r.cpf, r.phone].some((v) =>
                digits(v || "").includes(digits(q)),
              ))),
      )
      .sort((a, b) => a.date.localeCompare(b.date) || a.start - b.start);
    list.replaceChildren(...filtered.map((r) => recordCard(r, false)));
    if (!filtered.length)
      list.append(make("p", "product-hint", "Nenhum atendimento encontrado."));
    note("operations-count", `${filtered.length} atendimento(s)`);
  };
  const renderDetail = () => {
    const r = records.find((x) => x.id === activeId),
      panel = get("operations-detail"),
      body = get("operations-body");
    if (!r || !panel) return;
    panel.hidden = false;
    body.replaceChildren();
    const editable = ["present", "running", "finished"].includes(r.state);
    body.append(
      make("h3", "", r.name),
      make("p", "", `CPF: ${r.cpf} • Telefone: ${r.phone}`),
      make(
        "p",
        "",
        `${cutName(r)} • ${barberName(r)} • ${dateLabel(r.date)} às ${timeLabel(r.start)}`,
      ),
      make("p", "booking-status", states[r.state]),
    );
    const presence = make("label", "booking-check", "Confirmar presença"),
      check = make("input");
    check.type = "checkbox";
    check.checked = ["present", "running", "finished", "closed"].includes(
      r.state,
    );
    check.disabled = !["scheduled", "present"].includes(r.state);
    presence.prepend(check);
    check.addEventListener("change", () => {
      r.state = check.checked ? "present" : "scheduled";
      refresh("Presença atualizada.");
    });
    body.append(presence);
    const timings = make("div", "booking-summary");
    const times = (label, value) => {
      const d = make("div");
      d.append(make("span", "", label), make("strong", "", value));
      return d;
    };
    const fmtTime = (ms) =>
      ms ? new Date(ms).toLocaleTimeString("pt-BR") : "—";
    timings.append(
      times("Início", fmtTime(r.started)),
      times("Término", fmtTime(r.ended)),
      times("Duração prevista", `${r.duration} min`),
      times(
        "Duração efetiva",
        r.ended
          ? `${Math.floor((r.ended - r.started) / 60000)} min ${Math.floor((r.ended - r.started) / 1000) % 60} s`
          : r.started
            ? "Em andamento"
            : "—",
      ),
    );
    body.append(timings);
    const actions = make("div", "booking-actions");
    actions.append(
      button(
        "Iniciar serviço",
        () => {
          if (r.state !== "present") return;
          if (
            records.some(
              (x) =>
                x.id !== r.id && x.barber === r.barber && x.state === "running",
            )
          ) {
            note(
              "operations-message",
              "Este profissional já está em atendimento.",
            );
            return;
          }
          r.started = Date.now();
          r.state = "running";
          refresh("Serviço iniciado.");
        },
        r.state !== "present",
        true,
      ),
      button(
        "Finalizar serviço",
        () => {
          if (r.state !== "running") return;
          r.ended = Date.now();
          r.state = "finished";
          refresh("Serviço finalizado. Confira o total antes da baixa.");
        },
        r.state !== "running",
      ),
      button(
        "Cancelar agendamento",
        () => {
          if (
            !["scheduled", "present"].includes(r.state) ||
            !window.confirm("Cancelar este agendamento?")
          )
            return;
          r.state = "cancelled";
          refresh("Agendamento cancelado.");
        },
        !["scheduled", "present"].includes(r.state),
      ),
    );
    body.append(actions);
    body.append(
      make("div", "booking-divider"),
      make("h3", "", "Produtos do atendimento"),
    );
    if (editable) {
      const select = make("select", "form-input");
      select.setAttribute("aria-label", "Produto");
      fillSelect(
        select,
        catalog.map((p) => [
          p.id,
          `${p.name} • ${money(p.price)} • saldo ${p.stock}`,
        ]),
        "Selecione o produto",
      );
      const qty = make("input", "form-input");
      qty.type = "number";
      qty.min = "1";
      qty.step = "1";
      qty.value = "1";
      qty.setAttribute("aria-label", "Quantidade do produto");
      const grid = make("div", "booking-grid");
      grid.append(select, qty);
      body.append(
        grid,
        button("Adicionar produto", () => {
          const p = catalog.find((x) => x.id === select.value),
            n = Number(qty.value),
            old = r.products.find((x) => x.id === p?.id);
          if (
            !p ||
            !Number.isSafeInteger(n) ||
            n < 1 ||
            n + (old?.qty || 0) > p.stock
          ) {
            note(
              "operations-message",
              "Selecione um produto e uma quantidade disponível em estoque.",
            );
            return;
          }
          if (old) old.qty += n;
          else
            r.products.push({ id: p.id, name: p.name, price: p.price, qty: n });
          refresh("Produto adicionado.");
        }),
      );
    }
    r.products.forEach((p, i) => {
      const row = make("div", "booking-product-row");
      row.append(
        make("span", "", `${p.qty} × ${p.name}`),
        make("strong", "", money(p.qty * p.price)),
      );
      if (editable)
        row.append(
          button("Remover", () => {
            r.products.splice(i, 1);
            refresh("Produto removido.");
          }),
        );
      body.append(row);
    });
    if (!r.products.length)
      body.append(make("p", "product-hint", "Nenhum produto adicionado."));
    const summary = make("div", "booking-summary");
    summary.append(
      times("Serviço", money(r.price)),
      times("Produtos", money(total(r) - r.price)),
      times("Valor final", money(total(r))),
    );
    body.append(summary);
    if (r.state === "closed")
      body.append(
        make(
          "p",
          "booking-status",
          `Baixa confirmada. Serviços feitos confirmados (demo): ${loyalty.get(digits(r.cpf)) || 1}.`,
        ),
      );
    body.append(
      button(
        "Dar baixa no serviço",
        () => {
          if (r.state !== "finished") return;
          if (
            r.products.some(
              (p) => p.qty > (catalog.find((c) => c.id === p.id)?.stock ?? 0),
            )
          ) {
            note(
              "operations-message",
              "Saldo insuficiente. Revise os produtos.",
            );
            return;
          }
          if (!window.confirm(`Confirmar baixa de ${money(total(r))}?`)) return;
          r.products.forEach((p) => {
            const c = catalog.find((x) => x.id === p.id);
            const before = c.stock;
            c.stock -= p.qty;
            stockMovements.push({
              id: r.id,
              product: c.id,
              quantity: p.qty,
              before,
              after: c.stock,
              at: Date.now(),
            });
          });
          r.state = "closed";
          r.closed = Date.now();
          const key = digits(r.cpf);
          loyalty.set(key, (loyalty.get(key) || 0) + 1);
          refresh(
            "Baixa confirmada. Estoque demonstrativo atualizado e serviço contabilizado uma única vez.",
          );
        },
        r.state !== "finished",
        true,
      ),
    );
  };
  const refresh = (message) => {
    renderOperations();
    renderDetail();
    note("operations-message", message);
  };
  fillSelect(
    cutField,
    cuts.map((c) => [c.id, c.name]),
    "Selecione o corte",
  );
  fillSelect(
    barberField,
    barbers.map((b) => [b.id, b.name]),
    "Selecione o profissional",
  );
  dateField.min = dateKey(new Date());
  dateField.value = dateKey(tomorrow);
  [cutField, barberField, dateField].forEach((el) =>
    el.addEventListener("change", updateSlots),
  );
  form.addEventListener("reset", () =>
    setTimeout(() => {
      [cpf, phone, get("booking-name")].forEach((el) =>
        el.setCustomValidity(""),
      );
      dateField.value = dateKey(tomorrow);
      note("booking-message", "");
      updateSlots();
    }, 0),
  );
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    cpf.setCustomValidity(
      validCPF(cpf.value) ? "" : "Informe um CPF válido para o teste.",
    );
    phone.setCustomValidity(
      [10, 11].includes(digits(phone.value).length)
        ? ""
        : "Informe um telefone com DDD.",
    );
    get("booking-name").setCustomValidity(
      get("booking-name").value.trim() ? "" : "Informe o nome.",
    );
    if (!form.reportValidity()) return;
    const start = Number(timeField.value);
    if (!timeField.value || !available().includes(start)) {
      note("booking-message", "Escolha um horário disponível.");
      updateSlots();
      return;
    }
    const c = cuts.find((x) => x.id === cutField.value);
    records.push({
      id: `DEMO-${serial++}`,
      name: get("booking-name").value.trim(),
      cpf: cpf.value,
      phone: phone.value,
      date: dateField.value,
      start,
      barber: barberField.value,
      cut: c.id,
      duration: c.duration,
      price: c.price,
      state: "scheduled",
      products: [],
      rating: 0,
      feedback: "",
    });
    form.reset();
    showView(customer ? "mine" : "operations");
  });
  [cpf, phone, get("booking-name")].forEach((el) =>
    el.addEventListener("input", () => el.setCustomValidity("")),
  );
  page.querySelectorAll("[data-booking-view]").forEach((b) => {
    b.disabled = false;
    b.addEventListener("click", () => showView(b.dataset.bookingView));
  });
  if (!customer) {
    fillSelect(
      filterBarber,
      barbers.map((b) => [b.id, b.name]),
      "Todos",
    );
    [filterBarber, filterDate, filterStatus, search].forEach((el) =>
      el.addEventListener("input", renderOperations),
    );
    get("operations-clear").addEventListener("click", () => {
      [filterBarber, filterDate, filterStatus, search].forEach(
        (el) => (el.value = ""),
      );
      renderOperations();
    });
    get("operations-close").addEventListener("click", () => {
      get("operations-detail").hidden = true;
      activeId = null;
      get("operations-title").scrollIntoView({ block: "start" });
    });
  }
  get("booking-fields").disabled = false;
  updateSlots();
});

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
