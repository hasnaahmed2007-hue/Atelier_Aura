(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("consultation-form");
    if (!form) return;

    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("full-name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const successEl = document.getElementById("form-success");

    function setFieldError(input, errorEl, message) {
      if (input) input.classList.toggle("input-error", Boolean(message));
      if (errorEl) errorEl.textContent = message || "";
    }

    function isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const messageVal = messageInput ? messageInput.value.trim() : "";

      let valid = true;

      if (nameVal.length < 2) {
        setFieldError(nameInput, nameError, "Please enter your full name.");
        valid = false;
      } else {
        setFieldError(nameInput, nameError, "");
      }

      if (!isValidEmail(emailVal)) {
        setFieldError(emailInput, emailError, "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError(emailInput, emailError, "");
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, messageError, "Please share a brief note (at least 10 characters).");
        valid = false;
      } else {
        setFieldError(messageInput, messageError, "");
      }

      if (!valid) {
        if (successEl) {
          successEl.textContent = "";
          successEl.classList.remove("visible");
        }
        return;
      }

      if (successEl) {
        successEl.textContent = "Thank you. Your fitting request has been received.";
        successEl.classList.add("visible");
      }
      form.reset();
    });
  });
})();