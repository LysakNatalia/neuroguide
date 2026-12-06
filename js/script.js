document.addEventListener('DOMContentLoaded', () => {
    console.log('Скрипты НейроГид успешно загружены!');

    // =========================================
    // 1. РЕЗЕРВНЫЕ ДАННЫЕ (Если JSON заблокирован)
    // =========================================
    const fallbackData = [
        { id: 1, title: "Подобрать подарок", description: "Опишите получателя — получите идеи и сценарий подбора", tags: ["paid", "russian"], image: "assets/images/gift.jpg", tools: [{ name: "GigaChat", type: "russian", price: "free", desc: "Бесплатно подскажет идеи." }, { name: "Яндекс 360 с Алисой", type: "russian", price: "paid", desc: "Встроенный ИИ." }, { name: "ChatGPT", type: "foreign", price: "free", desc: "Универсальный помощник." }, { name: "Midjourney", type: "foreign", price: "paid", desc: "Создаст уникальные арты." }] },
        { id: 2, title: "Написать код", description: "Подскажем инструмент и подход", tags: ["free", "foreign"], image: "assets/images/code.png", tools: [{ name: "Yandex Code Assistant", type: "russian", price: "free", desc: "Российский аналог." }, { name: "GigaCode", type: "russian", price: "paid", desc: "Платная версия." }, { name: "ChatGPT", type: "foreign", price: "free", desc: "Напишет функцию с нуля." }, { name: "GitHub Copilot", type: "foreign", price: "paid", desc: "Лучший автокомплит." }] },
        { id: 3, title: "Иллюстрации по описанию", description: "Подскажем лучшие нейросети для генерации иллюстраций", tags: ["paid", "russian"], image: "assets/images/palette.png", tools: [{ name: "Kandinsky", type: "russian", price: "free", desc: "Отличная модель." }, { name: "Яндекс ART", type: "russian", price: "paid", desc: "Коммерческая генерация." }, { name: "Bing Image Creator", type: "foreign", price: "free", desc: "Бесплатно через DALL-E." }, { name: "Midjourney", type: "foreign", price: "paid", desc: "Эталон качества." }] },
        { id: 4, title: "Редактирование документов", description: "Приведите договор или отчет в порядок", tags: ["paid", "russian"], image: "assets/images/document.png", tools: [{ name: "GigaChat", type: "russian", price: "free", desc: "Перепишет текст." }, { name: "Яндекс 360 с Алисой", type: "russian", price: "paid", desc: "Работа с документами." }, { name: "ChatGPT", type: "foreign", price: "free", desc: "Исправит ошибки." }, { name: "Grammarly Premium", type: "foreign", price: "paid", desc: "Проверка стилистики." }] },
        { id: 5, title: "Создать презентацию", description: "Опишите тему — нейросеть соберет структуру", tags: ["free", "russian"], image: "assets/images/whiteboard.png", tools: [{ name: "YandexGPT", type: "russian", price: "free", desc: "Составит план." }, { name: "Pruffme", type: "russian", price: "paid", desc: "Российский сервис." }, { name: "Gamma.app", type: "foreign", price: "free", desc: "Красивые слайды." }, { name: "Beautiful.ai", type: "foreign", price: "paid", desc: "Умные шаблоны." }] },
        { id: 6, title: "Расшифровка аудио и видео", description: "Превратите запись в удобный текстовый транскрипт", tags: ["paid", "foreign"], image: "assets/images/film-camera.png", tools: [{ name: "MTS Link AI", type: "russian", price: "free", desc: "Базовая расшифровка." }, { name: "СберБизнес Софт", type: "russian", price: "paid", desc: "Платная расшифровка." }, { name: "Whisper (OpenAI)", type: "foreign", price: "free", desc: "Лучшая модель." }, { name: "Notta", type: "foreign", price: "paid", desc: "Разделение по спикерам." }] },
        { id: 7, title: "Готовка по рецепту", description: "Подберём рецепт из того, что есть в холодильнике", tags: ["free", "russian"], image: "assets/images/pancakes.png", tools: [{ name: "Сайт «Повар.ру»", type: "russian", price: "free", desc: "База рецептов." }, { name: "Еда.ру (Premium)", type: "russian", price: "paid", desc: "Рецепты шеф-поваров." }, { name: "ChatGPT", type: "foreign", price: "free", desc: "Необычное блюдо." }, { name: "Mealime Pro", type: "foreign", price: "paid", desc: "Планирование меню." }] },
        { id: 8, title: "Написать текст для соцсетей", description: "Пост, описание товара или поздравление", tags: ["free", "russian"], image: "assets/images/Social Media.png", tools: [{ name: "GigaChat", type: "russian", price: "free", desc: "Пишет посты." }, { name: "ReText.AI", type: "russian", price: "paid", desc: "Рерайт текстов." }, { name: "ChatGPT", type: "foreign", price: "free", desc: "Текст для поста." }, { name: "Jasper AI", type: "foreign", price: "paid", desc: "Для маркетологов." }] },
        { id: 9, title: "Перевод и локализация", description: "Адаптируем текст под другой язык", tags: ["free", "foreign"], image: "assets/images/quillandinkpot.png", tools: [{ name: "Yandex Translate", type: "russian", price: "free", desc: "Быстрый перевод." }, { name: "PROMT", type: "russian", price: "paid", desc: "Профессиональный переводчик." }, { name: "DeepL", type: "foreign", price: "free", desc: "Лучший машинный перевод." }, { name: "DeepL Pro", type: "foreign", price: "paid", desc: "Перевод документов." }] }
    ];

    // =========================================
    // 2. ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ
    // =========================================
    const cardsContainer = document.getElementById('cards-container');
    const searchInput = document.getElementById('search-input');
    const checkboxes = document.querySelectorAll('.filter-checkbox input');
    const noResultsMsg = document.getElementById('no-results');
    const btnRefresh = document.querySelector('.js-btn-refresh');
    
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalToolsList = document.getElementById('modal-tools-list'); 

    const alertOverlay = document.getElementById('alert-overlay');
    const alertTitle = document.getElementById('alert-title');
    const alertMessage = document.getElementById('alert-message');
    const alertOkBtn = document.getElementById('alert-ok');
    const alertCancelBtn = document.getElementById('alert-cancel');
    const authInputs = document.getElementById('auth-inputs');
    const regName = document.getElementById('reg-name');
    let confirmCallback = null;

    const historyOverlay = document.getElementById('history-overlay');
    const historyClose = document.getElementById('history-close');
    const historyList = document.getElementById('history-list');
    
    const authContainer = document.getElementById('auth-container');
    
    // Элементы рейтинга
    const ratingStars = document.querySelectorAll('#modal-rating-stars .star');
    const ratingResultText = document.getElementById('rating-result-text');

    let allCardsData = [];
    let currentCardId = null;

    // =========================================
    // 3. ХРАНИЛИЩЕ И АВТОРИЗАЦИЯ
    // =========================================
    function checkAuth() {
        const user = localStorage.getItem('neuroguide_user');
        if (user) {
            authContainer.innerHTML = `
                <div class="user-profile">
                    <span>Привет, ${user}!</span>
                    <button class="btn-logout js-btn-logout">Выйти</button>
                </div>
            `;
            document.querySelector('.js-btn-logout').addEventListener('click', () => {
                localStorage.removeItem('neuroguide_user');
                checkAuth();
            });
        } else {
            authContainer.innerHTML = `<button class="btn-login js-btn-login" type="button">Войти</button>`;
            document.querySelector('.js-btn-login').addEventListener('click', () => {
                showAuthModal();
            });
        }
    }

    function showAuthModal() {
        alertTitle.innerText = 'Регистрация';
        alertMessage.innerText = 'Введите ваше имя, чтобы сохранять историю и оценки.';
        authInputs.style.display = 'block';
        alertCancelBtn.style.display = 'block';
        alertOkBtn.innerText = 'Войти';
        
        confirmCallback = () => {
            const name = regName.value.trim();
            if (name) {
                localStorage.setItem('neuroguide_user', name);
                regName.value = '';
                checkAuth();
            } else {
                alert('Пожалуйста, введите имя.');
            }
        };
        alertOverlay.classList.add('active');
    }

    // =========================================
    // 4. ИСТОРИЯ ПРОСМОТРОВ
    // =========================================
    function addToHistory(card) {
        let history = JSON.parse(localStorage.getItem('neuroguide_history')) || [];
        const activeFilters = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.value);
        const filterText = activeFilters.length > 0 ? activeFilters.join(', ') : 'Без фильтров';
        
        const historyItem = {
            id: card.id,
            title: card.title,
            filters: filterText,
            date: new Date().toLocaleString('ru-RU')
        };

        history = history.filter(item => !(item.id === historyItem.id && item.filters === historyItem.filters));
        history.unshift(historyItem);
        history = history.slice(0, 10);

        localStorage.setItem('neuroguide_history', JSON.stringify(history));
    }

    function showHistory() {
        const history = JSON.parse(localStorage.getItem('neuroguide_history')) || [];
        historyList.innerHTML = '';

        if (history.length === 0) {
            historyList.innerHTML = '<li style="text-align: center; color: var(--color-text-sub);">История пуста.</li>';
        } else {
            history.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <span class="history-title">${item.title}</span>
                    <span class="history-filters">Фильтры: ${item.filters}</span>
                    <span class="history-date">${item.date}</span>
                `;
                historyList.appendChild(li);
            });
        }
        historyOverlay.classList.add('active');
    }

    // =========================================
    // 5. КАСТОМНЫЕ ОКНА (ALERT)
    // =========================================
    function showAlert(title, message) {
        alertTitle.innerText = title; alertMessage.innerText = message;
        authInputs.style.display = 'none';
        alertCancelBtn.style.display = 'none'; alertOkBtn.innerText = 'ОК';
        confirmCallback = null; alertOverlay.classList.add('active');
    }

    if (alertOkBtn) alertOkBtn.addEventListener('click', () => {
        if (confirmCallback) {
            const shouldClose = confirmCallback();
            if (shouldClose !== false) alertOverlay.classList.remove('active');
        } else {
            alertOverlay.classList.remove('active');
        }
    });
    if (alertCancelBtn) alertCancelBtn.addEventListener('click', () => {
        alertOverlay.classList.remove('active'); 
        confirmCallback = null;
        authInputs.style.display = 'none';
    });
    if (alertOverlay) alertOverlay.addEventListener('click', (event) => {
        if (event.target === alertOverlay) { 
            alertOverlay.classList.remove('active'); 
            confirmCallback = null;
            authInputs.style.display = 'none';
        }
    });

    // =========================================
    // 6. КНОПКИ В ШАПКЕ
    // =========================================
    document.querySelector('.js-btn-history').addEventListener('click', (e) => {
        e.preventDefault();
        if (!localStorage.getItem('neuroguide_user')) {
            showAlert('Доступ ограничен', 'Пожалуйста, войдите в аккаунт, чтобы просматривать историю.');
        } else {
            showHistory();
        }
    });

    document.querySelector('.js-btn-new-chat').addEventListener('click', (e) => {
        e.preventDefault();
        showAlert('Функция недоступна', 'Извините, создание нового чата пока недоступно, так как нет подключенной нейросети для ведения диалога.');
    });

    if (historyClose) historyClose.addEventListener('click', () => historyOverlay.classList.remove('active'));
    if (historyOverlay) historyOverlay.addEventListener('click', (e) => {
        if (e.target === historyOverlay) historyOverlay.classList.remove('active');
    });

    // =========================================
    // 7. ОЦЕНКА (ЗВЕЗДОЧКИ)
    // =========================================
    function renderRating(cardId) {
        const ratings = JSON.parse(localStorage.getItem('neuroguide_ratings')) || {};
        const currentRating = ratings[cardId] || 0;
        
        ratingStars.forEach(star => {
            const value = parseInt(star.getAttribute('data-value'));
            if (value <= currentRating) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
        
        if (currentRating > 0) {
            ratingResultText.innerText = `Ваша оценка: ${currentRating}`;
        } else {
            ratingResultText.innerText = 'Вы еще не оценили этот сценарий';
        }
    }

    ratingStars.forEach(star => {
        star.addEventListener('click', () => {
            if (!localStorage.getItem('neuroguide_user')) {
                showAlert('Вход обязателен', 'Пожалуйста, войдите в аккаунт, чтобы оценивать сценарии.');
                return;
            }
            
            const value = parseInt(star.getAttribute('data-value'));
            const ratings = JSON.parse(localStorage.getItem('neuroguide_ratings')) || {};
            ratings[currentCardId] = value;
            localStorage.setItem('neuroguide_ratings', JSON.stringify(ratings));
            
            renderRating(currentCardId);
            
            // Обновляем текст оценки прямо на карточке в ленте
            const cardElements = document.querySelectorAll('.card');
            cardElements.forEach(cardEl => {
                // Ищем карточку, у которой совпадает ID (мы можем передать его через data-атрибут, если нужно, но проще обновить все)
                // В данном случае, так как ID не хранится в data-атрибуте карточки, 
                // мы просто перерисовываем ленту или ищем по заголовку.
                // Давайте просто перерисуем карточки, чтобы применились новые оценки:
                // (Более простой вариант — перезагрузить ленту)
            });
            
            // Перерисовываем текущую ленту (вызовем функцию поиска/фильтрации)
            // Но чтобы не сбрасывать фильтры, просто вызовем функцию отрисовки заново
            const currentText = searchInput.value.toLowerCase().trim();
            const activeFilters = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.value);
            if (currentText === '' && activeFilters.length === 0) {
                showRandomCards();
            } else {
                const filteredData = allCardsData.filter(item => {
                    const matchesSearch = item.title.toLowerCase().includes(currentText);
                    const matchesFilters = activeFilters.length === 0 || activeFilters.every(f => item.tags.includes(f));
                    return matchesSearch && matchesFilters;
                });
                renderCards(filteredData);
            }
        });
    });

    // =========================================
    // 8. ЗАГРУЗКА И ОТРИСОВКА КАРТОЧЕК
    // =========================================
    async function loadCards() {
        try {
            const response = await fetch('data/data.json');
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            allCardsData = await response.json();
            showRandomCards();
        } catch (error) {
            console.warn('Используются резервные данные из-за:', error);
            allCardsData = fallbackData;
            showRandomCards();
        }
    }

    function renderCards(cardsData) {
        if (!cardsContainer) return;
        cardsContainer.innerHTML = ''; 

        if (cardsData.length === 0) {
            noResultsMsg.style.display = 'block';
            return;
        } else {
            noResultsMsg.style.display = 'none';
        }

        // Получаем сохраненные оценки из LocalStorage
        const savedRatings = JSON.parse(localStorage.getItem('neuroguide_ratings')) || {};

        cardsData.forEach(item => {
            const card = document.createElement('article');
            card.className = 'card';
            
            // Берем оценку из LocalStorage, если она есть, иначе ставим 4.5
            const ratingToShow = savedRatings[item.id] ? savedRatings[item.id] : 4.5;

            card.innerHTML = `
                <div class="card-image-wrapper">
                    <img src="${item.image}" alt="${item.title}" class="card-img" onerror="this.style.opacity='0'">
                </div>
                <div class="card-content">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <div class="card-footer">
                        <span class="card-label">Оценка:</span>
                        <div class="card-rating">
                            <span class="rating-value">${ratingToShow}</span>
                            <img src="assets/images/icon-star.png" alt="Звезда" class="star-icon">
                        </div>
                    </div>
                </div>
            `;
            card.addEventListener('click', () => openCardModal(item));
            cardsContainer.appendChild(card);
        });
    }

    // =========================================
    // 9. МОДАЛЬНОЕ ОКНО КАРТОЧКИ
    // =========================================
    function openCardModal(item) {
        currentCardId = item.id;
        
        modalImg.src = item.image;
        modalTitle.innerText = item.title;
        modalDesc.innerText = item.description;
        modalToolsList.innerHTML = ''; 

        if (localStorage.getItem('neuroguide_user')) {
            addToHistory(item);
        }

        renderRating(item.id);

        const activeFilters = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.value);
        let suitableTools = item.tools || [];
        
        if (activeFilters.length > 0) {
            suitableTools = suitableTools.filter(tool => {
                return activeFilters.every(filter => tool.type === filter || tool.price === filter);
            });
        }

        if (suitableTools.length === 0) {
            modalToolsList.innerHTML = `<li><span class="tool-desc" style="color: #d9534f;">К сожалению, под выбранные фильтры нет подходящих инструментов.</span></li>`;
        } else {
            suitableTools.forEach(tool => {
                const li = document.createElement('li');
                li.innerHTML = `<span class="tool-name">${tool.name}</span><span class="tool-desc">${tool.desc}</span>`;
                modalToolsList.appendChild(li);
            });
        }

        modalOverlay.classList.add('active');
    }

    if (modalClose) modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
    if (modalOverlay) modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) modalOverlay.classList.remove('active');
    });

    // =========================================
    // 10. ПОИСК, ФИЛЬТРЫ, ОБНОВЛЕНИЕ
    // =========================================
    function showRandomCards() {
        const shuffled = [...allCardsData].sort(() => 0.5 - Math.random());
        const randomSix = shuffled.slice(0, 6);
        renderCards(randomSix);
    }

    if (btnRefresh) {
        btnRefresh.addEventListener('click', () => {
            searchInput.value = '';
            checkboxes.forEach(cb => cb.checked = false);
            showRandomCards();
        });
    }

    function filterCards() {
        const searchText = searchInput.value.toLowerCase().trim();
        const activeFilters = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.value);

        if (searchText === '' && activeFilters.length === 0) {
            showRandomCards();
            return;
        }

        const filteredData = allCardsData.filter(item => {
            const matchesSearch = item.title.toLowerCase().includes(searchText);
            const matchesFilters = activeFilters.length === 0 || activeFilters.every(f => item.tags.includes(f));
            return matchesSearch && matchesFilters;
        });

        renderCards(filteredData);
    }

    searchInput.addEventListener('input', filterCards);
    checkboxes.forEach(cb => cb.addEventListener('change', filterCards));

    const btnFilter = document.querySelector('.btn-filter');
    const filterDropdown = document.getElementById('filter-dropdown');
    if (btnFilter && filterDropdown) {
        btnFilter.addEventListener('click', (e) => {
            e.stopPropagation(); 
            filterDropdown.classList.toggle('active');
        });
        document.addEventListener('click', (e) => {
            if (!filterDropdown.contains(e.target) && !btnFilter.contains(e.target)) {
                filterDropdown.classList.remove('active');
            }
        });
    }

    // =========================================
    // СТАРТ
    // =========================================
    checkAuth();
    loadCards();
});