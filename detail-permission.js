// ============================================
// NHI JUDY - Detail Permission Page Logic
// ============================================

// ---- SVG Icons for pages ----
const PAGE_ICONS = {
    'shopping-bag': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>',
    'link': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>',
    'bar-chart': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',
    'file-text': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    'share-2': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    'trash-2': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>',
    'users': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
    'message-circle': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>'
};

// ---- Page descriptions ----
const PAGE_DESCRIPTIONS = {
    'order_management': 'Quản lý tất cả đơn hàng',
    'product_assign': 'Gán sản phẩm theo STT',
    'statistics': 'Xem thống kê doanh thu',
    'report': 'Xem báo cáo tổng hợp',
    'social_order': 'Đơn từ mạng xã hội',
    'deleted_bill': 'Xem bill đã xóa',
    'kpi_commission': 'KPI và hoa hồng nhân viên',
    'inbox_chat': 'Tin nhắn và chat với khách hàng'
};

// ---- State ----
const currentUserId = 'default_user';
let currentPermissions = loadPermissions(currentUserId);
let selectedRole = null;

// ---- Render Role Cards ----
function renderRoleCards() {
    const container = document.getElementById('roleCards');
    container.innerHTML = Object.entries(ROLE_PRESETS).map(([key, role]) => `
        <div class="role-card ${selectedRole === key ? 'active' : ''}" data-role="${key}">
            <div class="role-card-title">${role.label}</div>
            <div class="role-card-desc">${role.description}</div>
        </div>
    `).join('');

    // Bind click events
    container.querySelectorAll('.role-card').forEach(card => {
        card.addEventListener('click', () => {
            const role = card.dataset.role;
            selectedRole = role;
            currentPermissions = JSON.parse(JSON.stringify(ROLE_PRESETS[role].permissions));
            renderRoleCards();
            renderPermissionTable();
        });
    });
}

// ---- Render Permission Table ----
function renderPermissionTable() {
    const tbody = document.getElementById('permissionBody');
    const rows = Object.values(PERMISSIONS).map(perm => {
        const isInboxChat = perm.key === 'inbox_chat';
        const viewChecked = currentPermissions[perm.key]?.view ? 'checked' : '';
        const useChecked = currentPermissions[perm.key]?.use ? 'checked' : '';

        return `
            <tr class="${isInboxChat ? 'highlight' : ''}" data-page="${perm.key}">
                <td>
                    <div class="page-info">
                        <div class="page-info-icon icon-${perm.icon}">
                            ${PAGE_ICONS[perm.icon] || ''}
                        </div>
                        <div class="page-info-text">
                            <span class="page-info-name">
                                ${perm.label}
                                ${isInboxChat ? '<span class="badge-new">Mới</span>' : ''}
                            </span>
                            <span class="page-info-desc">${PAGE_DESCRIPTIONS[perm.key] || ''}</span>
                        </div>
                    </div>
                </td>
                <td class="toggle-cell">
                    <label class="toggle">
                        <input type="checkbox" data-page="${perm.key}" data-action="view" ${viewChecked}>
                        <span class="toggle-slider"></span>
                    </label>
                </td>
                <td class="toggle-cell">
                    <label class="toggle">
                        <input type="checkbox" data-page="${perm.key}" data-action="use" ${useChecked}>
                        <span class="toggle-slider"></span>
                    </label>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = rows.join('');

    // Bind toggle events
    tbody.querySelectorAll('input[type="checkbox"]').forEach(input => {
        input.addEventListener('change', () => {
            const pageKey = input.dataset.page;
            const actionKey = input.dataset.action;

            if (!currentPermissions[pageKey]) {
                currentPermissions[pageKey] = { view: false, use: false };
            }
            currentPermissions[pageKey][actionKey] = input.checked;

            // If "use" is enabled, automatically enable "view"
            if (actionKey === 'use' && input.checked) {
                currentPermissions[pageKey].view = true;
                const viewToggle = tbody.querySelector(`input[data-page="${pageKey}"][data-action="view"]`);
                if (viewToggle) viewToggle.checked = true;
            }

            // If "view" is disabled, also disable "use"
            if (actionKey === 'view' && !input.checked) {
                currentPermissions[pageKey].use = false;
                const useToggle = tbody.querySelector(`input[data-page="${pageKey}"][data-action="use"]`);
                if (useToggle) useToggle.checked = false;
            }

            // Deselect role card since user customized
            selectedRole = null;
            renderRoleCards();
        });
    });
}

// ---- Show Toast ----
function showToast(message, isError) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMessage');
    toastMsg.textContent = message;
    toast.classList.toggle('error', !!isError);
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---- Button Handlers ----
document.getElementById('btnSave').addEventListener('click', () => {
    savePermissions(currentUserId, currentPermissions);
    showToast('Đã lưu quyền thành công!');
});

document.getElementById('btnResetAll').addEventListener('click', () => {
    currentPermissions = getDefaultPermissions();
    selectedRole = null;
    renderRoleCards();
    renderPermissionTable();
    showToast('Đã reset tất cả quyền!');
});

document.getElementById('btnCheckAll').addEventListener('click', () => {
    Object.keys(currentPermissions).forEach(key => {
        currentPermissions[key] = { view: true, use: true };
    });
    selectedRole = null;
    renderRoleCards();
    renderPermissionTable();
});

document.getElementById('btnUncheckAll').addEventListener('click', () => {
    Object.keys(currentPermissions).forEach(key => {
        currentPermissions[key] = { view: false, use: false };
    });
    selectedRole = null;
    renderRoleCards();
    renderPermissionTable();
});

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
    renderRoleCards();
    renderPermissionTable();
});
