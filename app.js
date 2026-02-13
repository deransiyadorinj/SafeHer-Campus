// SafeHer Campus - Simple Static Logic

// -- State Management --
const state = {
    user: JSON.parse(localStorage.getItem('safeher_user')) || null,
    incidents: JSON.parse(localStorage.getItem('safeher_incidents')) || getDummyIncidents()
};

function getDummyIncidents() {
    return [
        { id: 1024, type: 'Harassment', description: 'Verbal harassment near library.', date: '2023-10-24T10:00', status: 'Pending', location: 'Library Area', reporter: 'Anonymous' },
        { id: 1023, type: 'Bullying', description: 'Group of students teasing juniors.', date: '2023-10-23T14:30', status: 'Resolved', location: 'Canteen', reporter: 'Jane Doe' }
    ];
}

// -- Initialization --
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    updateUI();
    renderNav();
    navigateTo(state.user ? (state.user.role === 'admin' ? 'admin' : 'dashboard') : 'home');
});

// -- Navigation --
function navigateTo(pageId) {
    if ((pageId === 'dashboard' || pageId === 'report') && !state.user) {
        alert("Please login first.");
        pageId = 'login';
    }
    if (pageId === 'admin' && (!state.user || state.user.role !== 'admin')) {
        alert("Access Denied.");
        pageId = 'home';
    }

    // Hide all sections
    document.querySelectorAll('.page-section').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.page-section').forEach(el => el.classList.remove('active'));

    // Show target section
    const target = document.getElementById(pageId);
    if (target) {
        target.classList.remove('hidden');
        target.classList.add('active');
    }

    // Refresh data/content
    if (pageId === 'dashboard') renderUserDashboard();
    if (pageId === 'admin') renderAdminDashboard();
    if (pageId === 'actions') updateActionsContent();

    // Update active nav link
    updateNavActive(pageId);
    if (window.innerWidth <= 768) {
        document.getElementById('mobile-menu').classList.remove('open');
    }
}

function updateNavActive(pageId) {
    document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
    const link = document.querySelector(`.nav-link[onclick="navigateTo('${pageId}')"]`);
    if (link) link.classList.add('active');
}

function toggleMobileMenu() {
    document.getElementById('mobile-menu').classList.toggle('open');
}

// -- Authentication --
function showLoginForm(role) {
    document.getElementById('login-role-selection').classList.add('hidden');
    document.getElementById('login-title').innerText = `${role.charAt(0).toUpperCase() + role.slice(1)} Login`;
    document.getElementById('login-subtitle').innerText = role === 'student' ? 'Enter ID and Email' : 'Enter Teacher ID and Email';

    if (role === 'student') {
        document.getElementById('student-login-form').classList.remove('hidden');
    } else {
        document.getElementById('staff-login-form').classList.remove('hidden');
    }
}

function backToRoles() {
    document.getElementById('login-role-selection').classList.remove('hidden');
    document.getElementById('student-login-form').classList.add('hidden');
    document.getElementById('staff-login-form').classList.add('hidden');
    document.getElementById('login-title').innerText = "Welcome Back";
    document.getElementById('login-subtitle').innerText = "Select your role to continue";
}

function handleLogin(e, role) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userId = role === 'student' ? formData.get('student_id') : formData.get('teacher_id');
    const userEmail = role === 'student' ? formData.get('student_email') : formData.get('staff_email');

    const user = {
        role: role,
        name: role === 'student' ? 'Student User' : 'Staff User',
        id: userId,
        email: userEmail
    };

    state.user = user;
    localStorage.setItem('safeher_user', JSON.stringify(user));
    updateUI();
    navigateTo('dashboard');
}

function login(role) {
    // This now only handles Admin (direct access from small link) or quick bypass
    if (role === 'admin') {
        const password = prompt("Enter Admin Password:");
        if (password !== 'dorin') {
            alert("Access Denied: Incorrect Password");
            return;
        }
    }

    const user = {
        role: role,
        name: role === 'admin' ? 'Admin User' : (role === 'student' ? 'Student User' : 'Staff User'),
        id: role === 'admin' ? 'ADM001' : 'STU123'
    };
    state.user = user;
    localStorage.setItem('safeher_user', JSON.stringify(user));
    updateUI();
    navigateTo(role === 'admin' ? 'admin' : 'dashboard');
}

function logout() {
    state.user = null;
    localStorage.removeItem('safeher_user');
    updateUI();
    navigateTo('home');
}

function updateUI() {
    renderNav();
}

function renderNav() {
    const navLinksContainer = document.getElementById('nav-links');
    const mobileMenuContainer = document.getElementById('mobile-menu');

    let linksHtml = `
        <a class="nav-link" onclick="navigateTo('home')">Home</a>
        <a class="nav-link" onclick="navigateTo('report')">Report Incident</a>
        <a class="nav-link" onclick="navigateTo('actions')">Actions & Support</a>
        <a class="nav-link" onclick="navigateTo('punishment')">Policies</a>
    `;

    if (state.user) {
        if (state.user.role === 'admin') {
            linksHtml += `<a class="nav-link" onclick="navigateTo('admin')">Admin</a>`;
        } else {
            linksHtml += `<a class="nav-link" onclick="navigateTo('dashboard')">My Dashboard</a>`;
        }
    }

    // Desktop
    if (state.user) {
        const authHtml = `<button class="btn btn-outline" onclick="logout()">Logout</button>`;
        navLinksContainer.innerHTML = linksHtml + authHtml;
    } else {
        const loginBtn = `<a class="btn btn-sm btn-outline" onclick="navigateTo('login')">Login</a>`;
        navLinksContainer.innerHTML = linksHtml + loginBtn;
    }

    // Mobile
    mobileMenuContainer.innerHTML = linksHtml;
    if (state.user) {
        mobileMenuContainer.innerHTML += `<button class="nav-link" onclick="logout()">Logout</button>`;
    } else {
        mobileMenuContainer.innerHTML += `<a class="nav-link" onclick="navigateTo('login')">Login</a>`;
    }
}

// -- Reporting --
let isAnonymous = false;
function toggleAnonymous() {
    isAnonymous = !isAnonymous;
    const btn = document.getElementById('anon-toggle');
    const text = document.getElementById('anon-text');
    const icon = document.getElementById('eye-icon');
    const fields = document.getElementById('personal-fields');

    if (isAnonymous) {
        btn.style.background = 'var(--color-primary)';
        btn.querySelector('.toggle-circle').style.transform = 'translateX(24px)';
        text.innerText = "Reporting Anonymously";
        icon.setAttribute('data-lucide', 'eye-off');
        fields.classList.add('hidden');
        fields.querySelectorAll('input').forEach(i => i.required = false);
    } else {
        btn.style.background = '#ccc';
        btn.querySelector('.toggle-circle').style.transform = 'translateX(0)';
        text.innerText = "Standard Reporting";
        icon.setAttribute('data-lucide', 'eye');
        fields.classList.remove('hidden');
        fields.querySelectorAll('input').forEach(i => i.required = true);
    }
    lucide.createIcons();
}

const motivationalQuotes = [
    "You are brave for speaking up. We are here for you.",
    "Your voice matters. Justice will be served.",
    "Safety is your right. We will ensure it.",
    "Strength doesn't come from what you can do. It comes from overcoming the things you once thought you couldn't.",
    "You are not alone. This community stands with you."
];

function handleReportSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    const newIncident = {
        id: Math.floor(Math.random() * 10000),
        type: formData.get('type'),
        department: formData.get('department'),
        date: formData.get('date'),
        description: formData.get('description'),
        location: formData.get('location'),
        reporter: isAnonymous ? 'Anonymous' : formData.get('name'),
        reporterEmail: state.user ? state.user.email : 'guest', // Save reporter email
        status: 'Pending'
    };

    state.incidents.unshift(newIncident);
    localStorage.setItem('safeher_incidents', JSON.stringify(state.incidents));

    alert("Successfully Submitted");

    e.target.reset();
    isAnonymous = false;
    navigateTo('actions'); // Navigate to the actions page instead of dashboard
}

function updateActionsContent() {
    const display = document.getElementById('motivational-quote-display');
    if (display) {
        const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
        display.innerText = `"${randomQuote}"`;
    }
}

// -- Dashboards --
function renderUserDashboard() {
    const container = document.getElementById('user-reports-list');

    // Filter incidents by the logged-in user's email
    const userReports = state.incidents.filter(inc => inc.reporterEmail === state.user.email);

    if (userReports.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding:3rem; opacity:0.6;">
                <i data-lucide="inbox" size="48"></i>
                <p style="margin-top:1rem;">No reports found for ${state.user.email}.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    container.innerHTML = userReports.map(inc => `
        <div class="report-card">
            <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem; color:#666; font-size:0.9rem;">
                <span>#${inc.id}</span>
                <span>${new Date(inc.date).toLocaleDateString()}</span>
            </div>
            <h3>${inc.type}</h3>
            <p>${inc.description}</p>
            <p><small>Location: ${inc.location}</small></p>
            <div style="margin-top:1rem; padding-top:1rem; border-top:1px solid #eee; display:flex; justify-content:space-between; align-items:center;">
                <span class="status-badge" style="color:${getStatusColor(inc.status)}">${inc.status}</span>
            </div>
        </div>
    `).join('');
}

function renderAdminDashboard() {
    const total = state.incidents.length;
    const pending = state.incidents.filter(i => i.status === 'Pending').length;
    const resolved = state.incidents.filter(i => i.status === 'Resolved').length;

    document.getElementById('admin-stats').innerHTML = `
        <div class="stat-card"><h3>${pending}</h3><p>Pending</p></div>
        <div class="stat-card"><h3>${resolved}</h3><p>Resolved</p></div>
        <div class="stat-card"><h3>${total}</h3><p>Total</p></div>
    `;

    const tableBody = document.getElementById('admin-reports-table');
    tableBody.innerHTML = state.incidents.map(inc => `
        <tr>
            <td>#${inc.id}</td>
            <td>${inc.type}</td>
            <td>${new Date(inc.date).toLocaleDateString()}</td>
            <td>${inc.location}</td>
            <td><span class="status-badge">${inc.status}</span></td>
            <td>
                <button class="btn-outline" style="color:#333; border-color:#ccc;" onclick="cycleStatus(${inc.id})">
                    ${getActionLabel(inc.status)}
                </button>
            </td>
        </tr>
    `).join('');
}

function cycleStatus(id) {
    const inc = state.incidents.find(i => i.id === id);
    if (inc) {
        if (inc.status === 'Pending') inc.status = 'In Progress';
        else if (inc.status === 'In Progress') inc.status = 'Resolved';
        else inc.status = 'Pending';

        localStorage.setItem('safeher_incidents', JSON.stringify(state.incidents));
        renderAdminDashboard();
    }
}

function getStatusColor(status) {
    if (status === 'Resolved') return 'green';
    if (status === 'Pending') return 'orange';
    return 'blue';
}

function getActionLabel(status) {
    if (status === 'Pending') return 'Start Investigation';
    if (status === 'In Progress') return 'Mark Resolved';
    return 'Re-open';
}
