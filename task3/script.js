// Получаем элементы кругов
const redLight = document.querySelector('#redLight');
const yellowLight = document.querySelector('#yellowLight');
const greenLight = document.querySelector('#greenLight');

// Текущее состояние светофора
let currentState = 'red'; // Начинаем с красного

// Функция для сброса всех цветов
function resetLights() {
    redLight.classList.remove('active-red');
    yellowLight.classList.remove('active-yellow');
    greenLight.classList.remove('active-green');
}

// Функция для установки цвета
function setLight(color) {
    resetLights();
    
    switch(color) {
        case 'red':
            redLight.classList.add('active-red');
            currentState = 'red';
            break;
        case 'yellow':
            yellowLight.classList.add('active-yellow');
            currentState = 'yellow';
            break;
        case 'green':
            greenLight.classList.add('active-green');
            currentState = 'green';
            break;
    }
}

// Обработчики кликов для каждого круга
redLight.addEventListener('click', function() {
    if (currentState === 'red') {
        setLight('yellow');
    } else if (currentState === 'green') {
        setLight('red');
    }
});

yellowLight.addEventListener('click', function() {
    if (currentState === 'yellow') {
        setLight('red');
    } else if (currentState === 'red') {
        setLight('yellow');
    }
});

greenLight.addEventListener('click', function() {
    if (currentState === 'green') {
        setLight('red');
    } else if (currentState === 'yellow') {
        setLight('green');
    }
});

// Инициализация - начинаем с красного
setLight('red');