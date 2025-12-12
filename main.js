const input = document.querySelector("input");
const showHide = document.querySelector(".show-hide");
const indicator = document.querySelector(".indicator");
const iconText = document.querySelector(".icon-text");
const text = document.querySelector(".text");

showHide.addEventListener("click", () => {
  if (input.type === "password") {
    input.type = "text";
    showHide.classList.replace("fa-eye-slash", "fa-eye");
  } else {
    input.type = "password";
    showHide.classList.replace("fa-eye", "fa-eye-slash");
  }
});

const alphabet = /[a-zA-Z]/;
const numbers = /[0-9]/;
const scharacters = /[!,@,#,$,,%,^,&,*,?,_,(,),-,+,=,~,<,>]/;

input.addEventListener("keyup", () => {
  indicator.classList.add("active");

  const val = input.value;
  if (val.match(alphabet) || val.match(numbers) || val.match(specialChars)) {
    text.textContent = "Password is weak";
    input.style.borderColor = "#FF6333";
    showHide.style.color = "#FF6333";
    iconText.style.color = "#FF6333";
  }
  if (val.match(alphabet) && val.match(numbers) && val.length >= 6) {
    text.textContent = "Password is medium";
    input.style.borderColor = "#CC8500";
    showHide.style.color = "#CC8500";
    iconText.style.color = "#CC8500";
  }
  if (
    val.match(alphabet) &&
    val.match(numbers) &&
    val.match(scharacters) &&
    val.length >= 8
  ) {
    text.textContent = "Password is strong";
    input.style.borderColor = "#22C32A";
    showHide.style.color = "#22C32A";
    iconText.style.color = "#22C32A";
  }

  if (val == "") {
    indicator.classList.remove("active");
    input.style.borderColor = "#A6A6A6";
    showHide.style.color = "#A6A6A6";
    iconText.style.color = "#A6A6A6";
  }
});
