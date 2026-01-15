// JavaScript для главной страницы
document.addEventListener('DOMContentLoaded', function() {
    // Интерактивная карта терминалов
    const terminals = document.querySelectorAll('.terminal');
    const terminalInfo = document.getElementById('terminal-info');
    
    const terminalData = {
        'A': {
            title: 'Терминал A: Международные рейсы',
            description: 'В этом терминале работают рейсы в Европу, Азию и Америку. На верхнем этаже находятся магазины Duty Free и рестораны. Также здесь вы найдете лаунж-зоны для пассажиров бизнес-класса.'
        },
        'B': {
            title: 'Терминал B: Внутренние рейсы',
            description: 'Терминал обслуживает все внутренние рейсы по стране. Быстрая регистрация и короткие расстояния до выхода на посадку делают этот терминал самым удобным для внутренних перелетов.'
        },
        'C': {
            title: 'Терминал C: Бизнес-авиация',
            description: 'Эксклюзивный терминал для частных и корпоративных перелетов. VIP-залы, персональный сервис и отдельная служба безопасности обеспечивают максимальный комфорт для пассажиров.'
        }
    };
    
    terminals.forEach(terminal => {
        terminal.addEventListener('click', function() {
            const terminalId = this.getAttribute('data-terminal');
            
            // Удаляем активный класс у всех терминалов
            terminals.forEach(t => t.classList.remove('active'));
            
            // Добавляем активный класс выбранному терминалу
            this.classList.add('active');
            
            // Обновляем информацию о терминале
            if (terminalData[terminalId]) {
                terminalInfo.innerHTML = `
                    <h3>${terminalData[terminalId].title}</h3>
                    <p>${terminalData[terminalId].description}</p>
                `;
            }
        });
    });
    
    // Анимация погоды
    const weatherIcon = document.getElementById('weather-icon');
    const weatherConditions = ['☀️', '⛅', '🌤️', '🌥️', '☁️', '🌦️', '🌧️', '⛈️'];
    let currentWeatherIndex = 0;
    
    function changeWeather() {
        currentWeatherIndex = (currentWeatherIndex + 1) % weatherConditions.length;
        weatherIcon.textContent = weatherConditions[currentWeatherIndex];
        
        // Меняем температуру случайным образом
        const tempElement = document.querySelector('.temp');
        const currentTemp = parseInt(tempElement.textContent);
        const newTemp = currentTemp + Math.floor(Math.random() * 5 - 2); // +/- 2 градуса
        tempElement.textContent = `${newTemp > 0 ? '+' : ''}${newTemp}°C`;
        
        // Меняем описание
        const conditionElement = document.querySelector('.condition');
        const conditions = ['Солнечно', 'Малооблачно', 'Переменная облачность', 'Облачно', 'Пасмурно', 'Небольшой дождь', 'Дождь', 'Гроза'];
        conditionElement.textContent = conditions[currentWeatherIndex];
    }
    
    // Меняем погоду каждые 10 секунд
    setInterval(changeWeather, 10000);
    
    // Анимация времени ожидания
    const waitTimes = document.querySelectorAll('.time');
    
    function updateWaitTimes() {
        waitTimes.forEach(timeElement => {
            const currentTime = timeElement.textContent;
            const timeRange = currentTime.split('-');
            
            if (timeRange.length === 2) {
                const min = parseInt(timeRange[0]);
                const max = parseInt(timeRange[1].split(' ')[0]);
                
                // Немного изменяем время
                const newMin = Math.max(1, min + Math.floor(Math.random() * 3 - 1));
                const newMax = Math.max(newMin + 1, max + Math.floor(Math.random() * 3 - 1));
                
                timeElement.textContent = `${newMin}-${newMax} мин`;
            }
        });
    }
    
    // Обновляем время ожидания каждые 15 секунд
    setInterval(updateWaitTimes, 15000);
    
    // Анимация ближайшего рейса
    const flightCode = document.querySelector('.flight-code');
    const destination = document.querySelector('.destination');
    const departureTime = document.querySelector('.departure-time');
    
    const flights = [
        { code: 'SD 4512', dest: 'Нью-Йорк (JFK)', time: '14:30', gate: 'A12' },
        { code: 'SD 3205', dest: 'Лондон (LHR)', time: '15:45', gate: 'A08' },
        { code: 'SD 1876', dest: 'Токио (NRT)', time: '16:20', gate: 'A15' },
        { code: 'SD 5432', dest: 'Дубай (DXB)', time: '17:10', gate: 'A05' },
        { code: 'SD 2987', dest: 'Сингапур (SIN)', time: '18:30', gate: 'A22' }
    ];
    
    let currentFlightIndex = 0;
    
    function changeFlight() {
        currentFlightIndex = (currentFlightIndex + 1) % flights.length;
        const flight = flights[currentFlightIndex];
        
        // Анимация изменения
        flightCode.style.opacity = '0';
        destination.style.opacity = '0';
        departureTime.style.opacity = '0';
        
        setTimeout(() => {
            flightCode.textContent = flight.code;
            destination.textContent = flight.dest;
            
            // Вычисляем время до вылета
            const now = new Date();
            const [hours, minutes] = flight.time.split(':');
            const flightTime = new Date();
            flightTime.setHours(parseInt(hours), parseInt(minutes), 0);
            
            if (flightTime < now) {
                flightTime.setDate(flightTime.getDate() + 1);
            }
            
            const diffMs = flightTime - now;
            const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
            const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
            
            departureTime.textContent = `${flight.time} • Через ${diffHours} ч ${diffMinutes} мин`;
            
            flightCode.style.opacity = '1';
            destination.style.opacity = '1';
            departureTime.style.opacity = '1';
        }, 500);
    }
    
    // Меняем рейс каждые 8 секунд
    setInterval(changeFlight, 8000);
});