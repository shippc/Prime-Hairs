/*==================== PRELOADER ====================*/

export function initPreloader() {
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
}
