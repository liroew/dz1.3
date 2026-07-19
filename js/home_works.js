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

let left = 0;
let position = 0;

const maxX = parent.clientWidth - child.clientWidth;
const maxY = parent.clientHeight - child.clientHeight;

const move = () => {
  if (left < maxX && position === 0) {
    left++;
  }
  if (left === maxX && position < maxY) {
    position++;
  }
  if (position === maxY && left > 0) {
    left--;
  }
  if (left === 0 && position > 0) {
    position--;
  }

  child.style.left = `${left}px`;
  child.style.top = `${position}px`;
  requestAnimationFrame(move);
};

move();

const startBtn = document.querySelector("#start");
const stopBtn = document.querySelector("#stop");
const resetBtn = document.querySelector("#reset");
const seconds = document.querySelector("#seconds");

let count = 0;
let timer = null;

startBtn.addEventListener("click", () => {
  if (timer !== null) {
    return;
  }

  timer = setInterval(() => {
    count++;
    seconds.textContent = count;
  }, 1000);
});

stopBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;

  count = 0;
  seconds.textContent = count;
});

new Promise((resolve, reject) => {
  console.log("промис");
  reject();
})
  .then(
    () => {
      console.log("промис исполнен");
      new Promise((resolve, reject) => {
        resolve();
      });
    },
    () => {
      console.log("промис провалился");
    },
  )
  .then(
    () => {
      console.log("промис исполнен");
    },
    () => {
      console.log("промис провалился");
    },
  );
