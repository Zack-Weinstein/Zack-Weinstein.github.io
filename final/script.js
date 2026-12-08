function showStep(id, progressText) {
  for (const section of document.querySelectorAll("main section")) {
    section.hidden = section.id !== id;
  }
  document.querySelector("#progress").textContent = progressText;
}

function startOver() {
  location.reload();
}

// Step 1: click the map, then answer yes or no to each area code

const regions = document.querySelectorAll(".region");
const codeGuess = document.querySelector("#code-guess");

let codes = [];
let codeIndex = 0;
let wrongCodeGuesses = 0;

function pickRegion(region) {
  for (const r of regions) {
    r.classList.remove("picked");
  }
  region.classList.add("picked");

  document.querySelector("#picked-place").textContent = region.dataset.state;

  codes = region.dataset.codes.split(" ");
  codeIndex = Math.floor(Math.random() * codes.length);
  codeGuess.textContent = codes[codeIndex];
  document.querySelector("#code-question").hidden = false;
}

for (const region of regions) {
  region.addEventListener("click", function () {
    pickRegion(region);
  });

  region.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      pickRegion(region);
    }
  });
}

document.querySelector("#code-yes").addEventListener("click", function () {
  document.querySelector("#out-area").textContent = codeGuess.textContent;

  // wrong area code guesses carry over into the step 2 count
  guessCount += wrongCodeGuesses;
  document.querySelector("#guess-count").textContent = "Guess " + guessCount;

  showStep("step2", "Step 2 of 3");
});

document.querySelector("#code-no").addEventListener("click", function () {
  wrongCodeGuesses++;

  if (codes.length === 1) {
    alert("That is the only area code here. Click a different spot on the map.");
    return;
  }

  codeIndex = (codeIndex + 1) % codes.length;
  codeGuess.textContent = codes[codeIndex];
});

// Step 2: higher or lower

let low = 1;
let high = 999;
let guess = Math.floor(Math.random() * 999) + 1;
let guessCount = 1;

function showGuess() {
  document.querySelector("#guess").textContent = String(guess).padStart(3, "0");
}

function nextGuess() {
  guess = Math.floor((low + high) / 2);
  guessCount++;
  showGuess();
  document.querySelector("#guess-count").textContent = "Guess " + guessCount;
}

showGuess();

document.querySelector("#lower").addEventListener("click", function () {
  if (guess > low) {
    high = guess - 1;
    nextGuess();
  }
});

document.querySelector("#higher").addEventListener("click", function () {
  if (guess < high) {
    low = guess + 1;
    nextGuess();
  }
});

document.querySelector("#submit-middle").addEventListener("click", function () {
  document.querySelector("#out-middle").textContent = document.querySelector("#guess").textContent;
  showStep("step3", "Step 3 of 3");
  startTimer();
});

// Step 3: two numbers that add up to the last four digits, on a countdown

const numA = document.querySelector("#num-a");
const numB = document.querySelector("#num-b");
const sumText = document.querySelector("#sum");

let secondsLeft = 0;
let timer;

function startTimer() {
  secondsLeft = 20 - guessCount;
  timer = setInterval(function () {
    secondsLeft--;
    showTime();
  }, 1000);
  showTime();
}

function showTime() {
  document.querySelector("#time-left").textContent = secondsLeft;

  if (secondsLeft <= 0) {
    clearInterval(timer);
    showStep("lost", "Out of time");
  }
}

function getSum() {
  return Number(numA.value) + Number(numB.value);
}

function updateSum() {
  sumText.textContent = String(getSum()).padStart(4, "0");
}

numA.addEventListener("input", updateSum);
numB.addEventListener("input", updateSum);

document.querySelector("#submit-last").addEventListener("click", function () {
  if (getSum() < 0 || getSum() > 9999) {
    alert("The two numbers need to add up to a number from 0 to 9999.");
    return;
  }
  clearInterval(timer);
  document.querySelector("#out-last").textContent = sumText.textContent;
  showStep("done", "Done");
});

document.querySelector("#try-again").addEventListener("click", startOver);

// Done

document.querySelector("#submit-final").addEventListener("click", function () {
  document.querySelector("#final-buttons").hidden = true;
  document.querySelector("#submitted-message").hidden = false;
});

document.querySelector("#start-over").addEventListener("click", startOver);
