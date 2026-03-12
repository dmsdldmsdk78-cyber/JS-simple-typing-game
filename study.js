/* =========================
   0️⃣ DOM 요소 가져오기
========================= */
const container = document.querySelector('#container'); // 단어가 떨어질 박스
const input = document.querySelector('#input');         // 정답 입력창
const startBtn = document.querySelector('#startBtn');   // 시작 버튼
const endBtn = document.querySelector('#endBtn');       // 종료 버튼

// 성공 오버레이(결과창)
const resultOverlay = document.querySelector('#resultOverlay');
const resultTime = document.querySelector('#resultTime');
const restartBtn = document.querySelector('#restartBtn');

/* =========================
   1️⃣ 게임 상태 변수들 (게임이 기억해야 하는 값들)
========================= */

// ✅ 화면에 떠 있는 단어 목록: { el, y }
let fallingWords = [];

// ✅ 아직 안 나온 단어 덱(중복 방지): words에서 복사해와서 "뽑으면 삭제"
let remainingWords = [];

// ✅ 떨어지는 속도(px)
let speed = 0.25;

// ✅ 게임 진행 중인가?
let isGameOver = true;

// ✅ requestAnimationFrame id (루프 중복 방지 / 중단용)
let rafId = null;

// ✅ 단어 순차 생성용 타이머
let spawnTimer = null; 

// ✅ 시작 시간(초 계산용)
let startTime = 0;


/* =========================
   2️⃣ 유틸: 랜덤 정수 & 루프 정리
========================= */

// [필수] 0 이상 max 미만 랜덤 정수
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

// ✅ 루프를 안전하게 멈추는 함수 (꼬임 방지 핵심)
function stopLoop() {
    if (rafId) cancelAnimationFrame(rafId); //값이있을때 비워라.
    rafId = null;
}


/* =========================
   3️⃣ 단어 하나 추가하기 (덱에서 뽑아 화면에 등록)
========================= */
/*
  ✅ addWord 한 문장
  "remainingWords(덱)에서 랜덤으로 하나 뽑아(삭제) → span 만들고 → fallingWords에 push"
*/
function addWord() {
    if (remainingWords.length === 0) return;

    // 덱에서 랜덤으로 하나 뽑고(=삭제) 중복 방지
    const idx = getRandomInt(0, remainingWords.length);
    const word = remainingWords.splice(idx, 1)[0];

    // createWord(container, word)는 기존 initializer.js의 공장 함수라고 가정
    const el = createWord(container, word);

    // 화면 목록에 등록
    fallingWords.push({ el, y: 0 });
}


/* =========================
   4️⃣ 게임 시작/종료/초기화
========================= */
/*
  ✅ resetGame 한 문장
  "화면 단어 제거 + 배열 초기화 + 입력/오버레이 정리"
*/
function resetGame() {
    // 화면에 남아있는 span들 제거
    fallingWords.forEach(w => w.el.remove());

    // 배열 초기화
    fallingWords = [];

    // 덱 새로 채우기(중복 방지용)
    remainingWords = [...words];

    // 입력창 초기화
    input.value = '';

    // 결과창 숨기기(리셋)
    resultOverlay.classList.add('hidden');
}

/*
  ✅ startGame 한 문장
  "reset → 상태 ON → 시간 기록 → 단어 2개 생성 → loop 시작"
*/
function startGame() {

       if (spawnTimer) {
        clearInterval(spawnTimer);
        spawnTimer = null;
    }
    resetGame();

    isGameOver = false;
    startTime = Date.now();

    // 시작 시 단어 1개 깔기
    addWord();

    // 이후엔 일정 간격으로 1개씩
    if (spawnTimer) clearInterval(spawnTimer);
    spawnTimer = setInterval(() => {
        if (isGameOver) return;        // 게임 끝나면 더 안 뽑음
        if (remainingWords.length === 0) return; // 덱 비면 더 안 뽑음
        addWord();
    }, 1800);

    // 루프 중복 방지: 기존 루프 중단 후 새로 시작
    stopLoop();
    rafId = requestAnimationFrame(loop);
}

/*
  ✅ endGame 한 문장
  "게임 멈춤 + 루프 정리 + 시작 버튼 다시 보이게"
*/
function endGame() {
    isGameOver = true;
    stopLoop();

    if (spawnTimer) clearInterval(spawnTimer);
    spawnTimer = null;

    startBtn.style.display = '';
}


/* =========================
   5️⃣ 메인 루프 (매 프레임 단어를 아래로 이동)
========================= */
/*
  ✅ loop 한 문장
  "fallingWords 전부 y+=speed 해서 아래로 이동 → 바닥 닿으면 gameOver → 아니면 다음 프레임"
*/
function loop() {
    if (isGameOver) return;

    for (const w of fallingWords) {
        w.y += speed;
        w.el.style.top = w.y + 'px';

        // 바닥 체크
        const bottom = container.clientHeight - w.el.offsetHeight;
        if (w.y >= bottom) {
            gameOver();
            return;
        }
    }

    rafId = requestAnimationFrame(loop);
}


/* =========================
   6️⃣ 입력 처리 (맞춘 단어 삭제 + 새 단어 추가 + 성공 체크)
========================= */
/*
  ✅ removeWord 한 문장
  "입력값과 같은 단어(span dataset.word) 삭제 → 맞췄으면 addWord → 다 비면 success → input 비우기"
*/
function removeWord() {
    if (isGameOver) return; // 게임 중일 때만

    const value = input.value.trim();
    if (!value) return;

    let removed = false;

    // 화면 목록에서 정답 단어 제거
    fallingWords = fallingWords.filter(w => {
        if (w.el.dataset.word === value) {
            w.el.remove();
            removed = true;
            return false;
        }
        return true;
    });

    // 성공 조건: 덱도 비고, 화면도 비면 성공
    if (remainingWords.length === 0 && fallingWords.length === 0) {
        success();
    }

    // 입력창 비우기
    input.value = '';
}


/* =========================
   7️⃣ 성공/게임오버 UI
========================= */
function success() {
    isGameOver = true;
    stopLoop();

    if (spawnTimer) clearInterval(spawnTimer);
    spawnTimer = null;

    const seconds = ((Date.now() - startTime) / 1000).toFixed(1);
    resultTime.textContent = `총 소요 시간: ${seconds}초`;

    resultOverlay.classList.remove('hidden');
}

function gameOver() {
    isGameOver = true;
    stopLoop();

    if (spawnTimer) clearInterval(spawnTimer);
    spawnTimer = null;

    alert('٩(இ ⌓ இ๑)۶\nGAME OVER💥');
}


/* =========================
   8️⃣ 이벤트 등록 (버튼/입력 연결)
========================= */

// START
startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    startGame();
});

// END
endBtn.addEventListener('click', () => {
    endGame();
});

// RESTART (오버레이 닫고 시작 버튼 다시 보여주기)
restartBtn.addEventListener('click', () => {
    resultOverlay.classList.add('hidden');
    startBtn.style.display = '';
    input.value = '';
});

// ✅ Enter
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        removeWord();
    }
});
