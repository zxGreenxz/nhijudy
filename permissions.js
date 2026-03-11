// ============================================
// NHI JUDY - Permission System
// Định nghĩa quyền cho các trang
// ============================================

// ---- Permission Keys ----
const PERMISSIONS = {
    // Quản lý đơn hàng
    ORDER_MANAGEMENT: {
        key: 'order_management',
        label: 'Quản Lý Đơn Hàng',
        icon: 'shopping-bag',
        actions: {
            VIEW: { key: 'view', label: 'Xem' },
            USE: { key: 'use', label: 'Sử dụng' }
        }
    },
    // Gán Sản Phẩm - STT
    PRODUCT_ASSIGN: {
        key: 'product_assign',
        label: 'Gán Sản Phẩm - STT',
        icon: 'link',
        actions: {
            VIEW: { key: 'view', label: 'Xem' },
            USE: { key: 'use', label: 'Sử dụng' }
        }
    },
    // Thống Kê
    STATISTICS: {
        key: 'statistics',
        label: 'Thống Kê',
        icon: 'bar-chart',
        actions: {
            VIEW: { key: 'view', label: 'Xem' },
            USE: { key: 'use', label: 'Sử dụng' }
        }
    },
    // Báo Cáo Tổng Hợp
    REPORT: {
        key: 'report',
        label: 'Báo Cáo Tổng Hợp',
        icon: 'file-text',
        actions: {
            VIEW: { key: 'view', label: 'Xem' },
            USE: { key: 'use', label: 'Sử dụng' }
        }
    },
    // Đơn Social
    SOCIAL_ORDER: {
        key: 'social_order',
        label: 'Đơn Social',
        icon: 'share-2',
        actions: {
            VIEW: { key: 'view', label: 'Xem' },
            USE: { key: 'use', label: 'Sử dụng' }
        }
    },
    // Bill Đã Xóa
    DELETED_BILL: {
        key: 'deleted_bill',
        label: 'Bill Đã Xóa',
        icon: 'trash-2',
        actions: {
            VIEW: { key: 'view', label: 'Xem' },
            USE: { key: 'use', label: 'Sử dụng' }
        }
    },
    // KPI - Hoa Hồng
    KPI_COMMISSION: {
        key: 'kpi_commission',
        label: 'KPI - Hoa Hồng',
        icon: 'users',
        actions: {
            VIEW: { key: 'view', label: 'Xem' },
            USE: { key: 'use', label: 'Sử dụng' }
        }
    },
    // Inbox Chat
    INBOX_CHAT: {
        key: 'inbox_chat',
        label: 'Inbox Chat',
        icon: 'message-circle',
        actions: {
            VIEW: { key: 'view', label: 'Xem' },
            USE: { key: 'use', label: 'Sử dụng' }
        }
    }
};

// ---- Default Permission Template (all denied) ----
function getDefaultPermissions() {
    const defaults = {};
    Object.values(PERMISSIONS).forEach(perm => {
        defaults[perm.key] = {};
        Object.values(perm.actions).forEach(action => {
            defaults[perm.key][action.key] = false;
        });
    });
    return defaults;
}

// ---- Role Presets ----
const ROLE_PRESETS = {
    admin: {
        label: 'Admin',
        description: 'Toàn quyền truy cập và sử dụng tất cả trang',
        permissions: (() => {
            const perms = {};
            Object.values(PERMISSIONS).forEach(perm => {
                perms[perm.key] = {};
                Object.values(perm.actions).forEach(action => {
                    perms[perm.key][action.key] = true;
                });
            });
            return perms;
        })()
    },
    manager: {
        label: 'Quản lý',
        description: 'Xem và sử dụng hầu hết các trang',
        permissions: (() => {
            const perms = getDefaultPermissions();
            // Manager can view and use most pages
            perms.order_management = { view: true, use: true };
            perms.product_assign = { view: true, use: true };
            perms.statistics = { view: true, use: true };
            perms.report = { view: true, use: false };
            perms.social_order = { view: true, use: true };
            perms.deleted_bill = { view: true, use: false };
            perms.kpi_commission = { view: true, use: false };
            perms.inbox_chat = { view: true, use: true };
            return perms;
        })()
    },
    staff: {
        label: 'Nhân viên',
        description: 'Quyền hạn cơ bản để xử lý đơn hàng',
        permissions: (() => {
            const perms = getDefaultPermissions();
            perms.order_management = { view: true, use: true };
            perms.social_order = { view: true, use: true };
            perms.inbox_chat = { view: true, use: true };
            return perms;
        })()
    },
    viewer: {
        label: 'Chỉ xem',
        description: 'Chỉ có quyền xem, không thao tác',
        permissions: (() => {
            const perms = getDefaultPermissions();
            Object.keys(perms).forEach(key => {
                perms[key].view = true;
                perms[key].use = false;
            });
            return perms;
        })()
    }
};

// ---- LocalStorage helpers ----
const STORAGE_KEY = 'nhijudy_permissions';

function savePermissions(userId, permissions) {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    all[userId] = permissions;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

function loadPermissions(userId) {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return all[userId] || getDefaultPermissions();
}

function checkPermission(userId, pageKey, actionKey) {
    const perms = loadPermissions(userId);
    return perms[pageKey] && perms[pageKey][actionKey] === true;
}
