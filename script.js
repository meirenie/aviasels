// Общие функции для всех страниц

// Открытие/закрытие мобильного меню
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Закрытие меню при клике на ссылку
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (navToggle) {
                    navToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
        });
    });
    
    // Анимация облаков
    animateClouds();
});

// Анимация облаков
function animateClouds() {
    const clouds = document.querySelectorAll('.cloud');
    
    clouds.forEach((cloud, index) => {
        // Устанавливаем случайные начальные позиции
        const randomTop = Math.random() * 80 + 10; // от 10% до 90%
        const randomDelay = Math.random() * 20; // задержка от 0 до 20 секунд
        
        cloud.style.top = `${randomTop}%`;
        cloud.style.animationDelay = `${randomDelay}s`;
    });
}