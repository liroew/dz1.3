const gmailInput = document.querySelector("#gmail_input");
const gmailResult = document.querySelector("#gmail_result");
const gmailbtn = document.querySelector("#gmail_button");

const reg = /^[\w.]+\@gmail\.com$/;
console.log(reg.test("alex.ivanov@gmail.com"));

gmailbtn.addEventListener("click", () => {
  if (reg.test(gmailInput.value)) {
    gmailResult.style.color = "green";
    gmailResult.textContent = "OK";
  } else {
    gmailResult.style.color = "red";
    gmailResult.textContent = "NOT OK";
  }
});

const child = document.querySelector(".child_block");
const parent = document.querySelector(".parent_block");

let position = 0;
const move = () => {
  position += 1;
  child.style.left = `${position}px`;
  if (position < 448) {
    requestAnimationFrame(move);
  }
};
move();
