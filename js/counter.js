// Відстежуємо кліки по всій сторінці для роботи лічильників та видалення товарів з кошика
window.addEventListener('click', function (event) {
    // Перевіряємо, чи клік був саме по кнопці зміни кількості (+ або -)
    const action = event.target.dataset.step;

    if (action === 'inc' || action === 'dec') {
        // Знаходимо батьківську обгортку поточного лічильника
        const qtyWrapper = event.target.closest('[data-qty-wrapper]');
        if (!qtyWrapper) return;

        // Знаходимо елемент зі значенням лічильника всередині цієї обгортки
        const qtyDisplay = qtyWrapper.querySelector('[data-qty-value]');
        let currentQty = parseInt(qtyDisplay.innerText, 10);

        // Збільшуємо значення при натисканні "+"
        if (action === 'inc') {
            qtyDisplay.innerText = currentQty + 1;
        }

        // Обробка натискання "-"
        if (action === 'dec') {
            if (currentQty > 1) {
                // Якщо кількість більша за 1 - мінус 1 
                qtyDisplay.innerText = currentQty - 1;
            } else if (event.target.closest('[data-basket-list]') && currentQty === 1) {
                // Якщо клік у межах кошика і кількість дорівнює 1 - видаляємо позицію з кошика
                const basketItem = event.target.closest('.basket-row');
                if (basketItem) {
                    basketItem.remove();
                }
            }
        }
    }
});