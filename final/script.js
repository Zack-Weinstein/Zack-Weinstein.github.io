function showStep(id, progressText) {
  for (const section of document.querySelectorAll("main section")) {
    section.hidden = section.id !== id;
  }
  document.querySelector("#progress").textContent = progressText;
}

// Step 1: pick an area code on the map

const regions = document.querySelectorAll(".region");
const codeSelect = document.querySelector("#code-select");

function pickRegion(region) {
  for (const r of regions) {
    r.classList.remove("picked");
  }
  region.classList.add("picked");

  document.querySelector("#picked-place").textContent = region.dataset.state;

  codeSelect.innerHTML = "";
  for (const code of region.dataset.codes.split(" ")) {
    codeSelect.innerHTML += "<option>" + code + "</option>";
  }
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

document.querySelector("#submit-area").addEventListener("click", function () {
  if (codeSelect.value === "") {
    alert("Click the map to pick an area code first.");
    return;
  }
  document.querySelector("#out-area").textContent = codeSelect.value;
  showStep("step2", "Step 2 of 3");
});

// Step 2: higher or lower

let low = 0;
let high = 999;
let guess = 500;
let guessCount = 1;

function nextGuess() {
  guess = Math.floor((low + high) / 2);
  guessCount++;
  document.querySelector("#guess").textContent = String(guess).padStart(3, "0");
  document.querySelector("#guess-count").textContent = "Guess " + guessCount;
}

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
});

// Step 3: two numbers that add up to the last four digits

const numA = document.querySelector("#num-a");
const numB = document.querySelector("#num-b");
const sumText = document.querySelector("#sum");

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
  document.querySelector("#out-last").textContent = sumText.textContent;
  showStep("done", "Done");
});

// Done

document.querySelector("#start-over").addEventListener("click", function () {
  location.reload();
});
