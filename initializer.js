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

// 랜덤 숫자 만들기
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

// 단어 하나 생성
function createWord(container, word) {
    const span = document.createElement('span'); //만들기
    span.className = 'word';  //채우기
    span.textContent = word;
    span.dataset.word = word;

    span.style.top = '0px';

    const maxLeft = container.clientWidth - 100; //단어가 밖으로 튀어나오지 않게
    const x = getRandomInt(20, maxLeft); //getRandomInt함수 적용해서 css잡아주기

    span.style.left = x + 'px'; 

    container.append(span); //붙이기
    
    return span;
}