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

function delay(value, ms, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldFail
        ? reject(new Error(`Ошибка при обработке: ${value}`))
        : resolve(value);
    }, ms);
  });
}

delay(1, 500)
  .then((result) => {
    console.log("первый delay: ", result);
    return delay(result + 1, 500, true);
  })
  .then((result) => {
    console.log("второй delay: ", result);
    return delay(result + 1, 500, true);
  })
  .then((result) => {
    console.log("третий delay: ", result);
  })
.catch((error)=>{
  console.log("Catch поймал ошибку:", error.message);
})
.finally(() => {
    console.log("Finally выполняется всегда");
  });

const rundelay = async () => {
  try {
    let result = await delay(1, 500);
    console.log("Первый delay:", result);

    result = await delay(result + 1, 500, true);
    console.log("Второй delay:", result);

    result = await delay(result + 1, 500);
    console.log("Третий delay:", result);
  } catch (error) {
    console.log("Catch поймал ошибку:", error.message);
  } finally {
    console.log("Finally выполнился всегда");
  }
};
rundelay();

async function processArray() {
  const numbers = [1, 2, 3, 4];

  const results = [];

  for (const num of numbers) {
    try {
      const result = await delay(num, 500, Math.random() > 0.7);

      results.push({
        value: result,
        error: null,
      });
    } catch (error) {
      results.push({
        value: null,
        error: error.message,
      });
    }
  }
  return results;
}
processArray().then((result) => {
  console.log(result);
});

async function start() {
  try {
    const result = await Promise.all([
      delay("Первый", 1000),
      delay("Второй", 500, true),
      delay("Третий", 1500),
      delay("Четвертый", 2000),
    ]);

    console.log(result);
  } catch (error) {
    console.log("Ошибка поймана:", error.message);
  }
}
start();

async function checkAll() {
  const results = await Promise.allSettled([
    delay("Первый", 1000),
    delay("Второй", 500, true),
    delay("Третий", 1500),
    delay("Четвертый", 2000),
  ]);

  const succeeded = results
    .filter(item => item.status === "fulfilled")
    .map(item => item.value);

  const failed = results
    .filter(item => item.status === "rejected")
    .map(item => item.reason.message);

  console.log("succeeded:", succeeded);
  console.log("failed:", failed);
}

checkAll();

async function raceTest() {
  try {
    const result = await Promise.race([
      delay("Данные", 2000),
      delay("Таймаут", 500, true),
    ]);
    console.log(result);
  } catch (error) {
    console.log("Ошибка:", error.message);
  }
}
raceTest();
