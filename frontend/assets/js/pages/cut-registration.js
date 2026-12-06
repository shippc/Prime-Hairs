/*==================== CUT REGISTRATION ====================*/

export function initCutRegistration() {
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
      ...incoming.map((file) => ({
        file,
        url: URL.createObjectURL(file),
      })),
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
      (isList ? listButton : registerButton).focus({
        preventScroll: true,
      });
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
}
