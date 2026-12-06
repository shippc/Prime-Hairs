/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/

export function initScrollActiveLink() {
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
}
