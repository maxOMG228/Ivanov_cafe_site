// Знаходимо контейнер кошика, куди будуть додаватися обрані товари
const basketList = document.querySelector('[data-basket-list]');

// Відстежуємо кліки по всій сторінці для додавання товарів у кошик
window.addEventListener('click', function (event) {
    // Перевіряємо, чи клікнули саме по кнопці "Додати в кошик"
    if (event.target.hasAttribute('data-add-btn')) {
        // Знаходимо батьківську картку товару
        const productCard = event.target.closest('.product-box');
        if (!productCard) return;

        // Збираємо інформацію про обраний товар у об'єкт
        const itemData = {
            id: productCard.dataset.productId,
            photoSrc: productCard.querySelector('.product-photo').getAttribute('src'),
            name: productCard.querySelector('.product-name').innerText,
            pack: productCard.querySelector('[data-pack-info]').innerText,
            grind: productCard.querySelector('.cost-unit').innerText,
            price: productCard.querySelector('.cost-amount').innerText,
            qty: productCard.querySelector('[data-qty-value]').innerText,
        };

        // Формуємо HTML-шаблон рядка товару для кошика
        const basketItemHTML = `
            <div class="basket-row" data-product-id="${itemData.id}">
                <img class="basket-row-thumb" src="${itemData.photoSrc}" alt="${itemData.name}">
                <div class="basket-row-info">
                    <div class="basket-row-title">${itemData.name}</div>
                    <div class="basket-row-meta">${itemData.pack} (${itemData.grind})</div>

                    <div class="basket-row-bottom">
                        <div class="qty-box qty-box--compact" data-qty-wrapper>
                            <button type="button" class="qty-btn" data-step="dec">-</button>
                            <span class="qty-val" data-qty-value>${itemData.qty}</span>
                            <button type="button" class="qty-btn" data-step="inc">+</button>
                        </div>
                        <div class="basket-row-price">${itemData.price}</div>
                    </div>
                </div>
            </div>
        `;

        // Додаємо сформовану картку товару в кінець списку кошика
        basketList.insertAdjacentHTML('beforeend', basketItemHTML);

        // Скидаємо лічильник у картці каталогу назад на 1 після додавання
        productCard.querySelector('[data-qty-value]').innerText = '1';
    }
});