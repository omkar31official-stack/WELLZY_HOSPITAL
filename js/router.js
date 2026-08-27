// ============================================================
// WELLZY — Client-Side Router
// Handles hash-based navigation and module loading
// ============================================================

const WellzyRouter = (() => {
  const routes = {
    'command-center': { name: 'AI Hospital Command Center', script: 'js/modules/command-center.js', module: 'CommandCenter' },
    'patients': { name: 'Patient Flow Intelligence', script: 'js/modules/patients.js', module: 'PatientsModule' },
    'opd': { name: 'OPD Queue Prediction', script: 'js/modules/opd.js', module: 'OPDModule' },
    'emergency': { name: 'Emergency Predictor', script: 'js/modules/emergency.js', module: 'EmergencyModule' },
    'beds': { name: 'Smart Bed & ICU Management', script: 'js/modules/beds-icu.js', module: 'BedsModule' },
    'ot': { name: 'OT Intelligence', script: 'js/modules/ot-management.js', module: 'OTModule' },
    'doctors': { name: 'Doctor Workload', script: 'js/modules/doctors.js', module: 'DoctorsModule' },
    'nursing': { name: 'Nursing Workload Balancer', script: 'js/modules/nursing.js', module: 'NursingModule' },
    'diagnostics': { name: 'Radiology & Lab Predictor', script: 'js/modules/diagnostics.js', module: 'DiagnosticsModule' },
    'pharmacy': { name: 'Pharmacy Demand Intelligence', script: 'js/modules/pharmacy.js', module: 'PharmacyModule' },
    'insurance': { name: 'Insurance & Claims AI', script: 'js/modules/insurance.js', module: 'InsuranceModule' },
    'revenue': { name: 'Revenue Intelligence', script: 'js/modules/revenue.js', module: 'RevenueModule' },
    'digital-twin': { name: 'Hospital Digital Twin', script: 'js/modules/digital-twin.js', module: 'DigitalTwinModule' },
    'knowledge-brain': { name: 'Hospital Knowledge Brain', script: 'js/modules/knowledge-brain.js', module: 'KnowledgeBrainModule' },
    'reports': { name: 'Hospital Efficiency Index', script: 'js/modules/reports.js', module: 'ReportsModule' },
    'settings': { name: 'System Settings', script: 'js/modules/settings.js', module: 'SettingsModule' }
  };

  const loadedScripts = new Set();
  let currentRoute = null;

  function init() {
    window.addEventListener('hashchange', handleHashChange);
    // Handle initial route if present
    if (window.location.hash) {
      handleHashChange();
    }
  }

  function navigate(path) {
    window.location.hash = path;
  }

  async function handleHashChange() {
    const path = window.location.hash.slice(1) || 'command-center';
    const route = routes[path];

    if (!route) {
      console.warn('Route not found:', path);
      return;
    }

    currentRoute = path;
    WellzyApp.updateActiveNav(path);

    // Show loading state
    const container = document.getElementById('main-content');
    container.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:50vh;gap:16px;">
        <div class="animate-spin" style="font-size:32px;color:var(--brand-primary);"><i data-lucide="loader-2"></i></div>
        <div style="color:var(--text-tertiary);">Loading ${route.name}...</div>
      </div>
    `;
    lucide.createIcons();

    try {
      await loadScript(route.script);
      
      // Delay slightly for smooth transition feel
      setTimeout(() => {
        if (currentRoute === path) {
          // Render Module
          if (window[route.module] && typeof window[route.module].render === 'function') {
            container.innerHTML = `
              <div class="page-header animate-fade-in">
                <h1 class="page-title">${route.name}</h1>
              </div>
              <div class="animate-fade-in-up">
                ${window[route.module].render()}
              </div>
            `;
            // Call post-render hook if exists (for charts, event listeners, etc)
            if (typeof window[route.module].afterRender === 'function') {
              window[route.module].afterRender();
            }
            lucide.createIcons();
          } else {
            container.innerHTML = `<div class="panel"><h3>Module Not Implemented Yet</h3><p>The ${route.name} module is scheduled for a future phase.</p></div>`;
          }
        }
      }, 300);

    } catch (err) {
      console.error('Failed to load module:', err);
      container.innerHTML = `<div class="panel" style="border-color:var(--status-critical);"><h3>Error Loading Module</h3><p>${err.message}</p></div>`;
    }
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (loadedScripts.has(src)) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => {
        loadedScripts.add(src);
        resolve();
      };
      script.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.body.appendChild(script);
    });
  }

  return {
    init,
    navigate
  };

})();
