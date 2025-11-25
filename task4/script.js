const link = document.querySelector('#changeLink');

link.addEventListener('click', function(event) {
    // Отменяем стандартное поведение ссылки
    event.preventDefault();
    
    // Запрашиваем текст у пользователя
    const userText = prompt('Введите новый текст для ссылки:');
    
    // Если пользователь ввел текст (не нажал "Отмена")
    if (userText !== null) {
        // Меняем текст ссылки на введенный
        link.textContent = userText;
    }
});