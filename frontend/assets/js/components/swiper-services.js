/*==================== SWIPER SERVICES ====================*/

export function initSwiperServices() {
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
}
