let display = document.getElementById('screen')
let buttons = document.querySelectorAll(".btn");

buttons.forEach((get) => {
    get.addEventListener('click', (eve) => {
        const val = eve.target.value;
        display.value += val
        if (val === 'C') {
            display.value = ' ';
        } 
    })
})

let calculation = document.getElementById('result').addEventListener('click', function () {
    let result = eval(display.value);
    display.value = result;
})



