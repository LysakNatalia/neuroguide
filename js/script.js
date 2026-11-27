document.addEventListener('DOMContentLoaded', () => {
    console.log('Скрипты НейроГид успешно загружены!');

    // 1. Обработка кнопки "Войти"
    const btnLogin = document.querySelector('.js-btn-login');
    
    if (btnLogin) {
        btnLogin.addEventListener('click', (event) => {
            // Предотвращаем стандартное поведение кнопки (если она вдруг станет type="submit")
            event.preventDefault(); 
            
            // Показываем системное окно
            alert('Извините, сейчас эта функция не работает. Личный кабинет находится в разработке.');
        });
    }

    // 2. Обработка кнопки "Новый чат" (иконка плюса)
    const btnNewChat = document.querySelector('.js-btn-new-chat');

    if (btnNewChat) {
        btnNewChat.addEventListener('click', (event) => {
            // Отменяем переход по ссылке href="#"
            event.preventDefault(); 

            // Показываем подтверждение (ОК = true, Отмена = false)
            const userConfirmed = confirm('Внимание: так как личный кабинет сейчас недоступен, при создании нового чата текущий чат будет стерт. Продолжить?');

            if (userConfirmed) {
                // Если пользователь нажал ОК, можно было бы очистить чат (пока просто выводим в консоль)
                console.log('Пользователь подтвердил создание нового чата.');
                // Здесь в будущем будет логика очистки: clearChat();
            } else {
                // Если нажал Отмена
                console.log('Создание нового чата отменено.');
            }
        });
    }
});