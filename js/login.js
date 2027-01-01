// Login
(() => {
  const form = document.getElementById("loginForm");
  if (!form) return;

  const email = document.getElementById("loginEmail");
  const password = document.getElementById("loginPassword");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const info = document.getElementById("loginInfo");
  const eye = document.getElementById("toggleEye");

  eye.addEventListener("click", () => {
    const tampil = password.type === "password";
    password.type = tampil ? "text" : "password";
    eye.setAttribute(
      "aria-label",
      tampil ? "Sembunyikan password" : "Lihat password",
    );
    eye.querySelector("i").className =
      `fa-solid ${tampil ? "fa-eye-slash" : "fa-eye"}`;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailValid = email.value.trim() !== "" && email.checkValidity();
    const passwordValid = password.value !== "";
    emailError.textContent = emailValid ? "" : "Masukkan email yang valid.";
    passwordError.textContent = passwordValid ? "" : "Password wajib diisi.";
    info.textContent = emailValid && passwordValid ? "Segera hadir" : "";
  });

  document.querySelectorAll(".login-social-btn").forEach((tombol) => {
    tombol.addEventListener("click", () => (info.textContent = "Segera hadir"));
  });
})();
