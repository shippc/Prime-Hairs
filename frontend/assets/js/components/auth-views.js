/*==================== SIGN IN AND SIGN UP VIEWS ====================*/

export function initAuthViews() {
  const signUp = document.getElementById("sign-up");
  const signIn = document.getElementById("sign-in");
  const loginIn = document.getElementById("login-in");
  const loginUp = document.getElementById("login-up");

  // Validate required authentication elements.
  if (!signUp || !signIn || !loginIn || !loginUp) return;

  const toggleLoginView = (showSignUp) => {
    // Remove and add classes based on the showSignUp flag.
    if (showSignUp) {
      loginIn.classList.add("none");
      loginIn.classList.remove("block");
      loginUp.classList.add("block");
      loginUp.classList.remove("none");
    } else {
      loginIn.classList.add("block");
      loginIn.classList.remove("none");
      loginUp.classList.add("none");
      loginUp.classList.remove("block");
    }
  };

  // Switch between authentication views.
  signUp.addEventListener("click", () => toggleLoginView(true));
  signIn.addEventListener("click", () => toggleLoginView(false));
}
