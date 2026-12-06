/*==================== HAIRCUT SCHEDULING & SERVICE OPERATIONS ====================*/

export function initHaircutScheduling() {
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
}
