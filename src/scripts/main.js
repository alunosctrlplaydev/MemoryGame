function urlBuilder(){}

let card = new CardManager(urlBuilder);
let board = new BoardMananer('board', 50, card);

let select = document.getElementById('numCards');
let menu = document.getElementById('menu');
let start = document.getElementById('start');

for (let i = 4; i <= 10; i += 2) {
    let n = i*i;
    let option = document.createElement('option');

    option.value = n;
    option.innerText = n;

    select.appendChild(option);
}

start.addEventListener('click', () => {
    menu.classList.add('hidden');
    board.node.classList.remove('hidden');
    board.fill(select.value)
});

start.click();  