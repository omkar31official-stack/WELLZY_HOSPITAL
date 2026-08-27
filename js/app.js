// ============================================================
// WELLZY — Core Application Logic
// Handles login, state, sidebar rendering, and global UI
// ============================================================

const WellzyApp = (() => {
  let currentUser = null;
  let isSidebarCollapsed = false;

  // Sidebar Configuration
  const sidebarMenu = [
    { id: 'command-center', label: 'Command Center', icon: 'layout-dashboard', roles: ['admin', 'doctor', 'nurse', 'billing'] },
    { section: 'Clinical Operations' },
    { id: 'patients', label: 'Patient Flow', icon: 'users', roles: ['admin', 'doctor', 'nurse'] },
    { id: 'opd', label: 'OPD Queue', icon: 'clock', roles: ['admin', 'doctor'] },
    { id: 'emergency', label: 'Emergency', icon: 'ambulance', roles: ['admin', 'doctor', 'nurse'], badge: '18' },
    { id: 'beds', label: 'Beds & ICU', icon: 'bed-double', roles: ['admin', 'doctor', 'nurse'] },
    { id: 'ot', label: 'OT Management', icon: 'activity', roles: ['admin', 'doctor'] },
    { section: 'Workforce & Diagnostics' },
    { id: 'doctors', label: 'Doctors', icon: 'stethoscope', roles: ['admin'] },
    { id: 'nursing', label: 'Nursing', icon: 'clipboard-list', roles: ['admin', 'nurse'] },
    { id: 'diagnostics', label: 'Diagnostics', icon: 'microscope', roles: ['admin', 'doctor'] },
    { id: 'pharmacy', label: 'Pharmacy', icon: 'pill', roles: ['admin', 'doctor', 'nurse'] },
    { section: 'Finance & Analytics' },
    { id: 'insurance', label: 'Insurance & Claims', icon: 'shield-check', roles: ['admin', 'billing'] },
    { id: 'revenue', label: 'Revenue Intelligence', icon: 'indian-rupee', roles: ['admin', 'billing'] },
    { id: 'reports', label: 'Reports', icon: 'bar-chart-2', roles: ['admin', 'billing'] },
    { section: 'Intelligence Layer' },
    { id: 'digital-twin', label: 'Digital Twin', icon: 'monitor-play', roles: ['admin'] },
    { id: 'knowledge-brain', label: 'Knowledge Brain', icon: 'brain-circuit', roles: ['admin', 'doctor', 'nurse', 'billing'] },
    { section: 'System' },
    { id: 'settings', label: 'Settings', icon: 'settings', roles: ['admin', 'doctor', 'nurse', 'billing'] }
  ];

  // Users Mock
  const users = {
    admin: { name: 'Dr. Administrator', role: 'Hospital Administrator', initials: 'AD' },
    doctor: { name: 'Dr. Rajesh Sharma', role: 'Senior Consultant', initials: 'RS' },
    nurse: { name: 'Nurse Bhavana', role: 'Head Nurse', initials: 'NB' },
    billing: { name: 'Finance Lead', role: 'Revenue Cycle Manager', initials: 'FL' }
  };

  function init() {
    // Render Logos
    document.getElementById('login-logo').innerHTML = WellzyLogo.render('full', 'xl');
    document.getElementById('sidebar-logo').innerHTML = WellzyLogo.render('full', 'sm');

    setupLogin();
    setupSidebarToggle();
    setupCopilotToggle();
    lucide.createIcons();
    
    // Check if already logged in via session storage
    const savedRole = sessionStorage.getItem('wellzy_role');
    if (savedRole && users[savedRole]) {
      login(savedRole);
    }
  }

  function setupLogin() {
    const roles = document.querySelectorAll('.role-option');
    let selectedRole = 'admin';

    roles.forEach(role => {
      role.addEventListener('click', (e) => {
        roles.forEach(r => r.classList.remove('active'));
        const target = e.currentTarget;
        target.classList.add('active');
        selectedRole = target.dataset.role;
      });
    });

    document.getElementById('login-btn').addEventListener('click', () => {
      login(selectedRole);
    });
  }

  function login(roleKey) {
    currentUser = users[roleKey];
    sessionStorage.setItem('wellzy_role', roleKey);
    
    // Switch Views
    document.getElementById('login').style.display = 'none';
    document.getElementById('app').style.display = 'flex';

    // Update UI
    document.getElementById('user-name').textContent = currentUser.name;
    document.getElementById('user-role').textContent = currentUser.role;
    document.getElementById('user-avatar').textContent = currentUser.initials;
    document.getElementById('greeting-time').textContent = Formatters.greeting() + ',';
    document.getElementById('greeting-name').textContent = currentUser.role;

    renderSidebar(roleKey);
    
    // Initialize Router
    if (typeof WellzyRouter !== 'undefined') {
      WellzyRouter.init();
      // If no hash, go to command center
      if (!window.location.hash) {
        WellzyRouter.navigate('command-center');
      } else {
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      }
    }
  }

  function renderSidebar(role) {
    const nav = document.getElementById('sidebar-nav');
    let html = '';

    sidebarMenu.forEach(item => {
      if (item.section) {
        html += `<div class="sidebar-section">
                   <div class="sidebar-section-label">${item.section}</div>
                 </div>`;
      } else if (item.roles.includes(role)) {
        const badgeHTML = item.badge ? `<span class="sidebar-item-badge">${item.badge}</span>` : '';
        html += `<div class="sidebar-item" data-route="${item.id}" onclick="WellzyRouter.navigate('${item.id}')">
                   <div class="sidebar-item-icon"><i data-lucide="${item.icon}"></i></div>
                   <div class="sidebar-item-text">${item.label}</div>
                   ${badgeHTML}
                 </div>`;
      }
    });

    nav.innerHTML = html;
    lucide.createIcons();
  }

  function updateActiveNav(route) {
    document.querySelectorAll('.sidebar-item').forEach(el => {
      if (el.dataset.route === route) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });
  }

  function setupSidebarToggle() {
    const toggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    
    toggle.addEventListener('click', () => {
      if (window.innerWidth <= 1024) {
        sidebar.classList.toggle('mobile-open');
      } else {
        isSidebarCollapsed = !isSidebarCollapsed;
        sidebar.classList.toggle('collapsed', isSidebarCollapsed);
        
        // Update logo based on state
        const logoContainer = document.getElementById('sidebar-logo');
        if (isSidebarCollapsed) {
          logoContainer.innerHTML = WellzyLogo.render('icon', 'sm');
        } else {
          logoContainer.innerHTML = WellzyLogo.render('full', 'sm');
        }
      }
    });
  }

  function setupCopilotToggle() {
    const fab = document.getElementById('copilot-toggle');
    const panel = document.getElementById('copilot-panel');
    let isOpen = false;

    fab.addEventListener('click', () => {
      isOpen = !isOpen;
      if (isOpen) {
        panel.style.display = 'flex';
        fab.innerHTML = '<i data-lucide="x"></i>';
        // Initialize Copilot UI if empty
        if (!panel.innerHTML.trim()) {
          renderCopilotUI();
        }
      } else {
        panel.style.display = 'none';
        fab.innerHTML = '<i data-lucide="sparkles"></i>';
      }
      lucide.createIcons();
    });
  }

  function renderCopilotUI() {
    const panel = document.getElementById('copilot-panel');
    panel.innerHTML = `
      <div class="copilot-header">
        <div class="copilot-title">
          <i data-lucide="sparkles" style="color:var(--brand-primary-light);"></i>
          Welsy AI Copilot
        </div>
        <button class="navbar-icon-btn btn-sm" onclick="document.getElementById('copilot-toggle').click()">
          <i data-lucide="minimize-2"></i>
        </button>
      </div>
      <div class="copilot-messages" id="copilot-messages">
        <div class="copilot-message ai">
          Hello ${currentUser ? currentUser.name : ''}. I'm Welsy, your AI hospital assistant. I'm connected to the hospital's live data streams. How can I help you manage operations today?
        </div>
      </div>
      <div class="copilot-suggestions">
        <div class="copilot-suggestion">Why is ICU occupancy high?</div>
        <div class="copilot-suggestion">Show revenue leakage</div>
        <div class="copilot-suggestion">Simulate 30 emergencies</div>
      </div>
      <div class="copilot-input-area">
        <input type="text" class="input copilot-input" placeholder="Ask Welsy anything...">
        <button class="btn btn-primary btn-icon"><i data-lucide="send"></i></button>
      </div>
    `;
    lucide.createIcons();
  }

  // Global Status Update Helper
  function updateGlobalStatus(status, text) {
    const el = document.getElementById('global-status');
    el.className = `navbar-status ${status}`;
    el.innerHTML = `<div class="status-dot status-dot-${status}"></div><span>${text}</span>`;
  }

  return {
    init,
    updateActiveNav,
    updateGlobalStatus
  };

})();

window.WellzyApp = WellzyApp;

