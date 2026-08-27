// ============================================================
// WELLZY — Settings Module
// Placeholder Implementation
// ============================================================

const SettingsModule = (() => {
  function render() {
    return `
      <div class="dashboard-grid grid-cols-4" style="gap: var(--space-6);">
        <!-- Settings Sidebar -->
        <div class="grid-span-1 panel" style="padding:var(--space-2);">
          <div style="padding:var(--space-3) var(--space-4);font-weight:600;color:var(--brand-primary-light);background:var(--bg-surface-raised);border-radius:var(--radius-md);margin-bottom:var(--space-1);">General Configuration</div>
          <div style="padding:var(--space-3) var(--space-4);color:var(--text-secondary);cursor:pointer;margin-bottom:var(--space-1);">User Roles & Access</div>
          <div style="padding:var(--space-3) var(--space-4);color:var(--text-secondary);cursor:pointer;margin-bottom:var(--space-1);">AI Thresholds</div>
          <div style="padding:var(--space-3) var(--space-4);color:var(--text-secondary);cursor:pointer;margin-bottom:var(--space-1);">Integration (HMS/EMR)</div>
          <div style="padding:var(--space-3) var(--space-4);color:var(--text-secondary);cursor:pointer;margin-bottom:var(--space-1);">Notifications</div>
        </div>
        
        <!-- Settings Content -->
        <div class="grid-span-3 panel">
          <div class="panel-header">
            <h2 class="panel-title">General Configuration</h2>
          </div>
          
          <div style="max-width:600px;">
            <div class="form-group" style="margin-bottom:var(--space-4);">
              <label class="form-label" style="display:block;margin-bottom:var(--space-2);font-weight:500;">Hospital Name</label>
              <input type="text" class="input" value="Wellzy Multi-Specialty Hospital (Demo)" readonly>
            </div>
            
            <div class="form-group" style="margin-bottom:var(--space-4);">
              <label class="form-label" style="display:block;margin-bottom:var(--space-2);font-weight:500;">Total Beds</label>
              <input type="number" class="input" value="400" readonly>
            </div>
            
            <div class="form-group" style="margin-bottom:var(--space-4);">
              <label class="form-label" style="display:block;margin-bottom:var(--space-2);font-weight:500;">Timezone</label>
              <input type="text" class="input" value="Asia/Kolkata (IST)" readonly>
            </div>
            
            <div style="margin-top:var(--space-6);padding:var(--space-4);background:var(--status-warning-bg);border:1px solid var(--status-warning-border);border-radius:var(--radius-md);">
              <div style="font-weight:600;color:var(--status-warning);margin-bottom:4px;">Configuration Locked</div>
              <div style="font-size:var(--text-sm);">Settings cannot be modified in the demo environment.</div>
            </div>
            
            <div style="margin-top:var(--space-6);">
              <button class="btn btn-secondary" onclick="sessionStorage.removeItem('wellzy_role'); window.location.reload();">Sign Out of Demo</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function afterRender() {}

  return { render, afterRender };
})();

window.SettingsModule = SettingsModule;

