const words = [
    'Love Letter',
    'picnic',
    'hana & alice',
    'undo',
    'April Story',
    'Lily ChouChou',
    'Butterfly',
    'Rainbow Song',
    'Last Letter'
];

// 랜덤 숫자
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

// 단어 하나 생성
function createWord(container) {
    const word = words[getRandomInt(0, words.length)];
    const span = document.createElement('span');
    span.className = 'word';
    span.textContent = word;
    span.dataset.word = word;

    // 시작 위치
    span.style.top = '0px';
    span.style.left = getRandomInt(20, Math.max(21, container.clientWidth - 120)) + 'px';

    container.append(span);
    return span;
}