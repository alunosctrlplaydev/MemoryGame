let select = document.getElementById('numCards');
let menu = document.getElementById('menu');
let start = document.getElementById('start');


for (let i = 4; i <= 14; i += 2) {
    let n = i*i;
    let option = document.createElement('option');

    option.value = n;
    option.innerText = n;

    select.appendChild(option);
}