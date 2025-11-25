const consoleLog = document.querySelector('#consoleLog');
const alertExample = document.querySelector('#alert');
const promptExample = document.querySelector('#prompt');

consoleLog.addEventListener('click', () => {
    alert('Служит для вывода информации в консоль');
});

alertExample.addEventListener('click', () => {
    alert('Служит для показа сообщения пользователю');
});

promptExample.addEventListener('click', () => {
    alert('Служит для запроса ввода от пользователя');
});
