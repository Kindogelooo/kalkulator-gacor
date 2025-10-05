const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

// Variabel untuk menyimpan data perhitungan
let currentInput = '0';
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

function updateDisplay() {
    display.value = currentInput;
}

function handleNumber(number) {
    if (waitingForSecondOperand === true) {
        currentInput = number;
        waitingForSecondOperand = false;
    } else {
        // Mencegah nol ganda di awal
        currentInput = currentInput === '0' ? number : currentInput + number;
    }
}

function handleDecimal() {
    if (waitingForSecondOperand === true) {
        currentInput = '0.';
        waitingForSecondOperand = false;
        return;
    }

    // Hanya tambahkan titik jika belum ada
    if (!currentInput.includes('.')) {
        currentInput += '.';
    }
}

function handleOperator(nextOperator) {
    const inputValue = parseFloat(currentInput);

    if (operator && waitingForSecondOperand) {
        // Jika operator diklik dua kali, ganti operator
        operator = nextOperator;
        return;
    }

    if (firstOperand === null) {
        firstOperand = inputValue;
    } else if (operator) {
        // Lakukan perhitungan jika sudah ada operator dan operand kedua
        const result = performCalculation(firstOperand, inputValue, operator);
        currentInput = String(result);
        firstOperand = result;
    }

    waitingForSecondOperand = true;
    operator = nextOperator;
}

function performCalculation(op1, op2, op) {
    if (op === '+') return op1 + op2;
    if (op === '-') return op1 - op2;
    if (op === '*') return op1 * op2;
    if (op === '/') return op1 / op2;
    return op2;
}

function resetCalculator() {
    currentInput = '0';
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
}

// Menambahkan event listener ke semua tombol
buttons.forEach(button => {
    button.addEventListener('click', (event) => {
        const { target } = event;
        const value = target.textContent;
        const action = target.dataset.action;
        const op = target.dataset.operator;

        // Jika yang diklik adalah tombol angka
        if (target.classList.contains('number')) {
            handleNumber(value);
        } 
        // Jika yang diklik adalah tombol operator
        else if (target.classList.contains('operator')) {
            handleOperator(op);
        } 
        // Jika yang diklik adalah tombol desimal
        else if (action === 'decimal') {
            handleDecimal();
        } 
        // Jika yang diklik adalah tombol clear
        else if (action === 'clear') {
            resetCalculator();
        } 
        // Jika yang diklik adalah tombol sama dengan
        else if (action === 'calculate') {
            handleOperator(operator); // Menggunakan operator yang tersimpan
            operator = null; // Selesaikan perhitungan
        }

        updateDisplay();
    });
});

// Inisialisasi tampilan saat pertama kali dimuat
updateDisplay();