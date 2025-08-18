const form = document.querySelector(".form");
const emailInput = document.getElementById("email");
const subscribeBtn = document.querySelector(".subscribe-btn");
const dismissBtn = document.querySelector(".dismiss-btn");
const errorMsg = document.querySelector(".error-msg");
const formContent = document.querySelector(".content-wrapper");
const successMessage = document.querySelector(".message-box");

subscribeBtn.addEventListener("click", (e) => handleSubscribe(e));

dismissBtn.addEventListener("click", () => {
  successMessage.classList.add("hidden");
  formContent.classList.remove("hidden");
});

emailInput.addEventListener("keydown", () => {
  errorMsg.classList.add("hidden");
  emailInput.classList.remove("error");
  emailInput.removeAttribute("aria-invalid");
});

function handleSubscribe(e) {
  e.preventDefault();

  const formData = new FormData(form);

  const email = formData.get("email");

  if (
    !email ||
    email.trim() === "" ||
    !emailInput ||
    (emailInput && !emailInput.checkValidity())
  ) {
    errorMsg.classList.remove("hidden");
    emailInput.classList.add("error");
    emailInput.setAttribute("aria-invalid", "true");
    return;
  }

  emailInput.value = "";
  emailInput.removeAttribute("aria-invalid");
  emailInput.classList.remove("error");
  errorMsg.classList.add("hidden");
  formContent.classList.add("hidden");
  successMessage.classList.remove("hidden");
}
