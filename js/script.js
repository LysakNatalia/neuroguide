document.addEventListener('DOMContentLoaded', () => {
    console.log('Скрипты НейроГид успешно загружены!');

    // =========================================
    // 1. ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ
    // =========================================
    const cardsContainer = document.getElementById('cards-container');
    const searchInput = document.getElementById('search-input');
    const checkboxes = document.querySelectorAll('.filter-checkbox input');
    const noResultsMsg = document.getElementById('no-results');
    const btnRefresh = document.querySelector('.js-btn-refresh');
    
    // Элементы модального окна карточки
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalRatingVal = document.getElementById('modal-rating-val');

    // Переменные для кастомных окон предупреждений
    const alertOverlay = document.getElementById('alert-overlay');
    const alertTitle = document.getElementById('alert-title');
    const alertMessage = document.getElementById('alert-message');
    const alertOkBtn = document.getElementById('alert-ok');
    const alertCancelBtn = document.getElementById('alert-cancel');
    let confirmCallback = null;

    // Глобальное хранилище всех загруженных карточек
    let allCardsData = [];
    // Флаг: показываем ли мы сейчас случайную подборку или результаты поиска/фильтра
    let isShowingRandom = true; 

    // =========================================
    // 2. КАСТОМНЫЕ ОКНА
    // =========================================
    function showAlert(title, message) {
        alertTitle.innerText = title; alertMessage.innerText = message;
        alertCancelBtn.style.display = 'none'; alertOkBtn.innerText = 'ОК';
        confirmCallback = null; alertOverlay.classList.add('active');
    }

    function showConfirm(title, message, onConfirm) {
        alertTitle.innerText = title; alertMessage.innerText = message;
        alertCancelBtn.style.display = 'block'; alertOkBtn.innerText = 'Продолжить';
        confirmCallback = onConfirm; alertOverlay.classList.add('active');
    }

    if (alertOkBtn) alertOkBtn.addEventListener('click', () => {
        alertOverlay.classList.remove('active');
        if (confirmCallback) { confirmCallback(); confirmCallback = null; }
    });
    if (alertCancelBtn) alertCancelBtn.addEventListener('click', () => {
        alertOverlay.classList.remove('active'); confirmCallback = null;
    });
    if (alertOverlay) alertOverlay.addEventListener('click', (event) => {
        if (event.target === alertOverlay) { alertOverlay.classList.remove('active'); confirmCallback = null; }
    });

    // Кнопки в шапке
    document.querySelector('.js-btn-login')?.addEventListener('click', (e) => {
        e.preventDefault(); showAlert('Вход недоступен', 'Извините, сейчас эта функция не работает. Личный кабинет находится в разработке.');
    });
    document.querySelector('.js-btn-history')?.addEventListener('click', (e) => {
        e.preventDefault(); showAlert('История недоступна', 'История ваших запросов пока недоступна.');
    });
    document.querySelector('.js-btn-new-chat')?.addEventListener('click', (e) => {
        e.preventDefault(); 
        showConfirm('Новый чат', 'Внимание: так как личный кабинет сейчас недоступен, при создании нового чата текущий чат будет стерт. Продолжить?', () => console.log('Чат создан'));
    });

    // Выпадающее окно фильтров
    const btnFilter = document.querySelector('.btn-filter');
    const filterDropdown = document.getElementById('filter-dropdown');
    if (btnFilter && filterDropdown) {
        btnFilter.addEventListener('click', (event) => {
            event.stopPropagation(); filterDropdown.classList.toggle('active');
        });
        document.addEventListener('click', (event) => {
            if (!filterDropdown.contains(event.target) && !btnFilter.contains(event.target)) {
                filterDropdown.classList.remove('active');
            }
        });
    }

    // =========================================
    // 3. ЗАГРУЗКА ДАННЫХ ИЗ JSON (FETCH)
    // =========================================
    async function loadCards() {
        try {
            const response = await fetch('data/data.json');
            if (!response.ok) throw new Error(`Ошибка HTTP: ${response.status}`);
            
            allCardsData = await response.json();
            
            // При первой загрузке показываем 6 случайных карточек
            showRandomCards();

        } catch (error) {
            console.error('Ошибка при загрузке карточек:', error);
            if (cardsContainer) {
                cardsContainer.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: #fff; border-radius: 16px; border: 1px solid #8D8179;">
                        <h3 style="color: #d9534f; margin-bottom: 10px;">Не удалось загрузить данные</h3>
                        <p style="color: #596047;">Пожалуйста, проверьте подключение к интернету или попробуйте позже.</p>
                    </div>
                `;
            }
        }
    }

    // =========================================
    // 4. ОТРИСОВКА КАРТОЧЕК
    // =========================================
    function renderCards(cardsData) {
        if (!cardsContainer) return;
        cardsContainer.innerHTML = ''; 

        if (cardsData.length === 0) {
            if (noResultsMsg) noResultsMsg.style.display = 'block';
            return;
        } else {
            if (noResultsMsg) noResultsMsg.style.display = 'none';
        }

        cardsData.forEach(item => {
            const card = document.createElement('article');
            card.className = 'card';
            card.setAttribute('data-category', item.tags.join(' '));
            card.setAttribute('data-title', item.title);

            card.innerHTML = `
                <div class="card-image-wrapper">
                    <img src="${item.image}" alt="${item.title}" class="card-img">
                </div>
                <div class="card-content">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <div class="card-footer">
                        <span class="card-label">Оценка:</span>
                        <div class="card-rating">
                            <span class="rating-value">4.5</span>
                            <img src="assets/images/icon-star.png" alt="Звезда" class="star-icon">
                        </div>
                    </div>
                </div>
            `;

            cardsContainer.appendChild(card);
        });

        attachCardEvents();
    }

    // =========================================
    // 5. СОБЫТИЯ ДЛЯ КАРТОЧЕК (МОДАЛЬНОЕ ОКНО)
    // =========================================
    function attachCardEvents() {
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                modalImg.src = card.querySelector('.card-img').src;
                modalTitle.innerText = card.querySelector('h3').innerText;
                modalDesc.innerText = card.querySelector('p').innerText;
                modalRatingVal.innerText = card.querySelector('.rating-value').innerText;
                modalOverlay.classList.add('active');
            });
        });
    }

    if (modalClose) modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
    if (modalOverlay) modalOverlay.addEventListener('click', (event) => {
        if (event.target === modalOverlay) modalOverlay.classList.remove('active');
    });

    // =========================================
    // 6. ЛОГИКА СЛУЧАЙНОЙ ПОДБОРКИ (6 ШТУК)
    // =========================================
    function showRandomCards() {
        isShowingRandom = true;
        // Перемешиваем копию массива
        const shuffled = [...allCardsData].sort(() => 0.5 - Math.random());
        // Берем первые 6
        const randomSix = shuffled.slice(0, 6);
        renderCards(randomSix);
    }

    // Обработчик кнопки "Обновить подборку"
    if (btnRefresh) {
        btnRefresh.addEventListener('click', () => {
            // Очищаем поиск и фильтры при обновлении
            if (searchInput) searchInput.value = '';
            checkboxes.forEach(cb => cb.checked = false);
            
            showRandomCards();
        });
    }

    // =========================================
    // 7. ПОИСК И ФИЛЬТРАЦИЯ (ПО ВСЕЙ БАЗЕ)
    // =========================================
    function filterCards() {
        if (!searchInput) return;

        const searchText = searchInput.value.toLowerCase().trim();
        const activeFilters = Array.from(checkboxes