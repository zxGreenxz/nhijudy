// ============================================
// NHI JUDY - Đơn Social
// Firebase Firestore Integration
// ============================================

// ---- Firebase Configuration ----
const firebaseConfig = {
    apiKey: "AIzaSyDemo_NhiJudy_SocialOrders",
    authDomain: "nhijudy-social.firebaseapp.com",
    projectId: "nhijudy-social",
    storageBucket: "nhijudy-social.appspot.com",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:0000000000000000"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const ordersRef = db.collection('social_orders');

// ---- State ----
let currentPage = 1;
const pageSize = 20;
let totalOrders = 0;
let selectedOrders = new Set();
let currentFilters = {
    search: '',
    status: '',
    source: '',
    tag: '',
    dateRange: 'all',
    customDate: null
};

// ---- Status Labels & Colors ----
const STATUS_MAP = {
    'new': { label: 'Mới', class: 'status-new' },
    'confirmed': { label: 'Đã xác nhận', class: 'status-confirmed' },
    'shipping': { label: 'Đang giao', class: 'status-shipping' },
    'completed': { label: 'Hoàn thành', class: 'status-completed' },
    'cancelled': { label: 'Đã hủy', class: 'status-cancelled' },
    'returned': { label: 'Trả hàng', class: 'status-returned' }
};

const SOURCE_MAP = {
    'facebook': { label: 'Facebook', icon: 'fb' },
    'instagram': { label: 'Instagram', icon: 'ig' },
    'tiktok': { label: 'TikTok', icon: 'tt' },
    'zalo': { label: 'Zalo', icon: 'zl' },
    'shopee': { label: 'Shopee', icon: 'sp' },
    'other': { label: 'Khác', icon: 'ot' }
};

const TAG_MAP = {
    'vip': { label: 'VIP', class: 'tag-vip' },
    'regular': { label: 'Thường', class: 'tag-regular' },
    'wholesale': { label: 'Sỉ', class: 'tag-wholesale' }
};

// ---- Format Helpers ----
function formatPrice(price) {
    return Number(price).toLocaleString('vi-VN') + '₫';
}

function formatDate(timestamp) {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
}

function generateOrderCode() {
    const now = new Date();
    const y = now.getFullYear().toString().slice(-2);
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `SC${y}${m}${d}${rand}`;
}

// ---- Date Range Helpers ----
function getDateRange(range) {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    switch (range) {
        case 'today':
            return { start: startOfDay, end: new Date(startOfDay.getTime() + 86400000) };
        case 'yesterday': {
            const yesterday = new Date(startOfDay.getTime() - 86400000);
            return { start: yesterday, end: startOfDay };
        }
        case '3d':
            return { start: new Date(startOfDay.getTime() - 3 * 86400000), end: new Date() };
        case '7d':
            return { start: new Date(startOfDay.getTime() - 7 * 86400000), end: new Date() };
        case '15d':
            return { start: new Date(startOfDay.getTime() - 15 * 86400000), end: new Date() };
        default:
            return null;
    }
}

// ---- Firestore CRUD ----

// Create order
async function createOrder(orderData) {
    const code = generateOrderCode();
    const doc = {
        code: code,
        customer: orderData.customer,
        phone: orderData.phone,
        source: orderData.source || 'facebook',
        tag: orderData.tag || '',
        products: orderData.products || [],
        post: orderData.post || '',
        chat: orderData.chat || '',
        address: orderData.address || '',
        status: orderData.status || 'new',
        total: orderData.products.reduce((sum, p) => sum + (p.price * p.qty), 0),
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    const ref = await ordersRef.add(doc);
    showToast('Tạo đơn hàng thành công!', 'success');
    return ref.id;
}

// Update order
async function updateOrder(id, orderData) {
    const total = orderData.products.reduce((sum, p) => sum + (p.price * p.qty), 0);
    await ordersRef.doc(id).update({
        customer: orderData.customer,
        phone: orderData.phone,
        source: orderData.source,
        tag: orderData.tag,
        products: orderData.products,
        post: orderData.post,
        chat: orderData.chat,
        address: orderData.address,
        status: orderData.status,
        total: total,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    showToast('Cập nhật đơn hàng thành công!', 'success');
}

// Delete order
async function deleteOrder(id) {
    await ordersRef.doc(id).delete();
    showToast('Đã xóa đơn hàng!', 'info');
}

// Bulk update tag
async function bulkUpdateTag(ids, tag) {
    const batch = db.batch();
    ids.forEach(id => {
        batch.update(ordersRef.doc(id), {
            tag: tag,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
    });
    await batch.commit();
    showToast(`Đã gán TAG cho ${ids.length} đơn hàng!`, 'success');
}

// Fetch orders with filters and pagination
async function fetchOrders() {
    let query = ordersRef.orderBy('createdAt', 'desc');

    // Apply status filter
    if (currentFilters.status) {
        query = query.where('status', '==', currentFilters.status);
    }

    // Apply source filter
    if (currentFilters.source) {
        query = query.where('source', '==', currentFilters.source);
    }

    // Apply tag filter
    if (currentFilters.tag) {
        query = query.where('tag', '==', currentFilters.tag);
    }

    // Apply date range filter
    if (currentFilters.dateRange !== 'all') {
        const range = getDateRange(currentFilters.dateRange);
        if (range) {
            query = query.where('createdAt', '>=', range.start).where('createdAt', '<', range.end);
        }
    } else if (currentFilters.customDate) {
        const start = new Date(currentFilters.customDate);
        const end = new Date(start.getTime() + 86400000);
        query = query.where('createdAt', '>=', start).where('createdAt', '<', end);
    }

    try {
        // Get total count (using a separate query)
        const countSnapshot = await query.get();
        let allDocs = countSnapshot.docs;

        // Client-side search filter (Firestore doesn't support full-text search)
        if (currentFilters.search) {
            const term = currentFilters.search.toLowerCase();
            allDocs = allDocs.filter(doc => {
                const data = doc.data();
                return (
                    (data.customer || '').toLowerCase().includes(term) ||
                    (data.phone || '').includes(term) ||
                    (data.code || '').toLowerCase().includes(term)
                );
            });
        }

        totalOrders = allDocs.length;

        // Client-side pagination
        const startIndex = (currentPage - 1) * pageSize;
        const paginatedDocs = allDocs.slice(startIndex, startIndex + pageSize);

        const orders = paginatedDocs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        renderOrders(orders);
        renderPagination();
    } catch (error) {
        console.error('Error fetching orders:', error);
        showToast('Lỗi tải dữ liệu: ' + error.message, 'error');
        renderOrders([]);
        renderPagination();
    }
}

// ---- Render Functions ----

function renderOrders(orders) {
    const tbody = document.getElementById('ordersBody');
    const emptyState = document.getElementById('emptyState');
    const resultsCount = document.getElementById('resultsCount');

    resultsCount.textContent = totalOrders;

    if (orders.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }

    emptyState.style.display = 'none';
    const startIndex = (currentPage - 1) * pageSize;

    tbody.innerHTML = orders.map((order, index) => {
        const status = STATUS_MAP[order.status] || STATUS_MAP['new'];
        const tag = order.tag ? TAG_MAP[order.tag] : null;
        const source = SOURCE_MAP[order.source] || SOURCE_MAP['other'];
        const productsText = (order.products || []).map(p =>
            `${p.name} x${p.qty}`
        ).join(', ');

        return `
            <tr data-id="${order.id}">
                <td class="col-check">
                    <input type="checkbox" class="order-check" value="${order.id}"
                        ${selectedOrders.has(order.id) ? 'checked' : ''}>
                </td>
                <td class="col-actions">
                    <button class="action-btn edit-btn" onclick="editOrder('${order.id}')" title="Sửa">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="action-btn delete-btn" onclick="confirmDelete('${order.id}')" title="Xóa">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
                    </button>
                </td>
                <td class="col-stt">${startIndex + index + 1}</td>
                <td class="col-tag">${tag ? `<span class="tag ${tag.class}">${tag.label}</span>` : '-'}</td>
                <td class="col-customer">
                    <div class="customer-name">${escapeHtml(order.customer || '')}</div>
                    <div class="customer-source"><span class="source-badge source-${order.source}">${source.label}</span></div>
                </td>
                <td class="col-phone">${escapeHtml(order.phone || '')}</td>
                <td class="col-chat"><div class="chat-preview">${escapeHtml(order.chat || '-')}</div></td>
                <td class="col-products"><div class="products-preview">${escapeHtml(productsText || '-')}</div></td>
                <td class="col-post"><div class="post-preview">${escapeHtml(order.post || '-')}</div></td>
                <td class="col-total"><strong>${formatPrice(order.total || 0)}</strong></td>
                <td class="col-date">${formatDate(order.createdAt)}</td>
                <td class="col-status"><span class="status-badge ${status.class}">${status.label}</span></td>
            </tr>
        `;
    }).join('');
}

function renderPagination() {
    const totalPages = Math.max(1, Math.ceil(totalOrders / pageSize));
    const paginationInfo = document.getElementById('paginationInfo');
    const pageNumbers = document.getElementById('pageNumbers');
    const btnPrev = document.getElementById('btnPrevPage');
    const btnNext = document.getElementById('btnNextPage');

    const start = totalOrders === 0 ? 0 : (currentPage - 1) * pageSize + 1;
    const end = Math.min(currentPage * pageSize, totalOrders);
    paginationInfo.textContent = `Hiển thị ${start} - ${end} của ${totalOrders}`;

    btnPrev.disabled = currentPage <= 1;
    btnNext.disabled = currentPage >= totalPages;

    let pages = [];
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            pages.push(i);
        } else if (pages[pages.length - 1] !== '...') {
            pages.push('...');
        }
    }

    pageNumbers.innerHTML = pages.map(p => {
        if (p === '...') return '<span class="page-dots">...</span>';
        return `<button class="page-num ${p === currentPage ? 'active' : ''}" onclick="goToPage(${p})">${p}</button>`;
    }).join('');
}

// ---- Escape HTML ----
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ---- Toast Notification ----
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <span>${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ---- Modal Functions ----

function openOrderModal(editData = null) {
    const modal = document.getElementById('orderModal');
    const title = document.getElementById('modalTitle');
    const idField = document.getElementById('orderId');

    // Reset form
    document.getElementById('orderCustomer').value = '';
    document.getElementById('orderPhone').value = '';
    document.getElementById('orderSource').value = 'facebook';
    document.getElementById('orderTag').value = '';
    document.getElementById('orderPost').value = '';
    document.getElementById('orderChat').value = '';
    document.getElementById('orderAddress').value = '';
    document.getElementById('orderStatus').value = 'new';
    idField.value = '';

    // Reset products list
    const productsList = document.getElementById('productsList');
    productsList.innerHTML = `
        <div class="product-row">
            <input type="text" class="product-name-input" placeholder="Tên sản phẩm">
            <input type="number" class="product-qty-input" placeholder="SL" min="1" value="1">
            <input type="number" class="product-price-input" placeholder="Giá" min="0">
            <button class="btn-remove-product" title="Xóa" onclick="removeProductRow(this)">&times;</button>
        </div>
    `;

    if (editData) {
        title.textContent = 'Sửa đơn hàng';
        idField.value = editData.id;
        document.getElementById('orderCustomer').value = editData.customer || '';
        document.getElementById('orderPhone').value = editData.phone || '';
        document.getElementById('orderSource').value = editData.source || 'facebook';
        document.getElementById('orderTag').value = editData.tag || '';
        document.getElementById('orderPost').value = editData.post || '';
        document.getElementById('orderChat').value = editData.chat || '';
        document.getElementById('orderAddress').value = editData.address || '';
        document.getElementById('orderStatus').value = editData.status || 'new';

        // Fill products
        if (editData.products && editData.products.length > 0) {
            productsList.innerHTML = editData.products.map(p => `
                <div class="product-row">
                    <input type="text" class="product-name-input" placeholder="Tên sản phẩm" value="${escapeHtml(p.name || '')}">
                    <input type="number" class="product-qty-input" placeholder="SL" min="1" value="${p.qty || 1}">
                    <input type="number" class="product-price-input" placeholder="Giá" min="0" value="${p.price || 0}">
                    <button class="btn-remove-product" title="Xóa" onclick="removeProductRow(this)">&times;</button>
                </div>
            `).join('');
        }
    } else {
        title.textContent = 'Tạo đơn mới';
    }

    modal.classList.add('active');
}

function closeOrderModal() {
    document.getElementById('orderModal').classList.remove('active');
}

function removeProductRow(btn) {
    const row = btn.closest('.product-row');
    const list = document.getElementById('productsList');
    if (list.querySelectorAll('.product-row').length > 1) {
        row.remove();
    }
}

function addProductRow() {
    const list = document.getElementById('productsList');
    const row = document.createElement('div');
    row.className = 'product-row';
    row.innerHTML = `
        <input type="text" class="product-name-input" placeholder="Tên sản phẩm">
        <input type="number" class="product-qty-input" placeholder="SL" min="1" value="1">
        <input type="number" class="product-price-input" placeholder="Giá" min="0">
        <button class="btn-remove-product" title="Xóa" onclick="removeProductRow(this)">&times;</button>
    `;
    list.appendChild(row);
}

function getFormData() {
    const customer = document.getElementById('orderCustomer').value.trim();
    const phone = document.getElementById('orderPhone').value.trim();

    if (!customer || !phone) {
        showToast('Vui lòng nhập tên khách hàng và số điện thoại!', 'error');
        return null;
    }

    const productRows = document.querySelectorAll('#productsList .product-row');
    const products = [];
    productRows.forEach(row => {
        const name = row.querySelector('.product-name-input').value.trim();
        const qty = parseInt(row.querySelector('.product-qty-input').value) || 0;
        const price = parseInt(row.querySelector('.product-price-input').value) || 0;
        if (name && qty > 0) {
            products.push({ name, qty, price });
        }
    });

    return {
        customer,
        phone,
        source: document.getElementById('orderSource').value,
        tag: document.getElementById('orderTag').value,
        products,
        post: document.getElementById('orderPost').value.trim(),
        chat: document.getElementById('orderChat').value.trim(),
        address: document.getElementById('orderAddress').value.trim(),
        status: document.getElementById('orderStatus').value
    };
}

async function saveOrder() {
    const data = getFormData();
    if (!data) return;

    const btnSave = document.getElementById('btnSaveOrder');
    btnSave.disabled = true;
    btnSave.textContent = 'Đang lưu...';

    try {
        const id = document.getElementById('orderId').value;
        if (id) {
            await updateOrder(id, data);
        } else {
            await createOrder(data);
        }
        closeOrderModal();
        await fetchOrders();
    } catch (error) {
        console.error('Error saving order:', error);
        showToast('Lỗi lưu đơn hàng: ' + error.message, 'error');
    } finally {
        btnSave.disabled = false;
        btnSave.textContent = 'Lưu đơn hàng';
    }
}

async function editOrder(id) {
    try {
        const doc = await ordersRef.doc(id).get();
        if (doc.exists) {
            openOrderModal({ id: doc.id, ...doc.data() });
        } else {
            showToast('Đơn hàng không tồn tại!', 'error');
        }
    } catch (error) {
        showToast('Lỗi tải đơn hàng: ' + error.message, 'error');
    }
}

function confirmDelete(id) {
    if (confirm('Bạn có chắc muốn xóa đơn hàng này?')) {
        deleteOrder(id).then(() => fetchOrders());
    }
}

// ---- Pagination ----
function goToPage(page) {
    currentPage = page;
    fetchOrders();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- Bulk Tag ----
function openBulkTagModal() {
    if (selectedOrders.size === 0) {
        showToast('Vui lòng chọn ít nhất 1 đơn hàng!', 'error');
        return;
    }
    document.getElementById('selectedCount').textContent = selectedOrders.size;
    document.getElementById('bulkTagSelect').value = '';
    document.getElementById('bulkTagModal').classList.add('active');
}

function closeBulkTagModal() {
    document.getElementById('bulkTagModal').classList.remove('active');
}

async function applyBulkTag() {
    const tag = document.getElementById('bulkTagSelect').value;
    if (!tag) {
        showToast('Vui lòng chọn TAG!', 'error');
        return;
    }

    try {
        await bulkUpdateTag([...selectedOrders], tag);
        selectedOrders.clear();
        closeBulkTagModal();
        await fetchOrders();
    } catch (error) {
        showToast('Lỗi gán TAG: ' + error.message, 'error');
    }
}

// ---- Event Listeners ----
document.addEventListener('DOMContentLoaded', () => {
    // Create order
    document.getElementById('btnCreateOrder').addEventListener('click', () => openOrderModal());
    document.getElementById('modalClose').addEventListener('click', closeOrderModal);
    document.getElementById('btnCancelOrder').addEventListener('click', closeOrderModal);
    document.getElementById('btnSaveOrder').addEventListener('click', saveOrder);
    document.getElementById('btnAddProduct').addEventListener('click', addProductRow);

    // Bulk tag
    document.getElementById('btnBulkTag').addEventListener('click', openBulkTagModal);
    document.getElementById('bulkTagClose').addEventListener('click', closeBulkTagModal);
    document.getElementById('btnCancelBulkTag').addEventListener('click', closeBulkTagModal);
    document.getElementById('btnApplyBulkTag').addEventListener('click', applyBulkTag);

    // Close modals on overlay click
    document.getElementById('orderModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeOrderModal();
    });
    document.getElementById('bulkTagModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeBulkTagModal();
    });

    // Search
    let searchTimeout;
    document.getElementById('searchInput').addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            currentFilters.search = e.target.value.trim();
            currentPage = 1;
            fetchOrders();
        }, 400);
    });

    // Date filters
    document.querySelectorAll('.date-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.date-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilters.dateRange = btn.dataset.range;
            currentFilters.customDate = null;
            document.getElementById('customDate').value = '';
            currentPage = 1;
            fetchOrders();
        });
    });

    document.getElementById('customDate').addEventListener('change', (e) => {
        if (e.target.value) {
            document.querySelectorAll('.date-btn').forEach(b => b.classList.remove('active'));
            currentFilters.dateRange = 'custom';
            currentFilters.customDate = e.target.value;
            currentPage = 1;
            fetchOrders();
        }
    });

    // Dropdown filters
    document.getElementById('filterStatus').addEventListener('change', (e) => {
        currentFilters.status = e.target.value;
        currentPage = 1;
        fetchOrders();
    });

    document.getElementById('filterSource').addEventListener('change', (e) => {
        currentFilters.source = e.target.value;
        currentPage = 1;
        fetchOrders();
    });

    document.getElementById('filterTag').addEventListener('change', (e) => {
        currentFilters.tag = e.target.value;
        currentPage = 1;
        fetchOrders();
    });

    // Check all
    document.getElementById('checkAll').addEventListener('change', (e) => {
        const checkboxes = document.querySelectorAll('.order-check');
        checkboxes.forEach(cb => {
            cb.checked = e.target.checked;
            if (e.target.checked) {
                selectedOrders.add(cb.value);
            } else {
                selectedOrders.delete(cb.value);
            }
        });
    });

    // Individual checkboxes (event delegation)
    document.getElementById('ordersBody').addEventListener('change', (e) => {
        if (e.target.classList.contains('order-check')) {
            if (e.target.checked) {
                selectedOrders.add(e.target.value);
            } else {
                selectedOrders.delete(e.target.value);
            }
            // Update check all
            const all = document.querySelectorAll('.order-check');
            const checked = document.querySelectorAll('.order-check:checked');
            document.getElementById('checkAll').checked = all.length > 0 && all.length === checked.length;
        }
    });

    // Pagination
    document.getElementById('btnPrevPage').addEventListener('click', () => {
        if (currentPage > 1) goToPage(currentPage - 1);
    });
    document.getElementById('btnNextPage').addEventListener('click', () => {
        const totalPages = Math.ceil(totalOrders / pageSize);
        if (currentPage < totalPages) goToPage(currentPage + 1);
    });

    // Refresh
    document.getElementById('btnRefresh').addEventListener('click', () => fetchOrders());

    // Column settings (placeholder)
    document.getElementById('btnColumnSettings').addEventListener('click', () => {
        showToast('Tính năng cài đặt cột đang phát triển', 'info');
    });

    // Initial load
    fetchOrders();
});
