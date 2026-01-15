// JavaScript для страницы услуг
document.addEventListener('DOMContentLoaded', function() {
    // Данные об услугах
    const services = {
        robot: {
            title: 'Робот-помощник',
            description: 'Наши роботы-помощники доступны круглосуточно во всех терминалах аэропорта. Они помогут вам найти нужный выход, ресторан, магазин или сервис.',
            details: [
                'Проводник к нужному выходу или сервису',
                'Ответы на частые вопросы об аэропорте',
                'Помощь с навигацией по терминалам',
                'Многоязычная поддержка (русский, английский, китайский)',
                'Возможность печати посадочных талонов'
            ],
            price: 'Бесплатно',
            location: 'Все терминалы, круглосуточно'
        },
        vr: {
            title: 'VR-зона ожидания',
            description: 'Погрузитесь в виртуальную реальность во время ожидания рейса. Выберите из десятков игр, образовательных программ или виртуальных путешествий.',
            details: [
                'Более 50 VR-игр и приложений',
                'Виртуальные путешествия по миру',
                'Образовательные программы и симуляторы',
                'Комфортные кресла с системой вентиляции',
                'Сеансы от 15 минут до 2 часов'
            ],
            price: 'от 500 ₽/час',
            location: 'Терминал A, 2 этаж, зона ожидания'
        },
        sleep: {
            title: 'Капсулы для сна',
            description: 'Уединенные капсулы для полноценного отдыха между перелетами. Контроль шума, освещения и климата для максимального комфорта.',
            details: [
                'Полная звукоизоляция',
                'Регулируемое освещение и климат-контроль',
                'USB-разъемы для зарядки устройств',
                'Будильник с мягким пробуждением',
                'Дезинфекция после каждого использования'
            ],
            price: 'от 1200 ₽/час',
            location: 'Терминал B, 1 этаж, зона транзита'
        },
        luggage: {
            title: 'Умный багаж',
            description: 'Специальные метки для вашего багажа, которые позволяют отслеживать его местоположение в реальном времени через мобильное приложение.',
            details: [
                'Отслеживание в реальном времени',
                'Уведомления о местонахождении багажа',
                'Защита от потери',
                'Совместимость со смартфонами',
                'Работает до 30 дней без подзарядки'
            ],
            price: '300 ₽ за метку',
            location: 'Стойки регистрации всех терминалов'
        }
    };
    
    // Элементы DOM
    const serviceButtons = document.querySelectorAll('.btn-service');
    const accordionItems = document.querySelectorAll('.accordion-item');
    const quickButtons = document.querySelectorAll('.quick-btn');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-message');
    const chatMessages = document.getElementById('chat-messages');
    const modal = document.getElementById('service-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDetails = document.getElementById('modal-details');
    const bookServiceButton = document.getElementById('book-service');
    const closeModalButtons = document.querySelectorAll('.modal-close, #close-modal');
    const searchInput = document.getElementById('search-services');
    const searchButton = document.querySelector('.services-search button');
    
    // Обработчики для кнопок услуг
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceId = this.getAttribute('data-service');
            const service = services[serviceId];
            
            if (service) {
                openServiceModal(service);
            }
        });
    });
    
    // Открытие модального окна с информацией об услуге
    function openServiceModal(service) {
        modalTitle.textContent = service.title;
        
        let detailsHTML = `
            <div class="service-modal-content">
                <p class="modal-description">${service.description}</p>
                
                <h4>Подробности:</h4>
                <ul class="modal-details-list">
        `;
        
        service.details.forEach(detail => {
            detailsHTML += `<li><i class="fas fa-check-circle"></i> ${detail}</li>`;
        });
        
        detailsHTML += `
                </ul>
                
                <div class="modal-info">
                    <p><strong><i class="fas fa-tag"></i> Стоимость:</strong> ${service.price}</p>
                    <p><strong><i class="fas fa-map-marker-alt"></i> Местоположение:</strong> ${service.location}</p>
                </div>
            </div>
        `;
        
        modalDetails.innerHTML = detailsHTML;
        modal.classList.add('active');
    }
    
    // Закрытие модального окна
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            modal.classList.remove('active');
        });
    });
    
    // Бронирование услуги
    bookServiceButton.addEventListener('click', function() {
        const serviceName = modalTitle.textContent;
        alert(`Вы забронировали услугу "${serviceName}". Наш сотрудник свяжется с вами в ближайшее время.`);
        modal.classList.remove('active');
    });
    
    // Закрытие модального окна при клике вне его
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    // Аккордеон для дополнительных услуг
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const toggle = item.querySelector('.accordion-toggle');
        
        header.addEventListener('click', function() {
            // Закрываем все остальные элементы
            accordionItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Открываем/закрываем текущий элемент
            item.classList.toggle('active');
            
            // Меняем значок
            if (item.classList.contains('active')) {
                toggle.textContent = '-';
            } else {
                toggle.textContent = '+';
            }
        });
    });
    
    // Чат с виртуальным помощником
    const botResponses = {
        'регистрация': 'Регистрация на рейсы проходит на 1 этаже всех терминалов. Электронная регистрация доступна онлайн или через терминалы самообслуживания.',
        'найти выход': 'Чтобы найти нужный выход, воспользуйтесь интерактивными указателями или скачайте мобильное приложение SkyDream для навигации по аэропорту.',
        'рестораны': 'В аэропорту есть более 20 ресторанов и кафе. На 2 этаже терминала A находится фуд-корт с кухнями разных стран мира.',
        'магазины': 'Магазины Duty Free расположены на 2 этаже терминала A. Также есть сувенирные магазины во всех терминалах.',
        'default': 'Извините, я не понял ваш вопрос. Вы можете спросить о регистрации, ресторанах, магазинах или навигации по аэропорту.'
    };
    
    // Добавление сообщения в чат
    function addMessage(text, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(isUser ? 'user' : 'bot');
        
        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        contentDiv.textContent = text;
        
        messageDiv.appendChild(contentDiv);
        chatMessages.appendChild(messageDiv);
        
        // Прокрутка к последнему сообщению
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Обработка вопроса пользователя
    function processQuestion(question) {
        // Приводим вопрос к нижнему регистру для поиска ключевых слов
        const lowerQuestion = question.toLowerCase();
        let response = botResponses.default;
        
        // Ищем ключевые слова в вопросе
        for (const keyword in botResponses) {
            if (lowerQuestion.includes(keyword)) {
                response = botResponses[keyword];
                break;
            }
        }
        
        // Имитируем задержку ответа
        setTimeout(() => {
            addMessage(response);
        }, 800);
    }
    
    // Быстрые вопросы
    quickButtons.forEach(button => {
        button.addEventListener('click', function() {
            const question = this.getAttribute('data-question');
            addMessage(question, true);
            processQuestion(question);
        });
    });
    
    // Отправка сообщения через поле ввода
    sendButton.addEventListener('click', function() {
        const question = userInput.value.trim();
        
        if (question) {
            addMessage(question, true);
            processQuestion(question);
            userInput.value = '';
        }
    });
    
    // Отправка сообщения по нажатию Enter
    userInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            sendButton.click();
        }
    });
    
    // Поиск услуг
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            performSearch();
        }
    });
    
    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        
        if (!query) {
            alert('Введите текст для поиска услуг.');
            return;
        }
        
        // Ищем услуги по названию или описанию
        const foundServices = [];
        
        for (const id in services) {
            const service = services[id];
            if (service.title.toLowerCase().includes(query) || 
                service.description.toLowerCase().includes(query)) {
                foundServices.push(service.title);
            }
        }
        
        // Проверяем также аккордеон
        const accordionHeaders = document.querySelectorAll('.accordion-header h3');
        accordionHeaders.forEach(header => {
            if (header.textContent.toLowerCase().includes(query)) {
                foundServices.push(header.textContent);
                
                // Открываем соответствующий аккордеон
                const accordionItem = header.closest('.accordion-item');
                accordionItem.classList.add('active');
                accordionItem.querySelector('.accordion-toggle').textContent = '-';
            }
        });
        
        // Показываем результаты
        if (foundServices.length > 0) {
            const servicesList = foundServices.join(', ');
            addMessage(`По запросу "${query}" найдены услуги: ${servicesList}.`, false);
        } else {
            addMessage(`По запросу "${query}" услуги не найдены. Попробуйте изменить запрос.`, false);
        }
        
        // Прокручиваем к чату
        document.querySelector('.interactive-assistant').scrollIntoView({
            behavior: 'smooth'
        });
    }
    
    // Автоматические сообщения от бота
    setTimeout(() => {
        addMessage('Не забывайте, что вы можете воспользоваться нашими роботами-помощниками для навигации по аэропорту!');
    }, 10000);
    
    setTimeout(() => {
        addMessage('Специальное предложение: при бронировании VR-зоны на 2 часа получите скидку 20%!');
    }, 20000);
});