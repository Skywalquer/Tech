// =========================
//   SELETORES PRINCIPAIS
// =========================
const searchInput = document.getElementById('searchInput');
const products = document.querySelectorAll('.product');
const categoryLinks = document.querySelectorAll('.nav a');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const cartCount = document.getElementById('cartCount');
const buyButtons = document.querySelectorAll('.buy-button');
const cartButton = document.getElementById('cartButton');
const cartMenu = document.getElementById('cartMenu');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotal = document.getElementById('cartTotal');
const clearCartBtn = document.getElementById('clearCart');
const checkoutButton = document.getElementById('checkoutButton');
const emptyMessage = document.getElementById('emptyMessage');

// =========================
//   CARRINHO (LOCALSTORAGE)
// =========================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function formatPrice(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function parseBrazilianPrice(priceStr) {
    return parseFloat(
        priceStr.replace('R$', '').replace(/\./g, '').replace(',', '.').trim()
    );
}

function updateCartCount() {
    cartCount.textContent = cart.length;
}

// Atualiza o conteúdo do carrinho
function updateCartMenu() {
    cartItemsList.innerHTML = '';
    let total = 0;

    emptyMessage.style.display = cart.length === 0 ? 'block' : 'none';

    cart.forEach((item, index) => {
        const li = document.createElement('li');

        const img = document.createElement('img');
        img.src = item.imgSrc;

        const infoDiv = document.createElement('div');
        infoDiv.className = 'item-info';

        const nameP = document.createElement('p');
        nameP.textContent = item.name;

        const priceP = document.createElement('p');
        priceP.textContent = item.price;

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remover';
        removeBtn.className = 'remove-item';
        removeBtn.onclick = () => {
            cart.splice(index, 1);
            saveCart();
        };

        infoDiv.appendChild(nameP);
        infoDiv.appendChild(priceP);
        infoDiv.appendChild(removeBtn);

        li.appendChild(img);
        li.appendChild(infoDiv);

        cartItemsList.appendChild(li);

        total += parseBrazilianPrice(item.price);
    });

    cartTotal.textContent = formatPrice(total);
}

// Salvar carrinho
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartMenu();
}

// Atualiza ao carregar a página
updateCartCount();
updateCartMenu();

// =========================
//       ADICIONAR ITEM
// =========================
buyButtons.forEach(button => {
    button.addEventListener('click', function (e) {
        if (this.closest('#cartMenu')) return;
        e.preventDefault();

        const product = this.closest('.product');
        const name = product.querySelector('h2').textContent;
        const price = product.querySelectorAll('p')[1].textContent;
        const imgSrc = product.querySelector('img').src;

        cart.push({ name, price, imgSrc });
        saveCart();

        this.textContent = "Adicionado!";
        this.style.backgroundColor = "#00cc44";

        setTimeout(() => {
            this.textContent = "Comprar";
            this.style.backgroundColor = "#810b0b";
        }, 1000);
    });
});


// =========================
//   ABRIR / FECHAR CARRINHO
// =========================
cartButton.addEventListener('click', () => {
    cartMenu.style.display = cartMenu.style.display === 'block' ? 'none' : 'block';
});

// Fechar carrinho clicando fora
document.addEventListener('click', function (e) {
    if (!cartMenu.contains(e.target) && !cartButton.contains(e.target)) {
        cartMenu.style.display = 'none';
    }
});


// =========================
//      LIMPAR CARRINHO
// =========================
clearCartBtn.addEventListener('click', () => {
    cart = [];
    saveCart();
});


// =========================
//     FINALIZAR COMPRA
// =========================
checkoutButton.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    cart = [];
    saveCart();

    // REDIRECIONA PARA A PÁGINA DE CONFIRMAÇÃO
    window.location.href = "compra-finalizada.html";
});


// =========================
//        BUSCA
// =========================
searchInput.addEventListener('input', function () {
    const term = searchInput.value.toLowerCase();
    const categoryActive = document.querySelector('.nav a.active').dataset.category;

    products.forEach(prod => {
        const matchName = prod.dataset.name.includes(term);
        const matchCategory =
            categoryActive === 'all' || prod.dataset.category === categoryActive;

        prod.style.display = matchName && matchCategory ? 'block' : 'none';
    });
});


// =========================
//        FILTRAR CATEGORIA
// =========================
categoryLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        categoryLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');

        const category = this.dataset.category;
        const term = searchInput.value.toLowerCase();

        products.forEach(product => {
            const matchName = product.dataset.name.includes(term);
            const matchCategory =
                category === 'all' || product.dataset.category === category;

            product.style.display = matchName && matchCategory ? 'block' : 'none';
        });
    });
});


// =========================
//      MENU LATERAL
// =========================
menuToggle.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'block' ? 'none' : 'block';
});

// Fechar menu clicando fora
document.addEventListener('click', function (e) {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        navMenu.style.display = 'none';
    }
});
