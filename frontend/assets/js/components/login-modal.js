/*==================== LOGIN MODAL ====================*/

export function initLoginModal() {
  const login = document.getElementById("login");
  const loginBtn = document.getElementById("login-btn");
  const loginClose = document.getElementById("login-close");
  const loginForm = document.getElementById("login-form");
  const loginMessage = document.getElementById("login-message");
  const loginForgot = document.getElementById("login-forgot");
  const passwordInput = document.getElementById("password");

  // Validate required elements
  if (!login || !loginBtn || !loginClose) return;

  // Display feedback messages
  const showMessage = (message) => {
    if (loginMessage) {
      loginMessage.textContent = message;
    }
  };

  // Open the login modal
  const openLogin = () => {
    if (login.open) return;

    showMessage("");

    login.showModal();
    document.body.classList.add("login-open");

    // Focus the close button to prevent the virtual keyboard from opening
    loginClose.focus({ preventScroll: true });
  };

  // Close the login modal
  const closeLogin = () => {
    if (login.open) {
      login.close();
    }
  };

  // Register modal events
  loginBtn.addEventListener("click", openLogin);
  loginClose.addEventListener("click", closeLogin);

  // Close the modal when clicking outside its bounds
  login.addEventListener("click", (event) => {
    if (event.target !== login) return;

    const rect = login.getBoundingClientRect();
    const isOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (isOutside) closeLogin();
  });

  // Restore the page state after closing
  login.addEventListener("close", () => {
    document.body.classList.remove("login-open");

    if (passwordInput) {
      passwordInput.value = "";
    }

    showMessage("");
    loginBtn.focus();
  });

  // Handle login submission
  loginForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    showMessage("O serviço de autenticação ainda não está disponível.");
  });

  // Handle password recovery
  loginForgot?.addEventListener("click", () => {
    showMessage("A recuperação de senha ainda não está disponível.");
  });
}
