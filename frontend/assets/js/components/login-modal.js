/*==================== LOGIN MODAL ====================*/

export function initLoginModal() {
  const login = document.getElementById("login");
  const loginBtn = document.getElementById("login-btn");
  const loginClose = document.getElementById("login-close");
  const loginForm = document.getElementById("login-form");
  const loginMessage = document.getElementById("login-message");
  const loginForgot = document.getElementById("login-forgot");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  /*---------- Password Recovery Elements ----------*/

  const recoveryForm = document.getElementById("recovery-form");
  const recoveryEmail = document.getElementById("recovery-email");
  const recoveryClose = document.getElementById("recovery-close");
  const recoveryBack = document.getElementById("recovery-back");
  const recoveryMessage = document.getElementById("recovery-message");

  // Validate required elements.
  if (!login || !loginBtn || !loginClose) return;

  const hasRecovery = Boolean(
    loginForm &&
    recoveryForm &&
    recoveryEmail &&
    recoveryClose &&
    recoveryBack &&
    recoveryMessage,
  );

  const loginDescription = login.getAttribute("aria-describedby");

  /*---------- Feedback ----------*/

  const showMessage = (message) => {
    if (loginMessage) {
      loginMessage.textContent = message;
    }
  };

  /*---------- Login View ----------*/

  const showLoginView = () => {
    if (hasRecovery) {
      recoveryForm.hidden = true;
      recoveryForm.reset();
      recoveryMessage.textContent = "";
      loginForm.hidden = false;
    }

    login.setAttribute("aria-labelledby", "login-title");

    if (loginDescription) {
      login.setAttribute("aria-describedby", loginDescription);
    } else {
      login.removeAttribute("aria-describedby");
    }

    showMessage("");
  };

  /*---------- Password Recovery View ----------*/

  const showRecoveryView = () => {
    if (!hasRecovery) {
      showMessage("A recuperação de senha ainda não está disponível.");
      return;
    }

    if (passwordInput) {
      passwordInput.value = "";
    }

    showMessage("");
    recoveryMessage.textContent = "";

    // Reuse the email entered in the login form.
    recoveryEmail.value = emailInput?.value || "";

    loginForm.hidden = true;
    recoveryForm.hidden = false;

    login.setAttribute("aria-labelledby", "recovery-title");
    login.setAttribute("aria-describedby", "recovery-description");

    recoveryClose.focus({ preventScroll: true });
  };

  /*---------- Open Modal ----------*/

  const openLogin = () => {
    if (login.open) return;

    showLoginView();

    login.showModal();
    document.body.classList.add("login-open");

    loginClose.focus({ preventScroll: true });
  };

  /*---------- Close Modal ----------*/

  const closeLogin = () => {
    if (login.open) {
      login.close();
    }
  };

  /*---------- Navigation Events ----------*/

  loginBtn.addEventListener("click", openLogin);

  loginClose.addEventListener("click", closeLogin);

  recoveryClose?.addEventListener("click", closeLogin);

  loginForgot?.addEventListener("click", showRecoveryView);

  recoveryBack?.addEventListener("click", () => {
    showLoginView();

    (loginForgot || loginClose).focus({
      preventScroll: true,
    });
  });

  /*---------- Backdrop Event ----------*/

  login.addEventListener("click", (event) => {
    if (event.target !== login) return;

    const rect = login.getBoundingClientRect();

    const isOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (isOutside) {
      closeLogin();
    }
  });

  /*---------- Restore Modal State ----------*/

  login.addEventListener("close", () => {
    document.body.classList.remove("login-open");

    if (passwordInput) {
      passwordInput.value = "";
    }

    showLoginView();

    loginBtn.focus();
  });

  /*---------- Login Submission ----------*/

  loginForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    showMessage("O serviço de autenticação ainda não está disponível.");
  });

  /*---------- Password Recovery Submission ----------*/

  recoveryForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!hasRecovery || !recoveryForm.reportValidity()) return;

    recoveryMessage.textContent =
      "O serviço de recuperação de senha ainda não está disponível. Nenhum e-mail foi enviado.";
  });

  /*---------- Clear Recovery Feedback ----------*/

  recoveryEmail?.addEventListener("input", () => {
    if (recoveryMessage) {
      recoveryMessage.textContent = "";
    }
  });
}
