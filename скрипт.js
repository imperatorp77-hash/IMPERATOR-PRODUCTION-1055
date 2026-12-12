// 1. Логика бургер-меню
const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');

if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', function(e) {
        if(e.target.classList.contains('update-badge')) return; 
        navMenu.classList.toggle('show');
    });
}

// 2. Логика переключения вкладок
function switchTab(tabId) {
    // Скрываем все вкладки
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Убираем активный класс у кнопок
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Показываем нужную вкладку
    document.getElementById('tab-' + tabId).classList.add('active');

    // Делаем кнопку активной
    const btn = document.querySelector(`.tab-btn[onclick="switchTab('${tabId}')"]`);
    if(btn) btn.classList.add('active');

    // Закрываем меню
    if (navMenu) navMenu.classList.remove('show');

    // --- НОВОЕ: Если открыли вкладку "Обновления", скрываем бейджи ---
    if (tabId === 'updates') {
        // Запоминаем в браузере, что пользователь прочитал обновления
        localStorage.setItem('updatesRead', 'true');
        
        // Прячем все бейджи на странице
        document.querySelectorAll('.update-badge, .tab-badge').forEach(badge => {
            badge.style.display = 'none';
        });
    }
}

// 3. Логика кнопок "i"
document.addEventListener("DOMContentLoaded", function() {
    // Проверяем память браузера: если обновления уже прочитаны, скрываем бейджи при загрузке
    const isRead = localStorage.getItem('updatesRead');
    if (isRead === 'true') {
        document.querySelectorAll('.update-badge, .tab-badge').forEach(badge => {
            badge.style.display = 'none';
        });
    }

    // Логика для кнопок "i"
    const infoButtons = document.querySelectorAll('.script-info-btn');
    infoButtons.forEach(button => {
        button.addEventListener('click', function() {
            const actionsBlock = this.closest('.card-actions');
            const details = actionsBlock.querySelector('.script-details');
            if (details) {
                details.classList.toggle('show');
            }
        });
    });
});
document.addEventListener("DOMContentLoaded", function() {
    // 1. Показ поля с датой при выборе чекбокса "Обновление"
    const isUpdatedCheckbox = document.getElementById('isUpdated');
    const dateGroup = document.getElementById('date-group');
    const dateInput = document.getElementById('date');

    isUpdatedCheckbox.addEventListener('change', function() {
        if (this.checked) {
            dateGroup.style.display = 'block';
            // Устанавливаем сегодняшнюю дату по умолчанию
            if (!dateInput.value) {
                const today = new Date().toLocaleDateString('ru-RU');
                dateInput.value = today;
            }
        } else {
            dateGroup.style.display = 'none';
        }
    });

    // 2. Попытка загрузить статистику из scripts.json (если файл доступен)
    fetch('scripts.json')
        .then(response => {
            if (!response.ok) throw new Error('Файл не найден');
            return response.json();
        })
        .then(data => {
            document.getElementById('total-count').textContent = data.length;
            const updates = data.filter(item => item.updated === true).length;
            document.getElementById('update-count').textContent = updates;
        })
        .catch(error => {
            // Если файла нет или мы открыли локально без сервера, показываем прочерк
            document.getElementById('total-count').textContent = '—';
            document.getElementById('update-count').textContent = '—';
            console.log('Статистика недоступна локально (нужен сервер).');
        });
});

// 3. Генерация JSON
function generateJSON() {
    const type = document.getElementById('type').value;
    const name = document.getElementById('name').value.trim();
    const size = document.getElementById('size').value.trim();
    const desc = document.getElementById('desc').value.trim();
    const file = document.getElementById('file').value.trim();
    const isUpdated = document.getElementById('isUpdated').checked;
    const date = document.getElementById('date').value.trim();

    if (!name || !size || !file) {
        alert("Заполните обязательные поля: Название, Размер и Ссылку на файл!");
        return;
    }

    // Создаем объект
    const newItem = {
        type: type,
        name: name,
        size: size,
        desc: desc,
        file: file,
        updated: isUpdated,
        date: isUpdated ? date : null
    };

    // Превращаем в красивый JSON
    const jsonString = JSON.stringify(newItem, null, 4);

    // Выводим в текстовое поле
    const output = document.getElementById('json-output');
    output.value = jsonString;
    
    // Автоматически выделяем и копируем в буфер обмена
    output.select();
    document.execCommand('copy');
    
    alert("JSON сгенерирован и скопирован! Вставьте его в файл scripts.json.");
}
// Логика для кнопки доната (работает только на странице доната)
const donateBtn = document.getElementById('donateBtn');
if (donateBtn) {
    donateBtn.addEventListener('click', function() {
        // Скрываем кнопку
        this.style.display = 'none';
        // Показываем благодарность
        const msg = document.getElementById('thankYouMsg');
        if (msg) {
            msg.classList.remove('hidden');
            // Плавное появление
            setTimeout(() => {
                msg.style.opacity = '1';
            }, 10);
        }
    });
}