/* =========================
   0️⃣ DOM 요소 가져오기
========================= */
const container = document.querySelector('#container');
const input = document.querySelector('#input');
const startBtn = document.querySelector('#startBtn');
const endBtn = document.querySelector('#endBtn');


/* =========================
   1️⃣ 게임 상태 변수들
========================= */

// 화면에 떨어지고 있는 단어들
// 형태: { el: span요소, y: 현재 y좌표 }
let fallingWords = [];

// 단어가 떨어지는 속도 (px)
let speed = 0.6;

// 게임이 끝났는지 여부
let isGameOver = true;

// requestAnimationFrame 중복 실행 방지용
let rafId = null;


/* =========================
   2️⃣ 단어 하나 추가하는 함수
========================= */
function addWord() {
    // initializer.js에 있는 createWord 사용
    const el = createWord(container);

    // y좌표를 같이 관리해야 하므로 객체로 저장
    fallingWords.push({
        el: el,
        y: 0
    });
}


/* =========================
   3️⃣ 게임 시작
========================= */
function startGame() {
    // 혹시 남아있던 단어들 전부 제거
    fallingWords.forEach(word => word.el.remove());
    fallingWords = [];

    isGameOver = false;

    // 처음에 단어 2개 생성
    addWord();
    addWord();

    // 이미 루프가 돌고 있으면 중단
    if (rafId) cancelAnimationFrame(rafId);

    // 떨어지는 루프 시작
    rafId = requestAnimationFrame(fallLoop);
}


/* =========================
   4️⃣ 게임 종료 (END 버튼)
========================= */
function endGame() {
    isGameOver = true;

    // 애니메이션 루프 중단
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
}


/* =========================
   5️⃣ 단어 떨어지는 메인 루프
========================= */
function fallLoop() {
    // 게임 끝났으면 아무것도 안 함
    if (isGameOver) return;

    // 떨어지고 있는 모든 단어 처리
    for (const word of fallingWords) {
        // y좌표 증가
        word.y += speed;
        word.el.style.top = word.y + 'px';

        // 바닥에 닿았는지 체크
        const bottom =
            container.clientHeight - word.el.offsetHeight;

        if (word.y >= bottom) {
            gameOver();
            return;
        }
    }

    // 다음 프레임 요청
    rafId = requestAnimationFrame(fallLoop);
}


/* =========================
   6️⃣ 입력해서 단어 맞추기
========================= */
function removeWord() {
    const value = input.value.trim();
    if (!value) return;

    let removed = false;

    // 맞춘 단어 제거
    fallingWords = fallingWords.filter(word => {
        if (word.el.dataset.word === value) {
            word.el.remove();
            removed = true;
            return false; // 배열에서 제거
        }
        return true;
    });

    // 하나 맞췄으면 새 단어 하나 추가
    if (removed) {
        addWord();
    }

    // 입력창 초기화
    input.value = '';
}


/* =========================
   7️⃣ 게임 오버 처리
========================= */
function gameOver() {
    isGameOver = true;
    alert('GAME OVER');
}


/* =========================
   8️⃣ 이벤트 등록
========================= */

// START 버튼
startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none'; // 시작하면 숨김
    startGame();
});

// END 버튼
endBtn.addEventListener('click', () => {
    endGame();
    startBtn.style.display = ''; // 다시 START 보이게
});

// 입력 후 엔터(change 이벤트)
input.addEventListener('change', removeWord);
