const screen = document.querySelector(".main_calc_screen");
const digits = document.querySelectorAll(".digits");
const operator = document.querySelectorAll(".operator");
const clear = document.querySelector(".all_clear");
const backspace = document.querySelector(".backspace");

digits.forEach((button) => {
  button.addEventListener("click", () => {
    // Display this on the screen.
    screen.textContent += button.textContent;
  });
});

operator.forEach((sign) => {
  sign.addEventListener("click", () => {
    screen.textContent += sign.textContent;
  });
});

//Clearing the screen
clear.addEventListener("click", () => {
  screen.textContent = "";
});

// Clearing single values
backspace.addEventListener("click", () => {
  screen.textContent = screen.textContent.slice(0, -1);
});
