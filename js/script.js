document.addEventListener('DOMContentLoaded', () => {
    console.log('Скрипты НейроГид успешно загружены!');

    // =========================================
    // 1. Обработка кнопки "Войти"
    // =========================================
    const btnLogin = document.querySelector('.js-btn-login');
    
    if (btnLogin) {
        btnLogin.addEventListener('click', (event) => {
            event.preventDefault(); 
            alert('Извините, сейчас эта функция не работает. Личный кабинет находится в разработке.');
        });
    }

    // =========================================
    // 2. Обработка кнопки "Новый чат"
    // =========================================
    const btnNewChat = document.querySelector('.js-btn-new-chat');

    if (btnNewChat) {
        btnNewChat.addEventListener('click', (event) => {
            event.preventDefault(); 
            const userConfirmed = confirm('Внимание: так как личный кабинет сейчас недоступен, при создании нового чата текущий чат будет стерт. Продолжить?');

            if (userConfirmed) {
                console.log('Пользователь подтвердил создание нового чата.');
                // Здесь в будущем будет логика очистки чата
            } else {
                console.log('Создание нового чата отменено.');
            }
        });
    }

    // =========================================
    // 3. Логика выпадающего окна фильтров
    // =========================================
    const btnFilter = document.querySelector('.btn-filter');
    const filterDropdown = document.getElementById('filter-dropdown');

    if (btnFilter && filterDropdown) {
        // Открытие/закрытие по клику на иконку воронки
        btnFilter.addEventListener('click', (event) => {
            event.stopPropagation(); // Останавливаем всплытие
            filterDropdown.classList.toggle('active');
        });

        // Закрытие окна при клике в любое другое место страницы
        document.addEventListener('click', (event) => {
            if (!filterDropdown.contains(event.target) && !btnFilter.contains(event.target)) {
                filterDropdown.classList.remove('active');
            }
        });
    }
});