const screen = document.querySelector(".main_calc_screen");
const digits = document.querySelectorAll(".digits");

digits.forEach((button) => {
  button.addEventListener("click", () => {
    // Display this on the screen.
    screen.textContent = button.textContent;
  });
});
