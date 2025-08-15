const form = document.querySelector(".form");
const emailInput = document.getElementById("email");
const subscribeBtn = document.querySelector(".subscribe-btn");
const dismissBtn = document.querySelector(".dismiss-btn");
const errorMsg = document.querySelector(".error-msg");
const componentContainer = document.querySelector(".component-container");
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
});

function handleSubscribe(e) {
  e.preventDefault();

  const formData = new FormData(form).entries();

  const { email } = Object.fromEntries(formData);

  if (!email || email.trim() === "" || !emailInput.checkValidity()) {
    errorMsg.classList.remove("hidden");
    emailInput.classList.add("error");
    return;
  }

  emailInput.value = "";
  formContent.classList.add("hidden");
  successMessage.classList.remove("hidden");
}
