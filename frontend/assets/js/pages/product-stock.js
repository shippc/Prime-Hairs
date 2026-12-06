/*==================== PRODUCT STOCK OPERATIONS ====================*/

export function initProductStock() {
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
    {
      id: "DEMO-002",
      name: "Condicionador 300 ml",
      stock: 18,
      cost: 1500,
    },
    {
      id: "DEMO-003",
      name: "Pomada modeladora 100 g",
      stock: 2,
      cost: 1250,
    },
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
      return {
        product,
        error: "O ajuste não pode deixar o saldo negativo.",
      };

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

    return {
      product,
      after,
      delta: after - product.stock,
      error: "",
    };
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
}
