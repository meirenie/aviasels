// JavaScript для страницы рейсов
document.addEventListener('DOMContentLoaded', function() {
    // Данные рейсов
    const flights = [
        { id: 1, code: 'SD 4512', type: 'departure', destination: 'Нью-Йорк (JFK)', time: '14:30', status: 'ontime', gate: 'A12', terminal: 'A' },
        { id: 2, code: 'SD 3205', type: 'departure', destination: 'Лондон (LHR)', time: '15:45', status: 'boarding', gate: 'A08', terminal: 'A' },
        { id: 3, code: 'SD 1876', type: 'departure', destination: 'Токио (NRT)', time: '16:20', status: 'delayed', gate: 'A15', terminal: 'A' },
        { id: 4, code: 'SD 5432', type: 'departure', destination: 'Дубай (DXB)', time: '17:10', status: 'ontime', gate: 'A05', terminal: 'A' },
        { id: 5, code: 'SD 2987', type: 'arrival', destination: 'Сингапур (SIN)', time: '12:15', status: 'ontime', gate: 'B07', terminal: 'B' },
        { id: 6, code: 'SD 6341', type: 'arrival', destination: 'Париж (CDG)', time: '13:40', status: 'ontime', gate: 'B12', terminal: 'B' },
        { id: 7, code: 'SD 7890', type: 'departure', destination: 'Пекин (PEK)', time: '18:30', status: 'boarding', gate: 'A22', terminal: 'A' },
        { id: 8, code: 'SD 1123', type: 'arrival', destination: 'Стамбул (IST)', time: '11:20', status: 'delayed', gate: 'B03', terminal: 'B' },
        { id: 9, code: 'SD 4455', type: 'departure', destination: 'Мадрид (MAD)', time: '19:15', status: 'ontime', gate: 'A18', terminal: 'A' },
        { id: 10, code: 'SD 6677', type: 'arrival', destination: 'Рим (FCO)', time: '10:50', status: 'ontime', gate: 'B09', terminal: 'B' }
    ];
    
    // Элементы DOM
    const flightsBody = document.getElementById('flights-body');
    const flightTypeFilter = document.getElementById('flight-type');
    const flightStatusFilter = document.getElementById('flight-status');
    const searchButton = document.getElementById('search-flights');
    const randomButton = document.getElementById('random-flight');
    const refreshButton = document.getElementById('refresh-flights');
    const updateTime = document.getElementById('update-time');
    
    // Загружаем рейсы при загрузке страницы
    loadFlights(flights);
    
    // Обновляем время
    function updateTimeDisplay() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('ru-RU', { hour12: false });
        updateTime.textContent = timeString;
    }
    
    // Загружаем рейсы в таблицу
    function loadFlights(flightsArray) {
        flightsBody.innerHTML = '';
        
        if (flightsArray.length === 0) {
            flightsBody.innerHTML = `
                <tr>
                    <td colspan="7" style="text-align: center; padding: 30px;">
                        Рейсы не найдены. Попробуйте изменить параметры фильтра.
                    </td>
                </tr>
            `;
            return;
        }
        
        flightsArray.forEach(flight => {
            const statusText = {
                'ontime': 'По расписанию',
                'delayed': 'Задержан',
                'boarding': 'Посадка'
            };
            
            const statusClass = {
                'ontime': 'status-ontime',
                'delayed': 'status-delayed',
                'boarding': 'status-boarding'
            };
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="flight-code">${flight.code}</td>
                <td>${flight.destination}</td>
                <td>${flight.time}</td>
                <td><span class="flight-status ${statusClass[flight.status]}">${statusText[flight.status]}</span></td>
                <td class="flight-gate">${flight.gate}</td>
                <td>${flight.terminal}</td>
                <td class="flight-actions">
                    <button onclick="trackFlight('${flight.code}', '${flight.destination}')">
                        <i class="fas fa-map-marked-alt"></i> Трекинг
                    </button>
                </td>
            `;
            
            flightsBody.appendChild(row);
        });
    }
    
    // Фильтрация рейсов
    function filterFlights() {
        const typeValue = flightTypeFilter.value;
        const statusValue = flightStatusFilter.value;
        
        let filteredFlights = flights;
        
        if (typeValue !== 'all') {
            filteredFlights = filteredFlights.filter(flight => flight.type === typeValue);
        }
        
        if (statusValue !== 'all') {
            filteredFlights = filteredFlights.filter(flight => flight.status === statusValue);
        }
        
        loadFlights(filteredFlights);
    }
    
    // Случайный рейс
    function getRandomFlight() {
        const randomIndex = Math.floor(Math.random() * flights.length);
        const randomFlight = flights[randomIndex];
        
        // Показываем информацию о случайном рейсе
        alert(`Случайный рейс: ${randomFlight.code}\nНаправление: ${randomFlight.destination}\nВремя: ${randomFlight.time}\nСтатус: ${randomFlight.status === 'ontime' ? 'По расписанию' : randomFlight.status === 'delayed' ? 'Задержан' : 'Посадка'}\nГейт: ${randomFlight.gate}`);
        
        // Переходим к трекингу этого рейса
        trackFlight(randomFlight.code, randomFlight.destination);
    }
    
    // Трекинг рейса
    window.trackFlight = function(code, destination) {
        const trackedFlight = document.getElementById('tracked-flight');
        const currentLocation = document.getElementById('current-location');
        const nextPoint = document.getElementById('next-point');
        
        trackedFlight.textContent = code;
        
        // Определяем следующую точку на основе направления
        if (destination.includes('Нью-Йорк')) {
            currentLocation.textContent = 'Над Атлантическим океаном';
            nextPoint.textContent = 'Нью-Йорк (JFK)';
        } else if (destination.includes('Лондон')) {
            currentLocation.textContent = 'Над Северным морем';
            nextPoint.textContent = 'Лондон (LHR)';
        } else if (destination.includes('Токио')) {
            currentLocation.textContent = 'Над Сибирью';
            nextPoint.textContent = 'Токио (NRT)';
        } else if (destination.includes('Дубай')) {
            currentLocation.textContent = 'Над Каспийским морем';
            nextPoint.textContent = 'Дубай (DXB)';
        } else {
            currentLocation.textContent = 'В воздухе';
            nextPoint.textContent = destination;
        }
        
        // Обновляем код рейса в симуляторе
        document.querySelector('.sim-flight-code').textContent = code;
        document.querySelector('.sim-destination').textContent = `SkyDream Airport → ${destination}`;
        
        // Анимируем перемещение самолета на карте
        animatePlaneMovement();
    };
    
    // Анимация движения самолета на карте
    function animatePlaneMovement() {
        const planeMarker = document.getElementById('plane-marker');
        const cities = document.querySelectorAll('.city');
        
        // Выбираем случайный город для "полета"
        const randomCity = cities[Math.floor(Math.random() * cities.length)];
        const cityRect = randomCity.getBoundingClientRect();
        const mapRect = document.querySelector('.world-map').getBoundingClientRect();
        
        const targetX = cityRect.left - mapRect.left + cityRect.width / 2 - 15;
        const targetY = cityRect.top - mapRect.top + cityRect.height / 2 - 15;
        
        // Анимируем перемещение
        planeMarker.style.transition = 'all 3s ease-in-out';
        planeMarker.style.left = `${targetX}px`;
        planeMarker.style.top = `${targetY}px`;
        
        // Обновляем информацию о местоположении через 1.5 секунды
        setTimeout(() => {
            document.getElementById('current-location').textContent = `Над ${randomCity.getAttribute('data-city')}`;
        }, 1500);
    }
    
    // Симулятор полета
    const takeoffBtn = document.getElementById('takeoff');
    const landBtn = document.getElementById('land');
    const turbulenceBtn = document.getElementById('turbulence');
    const resetBtn = document.getElementById('reset-sim');
    
    let isFlying = false;
    let altitude = 0;
    let speed = 0;
    let distance = 0;
    let simulationInterval;
    
    takeoffBtn.addEventListener('click', function() {
        if (isFlying) return;
        
        isFlying = true;
        altitude = 0;
        speed = 0;
        distance = 0;
        
        // Обновляем отображение
        updateFlightData();
        
        // Запускаем симуляцию
        simulationInterval = setInterval(function() {
            if (altitude < 10000) {
                altitude += 200;
            }
            
            if (speed < 850) {
                speed += 20;
            }
            
            distance += 15;
            
            updateFlightData();
        }, 200);
        
        // Анимируем взлет на карте
        const planeMarker = document.getElementById('plane-marker');
        planeMarker.style.transition = 'all 5s ease-in-out';
        planeMarker.style.left = 'calc(100% - 40px)';
        planeMarker.style.top = '20px';
    });
    
    landBtn.addEventListener('click', function() {
        if (!isFlying) return;
        
        clearInterval(simulationInterval);
        
        // Анимация посадки
        let landingAltitude = altitude;
        let landingSpeed = speed;
        let landingDistance = distance;
        
        const landingInterval = setInterval(function() {
            if (landingAltitude > 0) {
                landingAltitude -= 400;
            }
            
            if (landingSpeed > 0) {
                landingSpeed -= 30;
            }
            
            landingDistance += 5;
            
            // Обновляем отображение
            document.getElementById('altitude').textContent = `${landingAltitude.toLocaleString()} м`;
            document.getElementById('speed').textContent = `${landingSpeed} км/ч`;
            document.getElementById('distance').textContent = `${landingDistance.toLocaleString()} км`;
            
            if (landingAltitude <= 0 && landingSpeed <= 0) {
                clearInterval(landingInterval);
                isFlying = false;
                
                // Анимируем посадку на карте
                const planeMarker = document.getElementById('plane-marker');
                planeMarker.style.transition = 'all 3s ease-in-out';
                planeMarker.style.left = '45%';
                planeMarker.style.top = '30%';
                
                // Обновляем информацию
                document.getElementById('current-location').textContent = 'Приземлился в SkyDream';
                document.getElementById('next-point').textContent = 'Терминал A';
            }
        }, 200);
    });
    
    turbulenceBtn.addEventListener('click', function() {
        if (!isFlying) return;
        
        // Эффект турбулентности
        const originalAltitude = altitude;
        const originalSpeed = speed;
        
        // Случайные колебания
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const altitudeChange = Math.floor(Math.random() * 400 - 200);
                const speedChange = Math.floor(Math.random() * 60 - 30);
                
                document.getElementById('altitude').textContent = `${(altitude + altitudeChange).toLocaleString()} м`;
                document.getElementById('speed').textContent = `${speed + speedChange} км/ч`;
                
                // Анимация тряски самолета
                const planeMarker = document.getElementById('plane-marker');
                planeMarker.style.transform = `translate(${Math.random() * 10 - 5}px, ${Math.random() * 10 - 5}px)`;
            }, i * 200);
        }
        
        // Возвращаем значения
        setTimeout(() => {
            updateFlightData();
            const planeMarker = document.getElementById('plane-marker');
            planeMarker.style.transform = 'translate(0, 0)';
        }, 2000);
    });
    
    resetBtn.addEventListener('click', function() {
        clearInterval(simulationInterval);
        isFlying = false;
        altitude = 0;
        speed = 0;
        distance = 0;
        
        updateFlightData();
        
        // Возвращаем самолет на исходную позицию
        const planeMarker = document.getElementById('plane-marker');
        planeMarker.style.transition = 'all 1s ease-in-out';
        planeMarker.style.left = '45%';
        planeMarker.style.top = '30%';
        planeMarker.style.transform = 'translate(0, 0)';
        
        // Обновляем информацию
        document.getElementById('current-location').textContent = 'В аэропорту SkyDream';
        document.getElementById('next-point').textContent = 'Готов к вылету';
    });
    
    function updateFlightData() {
        document.getElementById('altitude').textContent = `${altitude.toLocaleString()} м`;
        document.getElementById('speed').textContent = `${speed} км/ч`;
        document.getElementById('distance').textContent = `${distance.toLocaleString()} км`;
    }
    
    // Обновляем время каждую секунду
    setInterval(updateTimeDisplay, 1000);
    updateTimeDisplay();
    
    // Обработчики событий
    searchButton.addEventListener('click', filterFlights);
    randomButton.addEventListener('click', getRandomFlight);
    refreshButton.addEventListener('click', function() {
        // Добавляем вращение иконки
        this.style.transform = 'rotate(180deg)';
        setTimeout(() => {
            this.style.transform = 'rotate(0deg)';
        }, 300);
        
        // Обновляем рейсы
        filterFlights();
        
        // Обновляем время
        updateTimeDisplay();
    });
    
    // Инициализация трекинга
    trackFlight('SD 2023', 'Виртуальный полёт');
});