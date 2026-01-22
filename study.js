/* =========================
   DOM
========================= */
const container = document.querySelector('#container');
const input = document.querySelector('#input');
const startBtn = document.querySelector('#startBtn');
const endBtn = document.querySelector('#endBtn');
const resultOverlay = document.querySelector('#resultOverlay');
const resultTime = document.querySelector('#resultTime');
const restartBtn = document.querySelector('#restartBtn');

/* =========================
   상태
========================= */
let fallingWords = [];
let remainingWords = [];
let speed = 0.6;
let isGameOver = true;
let rafId = null;
let startTime = 0;

/* =========================
   단어 추가
========================= */
function addWord() {
  if (remainingWords.length === 0) return;

  const idx = getRandomInt(0, remainingWords.length);
  const word = remainingWords.splice(idx, 1)[0];
  const el = createWord(container, word);

  fallingWords.push({ el, y: 0 });
}

/* =========================
   게임 시작
========================= */
function startGame() {
  // 초기화
  fallingWords.forEach(w => w.el.remove());
  fallingWords = [];
  remainingWords = [...words];
  isGameOver = false;

  startTime = Date.now();

  addWord();
  addWord();

  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(loop);
}

/* =========================
   메인 루프
========================= */
function loop() {
  if (isGameOver) return;

  for (const w of fallingWords) {
    w.y += speed;
    w.el.style.top = w.y + 'px';

    const bottom = container.clientHeight - w.el.offsetHeight;
    if (w.y >= bottom) {
      gameOver();
      return;
    }
  }

  rafId = requestAnimationFrame(loop);
}

/* =========================
   입력 처리
========================= */
function removeWord() {
  const value = input.value.trim();
  if (!value) return;

  let removed = false;

  fallingWords = fallingWords.filter(w => {
    if (w.el.dataset.word === value) {
      w.el.remove();
      removed = true;
      return false;
    }
    return true;
  });

  if (removed) addWord();

  // 성공 조건
  if (remainingWords.length === 0 && fallingWords.length === 0) {
    success();
  }

  input.value = '';
}

/* =========================
   성공 / 실패
========================= */
function success() {
  isGameOver = true;

  const seconds =
    ((Date.now() - startTime) / 1000).toFixed(1);

  resultTime.textContent = `총 소요 시간: ${seconds}초`;
  resultOverlay.classList.remove('hidden');
}

function gameOver() {
  isGameOver = true;
  alert('٩(இ ⌓ இ๑)۶\nGAME OVER💥');
}

/* =========================
   이벤트
========================= */
startBtn.addEventListener('click', () => {
  startBtn.style.display = 'none';
  startGame();
});

endBtn.addEventListener('click', () => {
  isGameOver = true;
  cancelAnimationFrame(rafId);
  startBtn.style.display = '';
});

restartBtn.addEventListener('click', () => {
  resultOverlay.classList.add('hidden');
  startBtn.style.display = '';
});

input.addEventListener('change', removeWord);
