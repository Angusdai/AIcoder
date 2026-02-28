const COST_PER_PLAY = 10;
const prizeMap = {
  0: 30,
  1: 50,
  2: 80,
  3: 120,
  4: 200,
  5: 500,
  6: 1000,
  7: 2000,
  8: 5000,
  9: 10000,
};

let balance = 100;
let history = [];

const balanceEl = document.getElementById("balance");
const resultTextEl = document.getElementById("resultText");
const playBtn = document.getElementById("playBtn");
const historyListEl = document.getElementById("historyList");
const slots = [
  document.getElementById("slot1"),
  document.getElementById("slot2"),
  document.getElementById("slot3"),
];

function randomDigit() {
  return Math.floor(Math.random() * 10);
}

function renderHistory() {
  historyListEl.innerHTML = "";

  if (history.length === 0) {
    const li = document.createElement("li");
    li.textContent = "暂无中奖记录";
    historyListEl.appendChild(li);
    return;
  }

  history.forEach((item) => {
    const li = document.createElement("li");
    li.className = "win";
    li.textContent = `开奖号码 ${item.digit}${item.digit}${item.digit}，中奖 ${item.prize} 元`;
    historyListEl.appendChild(li);
  });
}

function updateUI() {
  balanceEl.textContent = String(balance);
  playBtn.disabled = balance < COST_PER_PLAY;
  if (playBtn.disabled) {
    resultTextEl.textContent = "资金不足";
    resultTextEl.className = "lose";
  }
}

function play() {
  if (balance < COST_PER_PLAY) {
    return;
  }

  balance -= COST_PER_PLAY;
  const nums = [randomDigit(), randomDigit(), randomDigit()];
  slots.forEach((slot, idx) => {
    slot.textContent = String(nums[idx]);
  });

  const isWin = nums[0] === nums[1] && nums[1] === nums[2];

  if (isWin) {
    const digit = nums[0];
    const prize = prizeMap[digit];
    balance += prize;
    history.unshift({ digit, prize });

    resultTextEl.textContent = `恭喜中奖 ${prize} 元`;
    resultTextEl.className = "win";
    renderHistory();
  } else {
    resultTextEl.textContent = "未中奖";
    resultTextEl.className = "lose";
  }

  updateUI();
}

playBtn.addEventListener("click", play);
updateUI();
renderHistory();
