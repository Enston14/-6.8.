// Получаем элементы
const textInput = document.querySelector('#textInput');
const duplicateField = document.querySelector('#duplicateField');
const submitButton = document.querySelector('#submitButton');

// Обработчик ввода текста
textInput.addEventListener('input', function() {
    duplicateField.textContent = textInput.value;
});

// Обработчик отправки формы
submitButton.addEventListener('click', function(event) {
    // Отменяем стандартное поведение формы
    event.preventDefault();
    
    // Выводим текст в консоль
    console.log('Введенный текст:', textInput.value);
    
    // Очищаем поле ввода и дублирующее поле
    textInput.value = '';
    duplicateField.textContent = '';
});