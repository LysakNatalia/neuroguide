document.addEventListener('DOMContentLoaded', () => {
    console.log('Скрипты НейроГид успешно загружены!');

    // =========================================
    // 1. РЕЗЕРВНЫЕ ДАННЫЕ (Если JSON заблокирован)
    // =========================================
    const fallbackData = [
        { id: 1, title: "Подобрать подарок", description: "Опишите получателя — получите идеи и сценарий подбора", tags: ["paid", "russian"], image: "assets/images/gift.jpg", tools: [{ name: "GigaChat", type: "russian", price: "free", desc: "Хорошо справляется с креативными идеями" }, { name: "YandexGPT", type: "russian", price: "paid", desc: "Быстрый поиск идей" }] },
        { id: 2, title: "Написать код", description: "Подскажем инструмент и подход", tags: ["free", "foreign"], image: "assets/images/code.png", tools: [{ name: "GitHub Copilot", type: "foreign", price: "paid", desc: "Лучший автокомплит" }, { name: "ChatGPT", type: "foreign", price: "free", desc: "Поможет найти баг" }] },
        { id: 3, title: "Иллюстрации по описанию", description: "Подскажем лучшие нейросети для генерации иллюстраций", tags: ["paid", "russian"], image: "assets/images/palette.png", tools: [{ name: "Kandinsky", type: "russian", price: "free", desc: "Отличная модель" }, { name: "Midjourney", type: "foreign", price: "paid", desc: "Эталон качества" }] },
        { id: 4, title: "Редактирование документов", description: "Приведите договор или отчет в порядок", tags: ["paid", "russian"], image: "assets/images/document.png", tools: [{ name: "GigaChat", type: "russian", price: "free", desc: "Перепишет текст" }] },
        { id: 5, title: "Создать презентацию", description: "Опишите тему — нейросеть соберет структуру", tags: ["free", "russian"], image: "assets/images/whiteboard.png", tools: [{ name: "Gamma.app", type: "foreign", price: "free", desc: "Красивые слайды" }, { name: "YandexGPT", type: "russian", price: "free", desc: "Составит план" }] },
        { id: 6, title: "Расшифровка аудио и видео", description: "Превратите запись в удобный текстовый транскрипт", tags: ["paid", "foreign"], image: "assets/images/film-camera.png", tools: [{ name: "Whisper", type: "foreign", price: "free", desc: "Лучшая модель" }] },
        { id: 7, title: "Готовка по рецепту", description: "Подберём рецепт из того, что есть в холодильнике", tags: ["free", "russian"], image: "assets/images/pancakes.png", tools: [{ name: "Шедеврум", type: "russian", price: "free", desc: "Сгенерирует фото" }, { name: "GigaChat", type: "russian", price: "free", desc: "Составит рецепт" }] },
        { id: 8, title: "Написать текст для соцсетей", description: "Пост, описание товара или поздравление", tags: ["free", "russian"], image: "assets/images/Social Media.png", tools: [{ name: "GigaChat", type: "russian", price: "free", desc: "Пишет посты" }] },
        { id: 9, title: "Перевод и локализация", description: "Адаптируем текст под другой язык", tags: ["free", "foreign"], image: "assets/images/quillandinkpot.png", tools: [{ name: "DeepL", type: "foreign", price: "free", desc: "Лучший переводчик" }] }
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
    let confirmCallback = null;

    let allCardsData = [];

    // =========================================
    // 3. КАСТОМНЫЕ ОКНА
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

    document.querySelector('.js-btn-login')?.addEventListener('click', (e) => {
        e.preventDefault(); showAlert('Вход недоступен', 'Извините, сейчас эта функция не работает.');
    });
    document.querySelector('.js-btn-history')?.addEventListener('click', (e) => {
        e.preventDefault(); showAlert('История недоступна', 'История пока недоступна.');
    });
    document.querySelector('.js-btn-new-chat')?.addEventListener('click', (e) => {
        e.preventDefault(); 
        showConfirm('Новый чат', 'Текущий чат будет стерт. Продолжить?', () => console.log('Чат создан'));
    });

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
    // 4. ЗАГРУЗКА ДАННЫХ С ЗАЩИТОЙ
    // =========================================
    async function loadCards() {
        try {
            const response = await fetch('data/data.json');
            if (!response.ok) throw new Error(`Ошибка HTTP: ${response.status}`);
            
            allCardsData = await response.json();
            console.log('Данные загружены из JSON');
            showRandomCards();

        } catch (error) {
            console.warn('Fetch заблокирован (file://). Используем резервные данные.', error);
            allCardsData = fallbackData; // Если JSON не загрузился, берем данные из кода
            showRandomCards();
        }
    }

    // =========================================
    // 5. ОТРИСОВКА КАРТОЧЕК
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
                    <img src="${item.image}" alt="${item.title}" class="card-img" onerror="this.style.opacity='0'">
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

            card.addEventListener('click', () => openCardModal(item));
            cardsContainer.appendChild(card);
        });
    }

    // =========================================
    // 6. ОТКРЫТИЕ МОДАЛЬНОГО ОКНА
    // =========================================
    function openCardModal(item) {
        modalImg.src = item.image;
        modalTitle.innerText = item.title;
        modalDesc.innerText = item.description;
        modalToolsList.innerHTML = ''; 

        const activeFilters = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.value);
        let suitableTools = item.tools || [];
        
        if (activeFilters.length > 0) {
            suitableTools = suitableTools.filter(tool => {
                return activeFilters.every(filter => {
                    return tool.type === filter || tool.price === filter;
                });
            });
        }

        if (suitableTools.length === 0) {
            modalToolsList.innerHTML = `<li><span class="tool-desc" style="color: #d9534f;">К сожалению, под выбранные фильтры нет подходящих инструментов.</span></li>`;
        } else {
            suitableTools.forEach(tool => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <span class="tool-name">${tool.name}</span>
                    <span class="tool-desc">${tool.desc}</span>
                `;
                modalToolsList.appendChild(li);
            });
        }

        modalOverlay.classList.add('active');
    }

    if (modalClose) modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
    if (modalOverlay) modalOverlay.addEventListener('click', (event) => {
        if (event.target === modalOverlay) modalOverlay.classList.remove('active');
    });

    // =========================================
    // 7. СЛУЧАЙНАЯ ПОДБОРКА И ПОИСК
    // =========================================
    function showRandomCards() {
        const shuffled = [...allCardsData];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        const randomSix = shuffled.slice(0, 6);
        renderCards(randomSix);
    }

    if (btnRefresh) {
        btnRefresh.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            checkboxes.forEach(cb => cb.checked = false);
            showRandomCards();
        });
    }

    function filterCards() {
        if (!searchInput) return;
        const searchText = searchInput.value.toLowerCase().trim();
        const activeFilters = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.value);

        if (searchText === '' && activeFilters.length === 0) {
            showRandomCards();
            return;
        }

        const filteredData = allCardsData.filter(item => {
            const title = item.title.toLowerCase();
            const categories = item.tags;
            const matchesSearch = title.includes(searchText);
            const matchesFilters = activeFilters.length === 0 || activeFilters.every(f => categories.includes(f));
            return matchesSearch && matchesFilters;
        });

        renderCards(filteredData);
    }

    if (searchInput) searchInput.addEventListener('input', filterCards);
    checkboxes.forEach(cb => cb.addEventListener('change', filterCards));

    // СТАРТ
    loadCards();
});