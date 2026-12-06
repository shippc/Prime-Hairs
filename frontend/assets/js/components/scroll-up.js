/*==================== SCROLL UP ====================*/

export function initScrollUp() {
  const scrollUpButton = document.getElementById("scroll-up");
  const scrollThreshold = 200;

  // Validate the scroll-up button
  if (!scrollUpButton) return;

  const handleScrollUp = () => {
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
}
