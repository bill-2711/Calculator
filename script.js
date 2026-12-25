const screen = document.querySelector(".main_calc_screen");
const digits = document.querySelectorAll(".digits");
const operator = document.querySelectorAll(".operator");
const clear = document.querySelector(".all_clear");
const backspace = document.querySelector(".backspace");
const equals = document.getElementById("equal_sign");

digits.forEach((button) => {
  button.addEventListener("click", () => {
    // Display this on the screen.
    screen.textContent += button.textContent;
  });
});
function calculate(num1, num2) {
  return num1 + num2;
}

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

equals.addEventListener("click", () => {
  if (screen.textContent.includes("+")) {
    const sum = screen.textContent.split("+");
    console.log((screen.textContent = Number(sum[0]) + Number(sum[1])));
  } else if (screen.textContent.includes("×")) {
    const product = screen.textContent.split("×");
    screen.textContent = Number(product[0]) * Number(product[1]);
  } else if (screen.textContent.includes("÷")) {
    const divide = screen.textContent.split("÷");
    screen.textContent = Number(divide[0]) / Number(divide[1]);
  } else if (screen.textContent.includes("−")) {
    const minus = screen.textContent.split("−");
    screen.textContent = Number(minus[0]) - Number(minus[1]);
  }
});
