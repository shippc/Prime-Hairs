/*==================== PRODUCT ADMINISTRATION ====================*/

export function initProductAdministration() {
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
}
