// ============================================
// NHI JUDY - Thời Trang Online
// Mock Data & Application Logic
// ============================================

// ---- Mock Data ----
const products = [
    {
        id: 1,
        name: 'Áo Sơ Mi Trắng Classic',
        price: 350000,
        oldPrice: 450000,
        category: 'ao',
        categoryLabel: 'Áo',
        tag: 'Giảm giá',
        color: 'linear-gradient(135deg, #f5f5f5, #e0e0e0)',
        emoji: '👔',
        description: 'Áo sơ mi trắng thiết kế thanh lịch, phù hợp công sở và dạo phố.'
    },
    {
        id: 2,
        name: 'Áo Thun Oversize Đen',
        price: 250000,
        oldPrice: null,
        category: 'ao',
        categoryLabel: 'Áo',
        tag: 'Mới',
        color: 'linear-gradient(135deg, #2c2c2c, #4a4a4a)',
        emoji: '🖤',
        description: 'Áo thun oversize form rộng thoải mái, chất liệu cotton 100%.'
    },
    {
        id: 3,
        name: 'Áo Khoác Denim Xanh',
        price: 550000,
        oldPrice: 690000,
        category: 'ao',
        categoryLabel: 'Áo',
        tag: 'Giảm giá',
        color: 'linear-gradient(135deg, #4a7ab5, #6a9fd8)',
        emoji: '🧥',
        description: 'Áo khoác denim phong cách bụi bặm, phù hợp mọi mùa.'
    },
    {
        id: 4,
        name: 'Áo Polo Thể Thao',
        price: 320000,
        oldPrice: null,
        category: 'ao',
        categoryLabel: 'Áo',
        tag: 'Mới',
        color: 'linear-gradient(135deg, #2e7d32, #4caf50)',
        emoji: '👕',
        description: 'Áo polo thể thao năng động, chất liệu thấm hút mồ hôi.'
    },
    {
        id: 5,
        name: 'Quần Jean Slim Fit',
        price: 450000,
        oldPrice: null,
        category: 'quan',
        categoryLabel: 'Quần',
        tag: 'Bán chạy',
        color: 'linear-gradient(135deg, #1a3a5c, #2c5f8a)',
        emoji: '👖',
        description: 'Quần jean slim fit co giãn tốt, form dáng chuẩn Hàn Quốc.'
    },
    {
        id: 6,
        name: 'Quần Tây Công Sở',
        price: 380000,
        oldPrice: 480000,
        category: 'quan',
        categoryLabel: 'Quần',
        tag: 'Giảm giá',
        color: 'linear-gradient(135deg, #37474f, #546e7a)',
        emoji: '👔',
        description: 'Quần tây công sở lịch lãm, chất vải cao cấp không nhăn.'
    },
    {
        id: 7,
        name: 'Quần Short Kaki',
        price: 280000,
        oldPrice: null,
        category: 'quan',
        categoryLabel: 'Quần',
        tag: 'Mới',
        color: 'linear-gradient(135deg, #8d6e63, #a1887f)',
        emoji: '🩳',
        description: 'Quần short kaki thoáng mát cho mùa hè, nhiều màu sắc.'
    },
    {
        id: 8,
        name: 'Quần Jogger Thể Thao',
        price: 350000,
        oldPrice: null,
        category: 'quan',
        categoryLabel: 'Quần',
        tag: null,
        color: 'linear-gradient(135deg, #424242, #616161)',
        emoji: '🏃',
        description: 'Quần jogger thể thao ống bo, phong cách streetwear.'
    },
    {
        id: 9,
        name: 'Váy Đầm Hoa Nhí',
        price: 420000,
        oldPrice: 520000,
        category: 'vay',
        categoryLabel: 'Váy / Đầm',
        tag: 'Giảm giá',
        color: 'linear-gradient(135deg, #f8bbd0, #f48fb1)',
        emoji: '👗',
        description: 'Váy đầm hoa nhí nữ tính, phù hợp đi biển và dạo phố.'
    },
    {
        id: 10,
        name: 'Đầm Maxi Dạo Phố',
        price: 520000,
        oldPrice: null,
        category: 'vay',
        categoryLabel: 'Váy / Đầm',
        tag: 'Mới',
        color: 'linear-gradient(135deg, #ce93d8, #ab47bc)',
        emoji: '💜',
        description: 'Đầm maxi dáng dài thanh thoát, chất liệu voan mềm mại.'
    },
    {
        id: 11,
        name: 'Chân Váy Xếp Ly',
        price: 320000,
        oldPrice: null,
        category: 'vay',
        categoryLabel: 'Váy / Đầm',
        tag: null,
        color: 'linear-gradient(135deg, #e8c4a0, #d4a574)',
        emoji: '💃',
        description: 'Chân váy xếp ly phong cách Hàn Quốc, dáng chữ A trẻ trung.'
    },
    {
        id: 12,
        name: 'Đầm Công Sở Thanh Lịch',
        price: 580000,
        oldPrice: 720000,
        category: 'vay',
        categoryLabel: 'Váy / Đầm',
        tag: 'Giảm giá',
        color: 'linear-gradient(135deg, #1a237e, #283593)',
        emoji: '👩‍💼',
        description: 'Đầm công sở thiết kế sang trọng, ôm dáng tôn vóc.'
    },
    {
        id: 13,
        name: 'Túi Xách Thời Trang',
        price: 650000,
        oldPrice: null,
        category: 'phukien',
        categoryLabel: 'Phụ Kiện',
        tag: 'Bán chạy',
        color: 'linear-gradient(135deg, #5d4037, #795548)',
        emoji: '👜',
        description: 'Túi xách da PU cao cấp, thiết kế hiện đại đa năng.'
    },
    {
        id: 14,
        name: 'Mũ Bucket Trendy',
        price: 180000,
        oldPrice: null,
        category: 'phukien',
        categoryLabel: 'Phụ Kiện',
        tag: 'Mới',
        color: 'linear-gradient(135deg, #fdd835, #fbc02d)',
        emoji: '🧢',
        description: 'Mũ bucket phong cách đường phố, chống nắng thời trang.'
    },
    {
        id: 15,
        name: 'Kính Mát Phong Cách',
        price: 220000,
        oldPrice: 300000,
        category: 'phukien',
        categoryLabel: 'Phụ Kiện',
        tag: 'Giảm giá',
        color: 'linear-gradient(135deg, #212121, #424242)',
        emoji: '🕶️',
        description: 'Kính mát chống UV400, gọng kim loại nhẹ bền đẹp.'
    },
    {
        id: 16,
        name: 'Thắt Lưng Da Cao Cấp',
        price: 290000,
        oldPrice: null,
        category: 'phukien',
        categoryLabel: 'Phụ Kiện',
        tag: null,
        color: 'linear-gradient(135deg, #3e2723, #4e342e)',
        emoji: '🔗',
        description: 'Thắt lưng da bò thật, khóa tự động sang trọng.'
    }
];

// ---- Cart State ----
let cart = [];

// ---- DOM Elements ----
const productGrid = document.getElementById('productGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartBadge = document.getElementById('cartBadge');
const totalPrice = document.getElementById('totalPrice');
const filterBtns = document.querySelectorAll('.filter-btn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const nav = document.getElementById('nav');
const header = document.getElementById('header');
const backToTop = document.getElementById('backToTop');
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');

// ---- Format VNĐ ----
function formatPrice(price) {
    return price.toLocaleString('vi-VN') + '₫';
}

// ---- Render Products ----
function renderProducts(filter = 'all', searchTerm = '') {
    let filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(term) ||
            p.categoryLabel.toLowerCase().includes(term) ||
            p.description.toLowerCase().includes(term)
        );
    }

    productGrid.innerHTML = filtered.map((product, index) => `
        <div class="product-card" style="animation-delay: ${index * 0.1}s" data-id="${product.id}">
            <div class="product-image">
                <div class="product-image-bg" style="background: ${product.color}">
                    ${product.emoji}
                </div>
                ${product.tag ? `<span class="product-tag ${product.tag === 'Mới' ? 'new' : ''}">${product.tag}</span>` : ''}
            </div>
            <div class="product-info">
                <p class="product-category">${product.categoryLabel}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price-row">
                    <div>
                        <span class="product-price">${formatPrice(product.price)}</span>
                        ${product.oldPrice ? `<span class="product-price-old">${formatPrice(product.oldPrice)}</span>` : ''}
                    </div>
                </div>
                <button class="product-add-btn" onclick="addToCart(${product.id})">
                    Thêm Vào Giỏ
                </button>
            </div>
        </div>
    `).join('');
}

// ---- Cart Functions ----
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCart();
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
        return;
    }
    updateCart();
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    // Update badge
    cartBadge.textContent = totalItems;
    cartBadge.classList.toggle('show', totalItems > 0);

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <path d="M16 10a4 4 0 01-8 0"/>
                </svg>
                <p>Giỏ hàng của bạn đang trống</p>
            </div>
        `;
        cartFooter.style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image" style="background: ${item.color}">
                    ${item.emoji}
                </div>
                <div class="cart-item-info">
                    <p class="cart-item-name">${item.name}</p>
                    <p class="cart-item-price">${formatPrice(item.price)}</p>
                    <div class="cart-item-actions">
                        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
                        <span class="cart-item-qty">${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Xóa</button>
                    </div>
                </div>
            </div>
        `).join('');
        cartFooter.style.display = 'block';
    }

    totalPrice.textContent = formatPrice(total);
}

// ---- Cart Toggle ----
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ---- Filter Products ----
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.filter);
    });
});

// ---- Category Card Click ----
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.dataset.category;
        // Scroll to products section
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        // Set filter
        setTimeout(() => {
            filterBtns.forEach(b => {
                b.classList.toggle('active', b.dataset.filter === category);
            });
            renderProducts(category);
        }, 500);
    });
});

// ---- Mobile Menu ----
mobileMenuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
    const spans = mobileMenuBtn.querySelectorAll('span');
    mobileMenuBtn.classList.toggle('open');
    if (nav.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    });
});

// ---- Search ----
searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    searchInput.focus();
});

searchClose.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
});

searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Escape') {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
        return;
    }
    renderProducts('all', searchInput.value);
    // Reset filter buttons
    filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
});

// ---- Scroll Effects ----
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header shadow
    header.classList.toggle('scrolled', scrollY > 50);

    // Back to top button
    backToTop.classList.toggle('show', scrollY > 500);

    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const top = section.offsetTop - 100;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });

    // Fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60) {
            el.classList.add('visible');
        }
    });
});

// ---- Back to Top ----
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Add fade-in classes ----
function addFadeInClasses() {
    const elements = document.querySelectorAll(
        '.category-card, .product-card, .about-content, .about-image, .promo-content, .stat'
    );
    elements.forEach(el => el.classList.add('fade-in'));
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    addFadeInClasses();

    // Trigger initial scroll check for fade-in elements
    window.dispatchEvent(new Event('scroll'));
});
