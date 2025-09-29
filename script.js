let display = document.getElementById('result');

function appendToDisplay(value) {
    const validChars = /[0-9+\-*/.]/;
    if (!validChars.test(value)) {
        return;
    }
    
    const lastChar = display.value.slice(-1);
    const operatorChars = /[+\-*/]/;
    if (operatorChars.test(lastChar) && operatorChars.test(value)) {
        return;
    }
    
    if (value === '.') {
        const parts = display.value.split(/[+\-*/]/);
        const currentNumber = parts[parts.length - 1];
        if (currentNumber.includes('.')) {
            return;
        }
    }
    
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    try {
        if (display.value.includes('/0')) {
            display.value = 'Error: División por cero';
            return;
        }
        
        let expression = display.value.replace(/÷/g, '/');
        
        const lastChar = expression.slice(-1);
        if (/[+\-*/]/.test(lastChar)) {
            display.value = 'Error: Expresión incompleta';
            return;
        }
        
        let result = eval(expression);
        
        if (!isFinite(result)) {
            display.value = 'Error: Resultado no válido';
            return;
        }
        
        display.value = parseFloat(result.toFixed(10));
    } catch (error) {
        display.value = 'Error';
    }
}

document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (/[0-9+\-*/.=]/.test(key)) {
        event.preventDefault();
        
        if (key === '=' || key === 'Enter') {
            calculate();
        } else {
            appendToDisplay(key);
        }
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        event.preventDefault();
        clearDisplay();
    } else if (key === 'Backspace') {
        event.preventDefault();
        display.value = display.value.slice(0, -1);
    }
});