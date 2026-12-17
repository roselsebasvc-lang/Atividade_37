const tabLogin = document.getElementById("tab-login");
const tabSignup = document.getElementById("tab-signup");
const authTitle = document.getElementById("auth-title");
const authSubtitle = document.getElementById("auth-subtitle");
const signupFields = document.getElementById("signup-fields");
const loginOptions = document.getElementById("login-options");
const forgotLink = document.getElementById("forgot-link");
const submitBtn = document.getElementById("submit-btn");
const switchText = document.getElementById("switch-text");
const switchModeBtn = document.getElementById("switch-mode-btn");
const authForm = document.getElementById("auth-form");
const fullNameInput = document.getElementById("full-name");
const workspaceInput = document.getElementById("workspace-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("toggle-password");
const feedbackBox = document.getElementById("feedback-box");
const socialButtons = document.querySelectorAll(".btn-social");

let currentMode = "login";

function clearFeedback() {
  feedbackBox.className = "feedback-box hidden";
  feedbackBox.textContent = "";
}

function showFeedback(message, type) {
  feedbackBox.textContent = message;
  feedbackBox.className = `feedback-box ${type}`;
}

function setMode(mode) {
  currentMode = mode;
  clearFeedback();

  const isSignup = mode === "signup";

  tabLogin.classList.toggle("active", !isSignup);
  tabLogin.setAttribute("aria-selected", String(!isSignup));

  tabSignup.classList.toggle("active", isSignup);
  tabSignup.setAttribute("aria-selected", String(isSignup));

  signupFields.classList.toggle("hidden", !isSignup);
  loginOptions.classList.toggle("hidden", isSignup);
  forgotLink.classList.toggle("hidden", isSignup);
  fullNameInput.required = isSignup;

  if (isSignup) {
    authTitle.textContent = "Crie sua conta no PulseFlow";
    authSubtitle.textContent = "Preencha seus dados de cadastro, e-mail e senha para começar.";
    submitBtn.textContent = "Criar conta gratuita";
    passwordInput.autocomplete = "new-password";
    switchText.textContent = "Já possui uma conta?";
    switchModeBtn.textContent = "Entrar agora";
  } else {
    authTitle.textContent = "Acesse sua conta";
    authSubtitle.textContent = "Entre com seu e-mail e senha ou crie seu cadastro gratuito.";
    submitBtn.textContent = "Entrar no PulseFlow";
    passwordInput.autocomplete = "current-password";
    switchText.textContent = "Ainda não tem uma conta?";
    switchModeBtn.textContent = "Cadastre-se agora";
  }
}

tabLogin.addEventListener("click", () => setMode("login"));
tabSignup.addEventListener("click", () => setMode("signup"));
switchModeBtn.addEventListener("click", () => {
  setMode(currentMode === "login" ? "signup" : "login");
});

togglePasswordBtn.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePasswordBtn.textContent = isPassword ? "Ocultar" : "Mostrar";
  togglePasswordBtn.setAttribute("aria-label", isPassword ? "Ocultar senha" : "Mostrar senha");
});

forgotLink.addEventListener("click", (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  if (email) {
    showFeedback(`Link de recuperação simulado enviado para ${email}.`, "success");
  } else {
    showFeedback("Informe seu e-mail acima para simular a recuperação de senha.", "error");
  }
});

socialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const provider = button.dataset.provider;
    showFeedback(`Fluxo de acesso com ${provider} pronto para integração.`, "success");
  });
});

authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFeedback();

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const fullName = fullNameInput.value.trim();
  const workspace = workspaceInput.value.trim();

  if (currentMode === "signup" && fullName.length < 3) {
    showFeedback("Informe seu nome completo para concluir o cadastro.", "error");
    fullNameInput.focus();
    return;
  }

  if (!email || !email.includes("@")) {
    showFeedback("Digite um endereço de e-mail válido.", "error");
    emailInput.focus();
    return;
  }

  if (password.length < 6) {
    showFeedback("A senha deve ter pelo menos 6 caracteres.", "error");
    passwordInput.focus();
    return;
  }

  if (currentMode === "signup") {
    const teamText = workspace ? ` para a equipe "${workspace}"` : "";
    showFeedback(`Cadastro validado com sucesso para ${fullName}${teamText}!`, "success");
  } else {
    showFeedback(`Login validado! Bem-vindo(a) de volta ao PulseFlow (${email}).`, "success");
  }
});
