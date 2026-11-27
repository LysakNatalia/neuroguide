document.addEventListener('DOMContentLoaded', () => {
    console.log('Скрипты НейроГид успешно загружены!');

    // =========================================
    // ЛОГИКА КАСТОМНЫХ ОКОН ПРЕДУПРЕЖДЕНИЙ
    // =========================================
    const alertOverlay = document.getElementById('alert-overlay');
    const alertTitle = document.getElementById('alert-title');
    const alertMessage = document.getElementById('alert-message');
    const alertOkBtn = document.getElementById('alert-ok');
    const alertCancelBtn = document.getElementById('alert-cancel');

    let confirmCallback = null; // Сюда сохраняем действие при нажатии "ОК"

    // Функция для простого уведомления (аналог alert)
    function showAlert(title, message) {
        alertTitle.innerText = title;
        alertMessage.innerText = message;
        
        alertCancelBtn.style.display = 'none'; // Прячем кнопку Отмена
        alertOkBtn.innerText = 'ОК';           // Текст кнопки
        
        confirmCallback = null; 
        
        alertOverlay.classList.add('active');
    }

    // Функция для вопроса с выбором (аналог confirm)
    function showConfirm(title, message, onConfirm) {
        alertTitle.innerText = title;
        alertMessage.innerText = message;
        
        alertCancelBtn.style.display = 'block'; // Показываем кнопку Отмена
        alertOkBtn.innerText = 'Продолжить';    // Текст кнопки
        
        confirmCallback = onConfirm; 
        
        alertOverlay.classList.add('active');
    }

    // Обработчики кнопок окна
    if (alertOkBtn) {
        alertOkBtn.addEventListener('click', () => {
            alertOverlay.classList.remove('active');
            if (confirmCallback) {
                confirmCallback(); // Выполняем действие при подтверждении
                confirmCallback = null;
            }
        });
    }

    if (alertCancelBtn) {
        alertCancelBtn.addEventListener('click', () => {
            alertOverlay.classList.remove('active');
            confirmCallback = null;
        });
    }

    // Закрытие по клику на темный фон
    if (alertOverlay) {
        alertOverlay.addEventListener('click', (event) => {
            if (event.target === alertOverlay) {
                alertOverlay.classList.remove('active');
                confirmCallback = null;
            }
        });
    }

    // =========================================
    // 1. Обработка кнопки "Войти"
    // =========================================
    const btnLogin = document.querySelector('.js-btn-login');
    if (btnLogin) {
        btnLogin.addEventListener('click', (event) => {
            event.preventDefault(); 
            showAlert('Вход недоступен', 'Извините, сейчас эта функция не работает. Личный кабинет находится в разработке.');
        });
    }

    // =========================================
    // 2. Обработка кнопок "История" и "Новый чат"
    // =========================================
    const btnHistory = document.querySelector('.js-btn-history');
    if (btnHistory) {
        btnHistory.addEventListener('click', (event) => {
            event.preventDefault();
            showAlert('История недоступна', 'История ваших запросов пока недоступна, так как личный кабинет находится в разработке.');
        });
    }

    const btnNewChat = document.querySelector('.js-btn-new-chat');
    if (btnNewChat) {
        btnNewChat.addEventListener('click', (event) => {
            event.preventDefault(); 
            showConfirm(
                'Создание нового чата', 
                'Внимание: так как личный кабинет сейчас недоступен, при создании нового чата текущий чат будет стерт. Продолжить?',
                () => {
                    console.log('Пользователь подтвердил создание нового чата.');
                    // Здесь можно очистить поиск, если нужно
                    // document.getElementById('search-input').value = '';
                }
            );
        });
    }

    // =========================================
    // 3. Логика выпадающего окна фильтров
    // =========================================
    const btnFilter = document.querySelector('.btn-filter');
    const filterDropdown = document.getElementById('filter-dropdown');
    if (btnFilter && filterDropdown) {
        btnFilter.addEventListener('click', (event) => {
            event.stopPropagation();
            filterDropdown.classList.toggle('active');
        });
        document.addEventListener('click', (event) => {
            if (!filterDropdown.contains(event.target) && !btnFilter.contains(event.target)) {
                filterDropdown.classList.remove('active');
            }
        });
    }

    // =========================================
    // 4. ФИЛЬТРАЦИЯ И ПОИСК КАРТОЧЕК
    // =========================================
    const searchInput = document.getElementById('search-input');
    const checkboxes = document.querySelectorAll('.filter-checkbox input');
    const cards = document.querySelectorAll('.card');
    const noResultsMsg = document.getElementById('no-results');

    function filterCards() {
        if (!searchInput) return;
        const searchText = searchInput.value.toLowerCase().trim();
        const activeFilters = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.value);
        let visibleCount = 0;

        cards.forEach(card => {
            const title = card.getAttribute('data-title').toLowerCase();
            const categories = card.getAttribute('data-category').split(' ');
            const matchesSearch = title.includes(searchText);
            const matchesFilters = activeFilters.length === 0 || activeFilters.every(f => categories.includes(f));

            if (matchesSearch && matchesFilters) {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        if (noResultsMsg) {
            noResultsMsg.style.display = (visibleCount === 0) ? 'block' : 'none';
        }
    }

    if (searchInput) searchInput.addEventListener('input', filterCards);
    checkboxes.forEach(cb => cb.addEventListener('change', filterCards));

    // =========================================
    // 5. МОДАЛЬНОЕ ОКНО ПРИ КЛИКЕ НА КАРТОЧКУ (Детали)
    // =========================================
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalRatingVal = document.getElementById('modal-rating-val');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            modalImg.src = card.querySelector('.card-img').src;
            modalTitle.innerText = card.querySelector('h3').innerText;
            modalDesc.innerText = card.querySelector('p').innerText;
            modalRatingVal.innerText = card.querySelector('.rating-value').innerText;

            modalOverlay.classList.add('active');
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
    }
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (event) => {
            if (event.target === modalOverlay) modalOverlay.classList.remove('active');
        });
    }
});