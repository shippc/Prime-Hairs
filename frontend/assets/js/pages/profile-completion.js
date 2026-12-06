/*==================== PROFILE COMPLETION ====================*/

export function initProfileCompletion() {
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

    if (number.length <= 2) {
      return `(${number}`;
    }

    const areaCode = number.slice(0, 2);
    const phoneNumber = number.slice(2);

    if (phoneNumber.length <= 4) {
      return `(${areaCode}) ${phoneNumber}`;
    }

    const splitIndex = phoneNumber.length === 9 ? 5 : 4;

    return `(${areaCode}) ${phoneNumber.slice(0, splitIndex)}-${phoneNumber.slice(splitIndex)}`;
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
}
