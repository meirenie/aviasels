// JavaScript для страницы контактов
document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const transportCards = document.querySelectorAll('.transport-card');
    const form = document.getElementById('feedback-form');
    const formResult = document.getElementById('form-result');
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Интерактивная карта транспорта
    transportCards.forEach(card => {
        card.addEventListener('click', function() {
            // Удаляем активный класс у всех карточек
            transportCards.forEach(c => c.classList.remove('active'));
            
            // Добавляем активный класс выбранной карточке
            this.classList.add('active');
            
            // Анимируем соответствующий маршрут на карте
            const transportType = this.getAttribute('data-transport');
            animateTransportRoute(transportType);
        });
    });
    
    // Анимация маршрута на карте
    function animateTransportRoute(transportType) {
        // Сначала сбрасываем все маршруты
        const routes = document.querySelectorAll('.route');
        routes.forEach(route => {
            route.style.animation = 'none';
            route.style.width = '0%';
        });
        
        // Определяем, какой маршрут анимировать
        let routeElement;
        if (transportType === 'train') {
            routeElement = document.querySelector('.route-train');
        } else if (transportType === 'bus') {
            routeElement = document.querySelector('.route-bus');
        } else if (transportType === 'car') {
            routeElement = document.querySelector('.route-car');
        } else {
            routeElement = document.querySelector('.route-train'); // по умолчанию
        }
        
        // Анимируем маршрут
        if (routeElement) {
            // Сбрасываем анимацию
            void routeElement.offsetWidth; // Принудительный reflow
            
            // Запускаем анимацию
            routeElement.style.animation = 'drawRoute 2s forwards';
        }
        
        // Добавляем CSS анимацию, если её еще нет
        if (!document.querySelector('#route-animation')) {
            const style = document.createElement('style');
            style.id = 'route-animation';
            style.textContent = `
                @keyframes drawRoute {
                    0% { width: 0%; opacity: 0.5; }
                    100% { width: var(--route-width); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Устанавливаем переменную CSS с шириной маршрута
        const routeWidth = getComputedStyle(routeElement).width;
        routeElement.style.setProperty('--route-width', routeWidth);
    }
    
    // Активируем первую карточку транспорта по умолчанию
    if (transportCards.length > 0) {
        transportCards[0].classList.add('active');
        animateTransportRoute('train');
    }
    
    // Обработка формы обратной связи
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Получаем данные формы
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            topic: document.getElementById('topic').value,
            message: document.getElementById('message').value
        };
        
        // Проверяем согласие на обработку данных
        if (!document.getElementById('consent').checked) {
            showFormResult('Для отправки формы необходимо согласие на обработку персональных данных.', 'error');
            return;
        }
        
        // Валидация email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showFormResult('Пожалуйста, введите корректный email адрес.', 'error');
            return;
        }
        
        // Имитируем отправку формы
        showFormResult('Отправка формы...', 'loading');
        
        // Имитация задержки отправки
        setTimeout(() => {
            // В реальном приложении здесь был бы AJAX-запрос к серверу
            console.log('Форма отправлена:', formData);
            
            // Показываем успешное сообщение
            showFormResult('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.', 'success');
            
            // Очищаем форму
            form.reset();
            
            // Через 5 секунд скрываем сообщение
            setTimeout(() => {
                formResult.classList.add('hidden');
            }, 5000);
        }, 1500);
    });
    
    // Функция отображения результата отправки формы
    function showFormResult(message, type) {
        formResult.innerHTML = '';
        formResult.className = 'form-result';
        
        let icon = '';
        let color = '';
        
        switch(type) {
            case 'success':
                icon = '<i class="fas fa-check-circle"></i>';
                color = '#00ff95';
                break;
            case 'error':
                icon = '<i class="fas fa-exclamation-circle"></i>';
                color = '#ff6464';
                break;
            case 'loading':
                icon = '<i class="fas fa-spinner fa-spin"></i>';
                color = '#00d9ff';
                break;
        }
        
        formResult.innerHTML = `
            <div style="color: ${color}; font-size: 3rem; margin-bottom: 15px;">
                ${icon}
            </div>
            <p style="font-size: 1.2rem;">${message}</p>
        `;
        
        formResult.classList.remove('hidden');
        
        // Прокручиваем к результату
        formResult.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
    }
    
    // Часто задаваемые вопросы (аккордеон)
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const toggle = item.querySelector('.faq-toggle');
        
        question.addEventListener('click', function() {
            // Закрываем все остальные элементы
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-toggle').textContent = '+';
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
    
    // Автоматическое заполнение телефона в формате
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function() {
        let value = this.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            if (value.length <= 1) {
                value = '+7 (' + value;
            } else if (value.length <= 4) {
                value = '+7 (' + value.substring(1, 4);
            } else if (value.length <= 7) {
                value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7);
            } else if (value.length <= 9) {
                value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7, 9);
            } else {
                value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7, 9) + '-' + value.substring(9, 11);
            }
        }
        
        this.value = value;
    });
    
    // Интерактивная карта при наведении на элементы
    const mapElements = document.querySelectorAll('.city-center, .subway-station, .train-station');
    mapElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const elementType = this.classList.contains('city-center') ? 'city' : 
                               this.classList.contains('subway-station') ? 'subway' : 'train';
            
            let tooltipText = '';
            switch(elementType) {
                case 'city':
                    tooltipText = 'Центр города';
                    break;
                case 'subway':
                    tooltipText = 'Станция метро "Речной вокзал"';
                    break;
                case 'train':
                    tooltipText = 'Белорусский вокзал';
                    break;
            }
            
            // Создаем подсказку
            const tooltip = document.createElement('div');
            tooltip.className = 'map-tooltip';
            tooltip.textContent = tooltipText;
            tooltip.style.position = 'absolute';
            tooltip.style.background = 'rgba(0, 0, 0, 0.8)';
            tooltip.style.color = 'white';
            tooltip.style.padding = '5px 10px';
            tooltip.style.borderRadius = '5px';
            tooltip.style.fontSize = '0.8rem';
            tooltip.style.zIndex = '100';
            
            const rect = this.getBoundingClientRect();
            const mapRect = document.querySelector('.map-image').getBoundingClientRect();
            
            tooltip.style.top = (rect.top - mapRect.top - 30) + 'px';
            tooltip.style.left = (rect.left - mapRect.left + rect.width/2) + 'px';
            tooltip.style.transform = 'translateX(-50%)';
            
            document.querySelector('.map-image').appendChild(tooltip);
        });
        
        element.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.map-tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
});