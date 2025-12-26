// Базовые функции для главной страницы

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация счетчика посетителей
    initVisitorCounter();
    
    // Управление мобильным меню
    initMobileMenu();
    
    // Анимация изображений новостей
    initNewsImages();
    
    // Симуляция данных пользователя (для демонстрации)
    simulateUserData();
});

// Счетчик посетителей
function initVisitorCounter() {
    const counterElement = document.getElementById('visitor-counter');
    let count = 1257; // Начальное значение
    
    // Функция обновления счетчика
    function updateCounter() {
        // Генерируем случайное увеличение на 1-5 посетителей
        const increment = Math.floor(Math.random() * 5) + 1;
        count += increment;
        
        // Анимация изменения значения
        animateCounter(counterElement, count - increment, count, 500);
    }
    
    // Обновляем счетчик каждые 5 секунд
    setInterval(updateCounter, 5000);
    
    // Первоначальное обновление через 1 секунду
    setTimeout(updateCounter, 1000);
}

// Анимация счетчика
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value.toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Управление мобильным меню
function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
            
            // Анимация иконки
            const icon = menuToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Скрываем меню при клике на ссылку
        const menuLinks = mobileMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.style.display = 'none';
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
}

// Анимация изображений новостей
function initNewsImages() {
    const newsImages = document.querySelectorAll('.news-image');
    
    newsImages.forEach(img => {
        const container = img.parentElement;
        const overlay = container.querySelector('.news-overlay');
        
        // Добавляем увеличенное изображение при наведении
        container.addEventListener('mouseenter', function() {
            if (window.innerWidth >= 1200) { // Только на компьютерах
                const src = img.src;
                const zoomedImg = new Image();
                zoomedImg.src = src;
                zoomedImg.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transform: scale(1.2);
                    transition: transform 0.5s ease;
                    z-index: 1;
                `;
                container.appendChild(zoomedImg);
                
                // Показываем оверлей
                if (overlay) {
                    overlay.style.zIndex = '2';
                }
            }
        });
        
        // Убираем увеличенное изображение
        container.addEventListener('mouseleave', function() {
            if (window.innerWidth >= 1200) {
                const zoomedImg = container.querySelector('img:not(.news-image)');
                if (zoomedImg) {
                    zoomedImg.remove();
                }
                
                // Скрываем оверлей
                if (overlay) {
                    overlay.style.zIndex = '';
                }
            }
        });
    });
}

// Симуляция данных пользователя для демонстрации
function simulateUserData() {
    // Проверяем, авторизован ли пользователь (для демонстрации)
    // В реальном приложении здесь будет проверка через localStorage или запрос к серверу
    
    const isLoggedIn = localStorage.getItem('vetClinicLoggedIn') === 'true';
    const userRole = localStorage.getItem('vetClinicUserRole') || 'guest';
    
    // Показываем соответствующие элементы меню
    updateMenuVisibility(isLoggedIn, userRole);
}

function updateMenuVisibility(isLoggedIn, userRole) {
    // Скрываем все элементы авторизации сначала
    const guestItems = document.querySelectorAll('.guest-only');
    const userItems = document.querySelectorAll('.user-only');
    const adminItems = document.querySelectorAll('.admin-only');
    
    // Показываем элементы в зависимости от статуса
    if (isLoggedIn) {
        guestItems.forEach(item => item.style.display = 'none');
        userItems.forEach(item => item.style.display = 'block');
        
        if (userRole === 'admin') {
            adminItems.forEach(item => item.style.display = 'block');
        } else {
            adminItems.forEach(item => item.style.display = 'none');
        }
    } else {
        guestItems.forEach(item => item.style.display = 'block');
        userItems.forEach(item => item.style.display = 'none');
        adminItems.forEach(item => item.style.display = 'none');
    }
}