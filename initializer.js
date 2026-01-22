const words = [
    'Love Letter',
    'picnic',
    'Hana & Alice',
    'Undo',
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
function createWord(container, word) {
    const span = document.createElement('span');
    span.className = 'word';
    span.textContent = word;
    span.dataset.word = word;

    span.style.top = '0px';
    span.style.left = getRandomInt(20, Math.max(21, container.clientWidth - 120)) + 'px';

    container.append(span);
    return span;
}