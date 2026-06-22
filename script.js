// Установка конечной даты обратного отсчёта – через 72 часа
const countdownTarget = new Date(Date.now() + 72 * 60 * 60 * 1000);

// Форматирование числа с ведущим нулём
function pad(num) {
    return num.toString().padStart(2, '0');
}

// Обновление обратного отсчёта
function updateCountdown() {
    const now = new Date();
    let delta = countdownTarget - now;
    if (delta < 0) {
        document.getElementById('countdown').textContent = '00 дн : 00 час : 00 мин : 00 сек';
        clearInterval(timerId);
        return;
    }
    const days = Math.floor(delta / (24 * 60 * 60 * 1000));
    delta %= 24 * 60 * 60 * 1000;
    const hours = Math.floor(delta / (60 * 60 * 1000));
    delta %= 60 * 60 * 1000;
    const minutes = Math.floor(delta / (60 * 1000));
    delta %= 60 * 1000;
    const seconds = Math.floor(delta / 1000);
    document.getElementById('countdown').textContent =
        `${pad(days)} дн : ${pad(hours)} час : ${pad(minutes)} мин : ${pad(seconds)} сек`;
}

const timerId = setInterval(updateCountdown, 1000);
updateCountdown();

// Прокрутка к форме по нажатию на кнопку
document.getElementById('cta').addEventListener('click', () => {
    document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' });
});

// Обработчик отправки формы
document.getElementById('lead-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('form-message').style.display = 'block';
    e.target.reset();
    setTimeout(() => {
        document.getElementById('form-message').style.display = 'none';
    }, 5000);
});