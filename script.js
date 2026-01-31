let buttons = document.querySelectorAll(".btn");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    let answer = button.nextElementSibling;
    let icon = document.querySelector(".icon");
    if (answer.hasAttribute("hidden")) {
      answer.removeAttribute("hidden");
      icon.src = "./images/icon-minus.svg";
    } else {
      answer.setAttribute("hidden", "");
      icon.src = "./images/icon-plus.svg";
    }
  });
});
// buttons.forEach((button) => {
//   button.addEventListener("click", () => {
//     console.log("buttons are clicked");
//   });
// });
// console.log("hello");

// let firstBtn = document.getElementById("first-qu");
// firstBtn.addEventListener("click", () => {
//   let answer = button.nextElementSibling;
//   let icon = document.querySelector(".icon");
//   if (answer.hasAttribute("hidden")) {
//     answer.removeAttribute("hidden");
//     icon.src = "./images/icon-minus.svg";
//   } else {
//     answer.setAttribute("hidden", "");
//     icon.src = "./images/icon-plus.svg";
//   }
// });
