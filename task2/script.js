const consoleLog = document.querySelector('#consoleLog');

consoleLog.addEventListener('click', () => {
    alert('Служит для вывода информации в консоль')
})

// Обработчик для alert
const alertExample = document.querySelector('#alert');

alertExample.addEventListener('click', () => {
    alert('Служит для показа сообщения пользователю');
});

// Обработчик для prompt
const promptExample = document.querySelector('#prompt');

promptExample.addEventListener('click', () => {
    alert('Служит для запроса ввода от пользователя');
});