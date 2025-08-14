// scripts.js

// Estado de la aplicación
const appState = {
    currentView: 'dashboard',
    currentUserRole: 'admin', // 'admin' o 'conductor'
    theme: 'light' // 'light' o 'dark'
};

// Inicialización de la aplicación
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    updateUIForRole();
    updateTheme();
    showView(appState.currentView);
});

// Inicializa todos los event listeners
function initializeEventListeners() {
    // Toggle sidebar en móvil
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }

    // Cerrar sidebar al hacer clic en el overlay
    const overlay = document.querySelector('.overlay');
    if (overlay) {
        overlay.addEventListener('click', closeSidebar);
    }

    // Navegación entre vistas
    const navItems = document.querySelectorAll('.nav-item[data-view]');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const view = this.getAttribute('data-view');
            navigateToView(view);
        });
    });

    // Dropdown de notificaciones
    const notificationButton = document.getElementById('notificationButton');
    if (notificationButton) {
        notificationButton.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleNotificationDropdown();
        });
    }

    // Dropdown de usuario
    const userButton = document.getElementById('userButton');
    if (userButton) {
        userButton.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleUserDropdown();
        });
    }

    // Cerrar dropdowns al hacer clic fuera
    document.addEventListener('click', function() {
        closeAllDropdowns();
    });

    // Botón de cierre de sesión
    const logoutButton = document.getElementById('logoutButton');
    if (logoutButton) {
        logoutButton.addEventListener('click', function(e) {
            e.preventDefault();
            // Aquí iría la lógica de cierre de sesión
            alert('Funcionalidad de cierre de sesión no implementada en este ejemplo.');
        });
    }

    // Toggle de tema
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Toggle de rol
    const roleToggle = document.getElementById('roleToggle');
    if (roleToggle) {
        roleToggle.addEventListener('click', toggleUserRole);
    }
}

// Funciones de navegación y vistas
function navigateToView(view) {
    appState.currentView = view;
    showView(view);
    updateActiveNavItem(view);
    closeSidebar();
}

function showView(viewId) {
    // Ocultar todas las vistas
    const views = document.querySelectorAll('.view-content');
    views.forEach(view => {
        view.classList.add('hidden');
    });

    // Mostrar la vista seleccionada
    const targetView = document.getElementById(`${viewId}-view`);
    if (targetView) {
        targetView.classList.remove('hidden');
    }

    // Actualizar título de la página
    const titleElement = document.getElementById('currentPageTitle');
    const activeNavItem = document.querySelector(`.nav-item[data-view="${viewId}"]`);
    if (titleElement && activeNavItem) {
        titleElement.textContent = activeNavItem.textContent.trim();
    }
}

function updateActiveNavItem(view) {
    // Remover clase activa de todos los items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active-nav-item');
        item.classList.add('nav-item');
        // Remover transformación
        item.style.transform = '';
    });

    // Agregar clase activa al item correspondiente
    const activeItem = document.querySelector(`.nav-item[data-view="${view}"]`);
    if (activeItem) {
        activeItem.classList.remove('nav-item');
        activeItem.classList.add('active-nav-item');
        // Aplicar transformación
        activeItem.style.transform = 'translateX(4px)';
    }
}

// Funciones de UI y dropdowns
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.overlay');
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

function closeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.overlay');
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
}

function toggleNotificationDropdown() {
    const dropdown = document.getElementById('notificationDropdown');
    const badge = document.getElementById('notificationBadge');
    
    dropdown.classList.toggle('active');
    
    // Ocultar el badge cuando se abre el dropdown
    if (dropdown.classList.contains('active') && badge) {
        badge.style.display = 'none';
    }
    
    // Cerrar otro dropdown si está abierto
    const userDropdown = document.getElementById('userDropdown');
    if (userDropdown && userDropdown.classList.contains('active')) {
        userDropdown.classList.remove('active');
    }
}

function toggleUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.classList.toggle('active');
    
    // Cerrar otro dropdown si está abierto
    const notificationDropdown = document.getElementById('notificationDropdown');
    if (notificationDropdown && notificationDropdown.classList.contains('active')) {
        notificationDropdown.classList.remove('active');
        // Mostrar badge otra vez
        const badge = document.getElementById('notificationBadge');
        if (badge) {
            badge.style.display = '';
        }
    }
}

function closeAllDropdowns() {
    const notificationDropdown = document.getElementById('notificationDropdown');
    const userDropdown = document.getElementById('userDropdown');
    
    if (notificationDropdown && notificationDropdown.classList.contains('active')) {
        notificationDropdown.classList.remove('active');
        // Mostrar badge otra vez
        const badge = document.getElementById('notificationBadge');
        if (badge) {
            badge.style.display = '';
        }
    }
    
    if (userDropdown && userDropdown.classList.contains('active')) {
        userDropdown.classList.remove('active');
    }
}

// Funciones de tema y rol
function toggleTheme() {
    appState.theme = appState.theme === 'light' ? 'dark' : 'light';
    updateTheme();
}

function updateTheme() {
    if (appState.theme === 'dark') {
        document.body.classList.add('theme-dark');
    } else {
        document.body.classList.remove('theme-dark');
    }
}

function toggleUserRole() {
    appState.currentUserRole = appState.currentUserRole === 'admin' ? 'conductor' : 'admin';
    updateUIForRole();
}

function updateUIForRole() {
    if (appState.currentUserRole === 'conductor') {
        document.body.classList.add('conductor-view');
        // Para conductor, mostrar solo Dashboard y Mi Cuenta
        showView('dashboard');
        updateActiveNavItem('dashboard');
    } else {
        document.body.classList.remove('conductor-view');
        // Para admin, mostrar el dashboard por defecto si estamos en una vista no permitida
        if (appState.currentView === 'mi-vehiculo' || appState.currentView === 'mi-cuenta') {
            navigateToView('dashboard');
        }
    }
}