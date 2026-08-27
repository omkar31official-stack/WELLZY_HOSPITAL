// ============================================================
// WELLZY — Revenue Intelligence Module
// ============================================================

const RevenueModule = (() => {
  function render() {
    const items = DemoData.leakageItems;
    const total = DemoData.totalLeakage;

    return `
      <div class="dashboard-grid grid-cols-4" style="margin-bottom: var(--space-6);">
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Identified Leakage</span>
            <div class="stat-card-icon" style="background:var(--status-critical-bg);color:var(--status-critical);"><i data-lucide="alert-triangle"></i></div>
          </div>
          <div class="stat-card-value" style="color:var(--status-critical);">${Formatters.rupee(total)}</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend down"><i data-lucide="alert-circle"></i> Uncaptured</span>
            <span>across 6 categories</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Recovered This Month</span>
            <div class="stat-card-icon" style="background:var(--status-success-bg);color:var(--status-success);"><i data-lucide="check-circle-2"></i></div>
          </div>
          <div class="stat-card-value" style="color:var(--status-success);">₹12.4L</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend up"><i data-lucide="trending-up"></i> +14.2%</span>
            <span>recovered post-audit</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Unbilled Pharmacy Items</span>
            <div class="stat-card-icon" style="background:var(--status-warning-bg);color:var(--status-warning);"><i data-lucide="pill"></i></div>
          </div>
          <div class="stat-card-value">12 Items</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend down"><i data-lucide="clock"></i> Pending sync</span>
            <span>from Ward Dispensing</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Billing Accuracy Score</span>
            <div class="stat-card-icon" style="background:var(--brand-primary-glow);color:var(--brand-primary);"><i data-lucide="award"></i></div>
          </div>
          <div class="stat-card-value">94.2%</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend up"><i data-lucide="trending-up"></i> High</span>
            <span>target >95%</span>
          </div>
        </div>
      </div>

      <div class="dashboard-grid grid-cols-3" style="gap: var(--space-6); margin-bottom: var(--space-6);">
        <!-- Active Revenue Leakage Radar -->
        <div class="grid-span-2 panel" style="background:var(--bg-surface-overlay);border-color:var(--brand-primary);box-shadow:var(--shadow-glow);">
          <div class="panel-header">
            <h2 class="panel-title">
              <i data-lucide="indian-rupee" style="color:var(--brand-primary-light);"></i>
              Active Revenue Leakage Audit Radar
            </h2>
            <span class="badge badge-critical">AI Audit Active</span>
          </div>

          <div style="font-size:var(--text-sm);color:var(--text-secondary);margin-bottom:var(--space-4);">
            Welsy AI continuously cross-references EHR clinical notes, ICU nursing charts, and diagnostic PACS logs against billing ledgers to pinpoint unbilled charges before patient discharge.
          </div>

          <table class="data-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Leakage Description</th>
                <th>Patients Affected</th>
                <th>Est. Unbilled Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(item => `
                <tr>
                  <td><span class="badge badge-neutral">${item.category}</span></td>
                  <td style="font-weight:600;color:var(--text-primary);">${item.desc}</td>
                  <td>${item.patients} patients</td>
                  <td style="font-weight:700;color:var(--status-critical);">${Formatters.rupee(item.amount)}</td>
                  <td>
                    <button class="btn btn-primary btn-sm" onclick="alert('Auto-correcting billing entry for ${item.category}')">Auto-Correct</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <!-- Right Side: AI Recovery Opportunities -->
        <div class="grid-span-1 panel">
          <div class="panel-header">
            <h2 class="panel-title">Revenue Recovery Action Plan</h2>
          </div>

          <div style="display:flex;flex-direction:column;gap:var(--space-4);">
            <div style="padding:var(--space-4);background:var(--bg-surface-raised);border-radius:var(--radius-md);border-left:3px solid var(--status-success);">
              <div style="font-weight:600;font-size:var(--text-sm);color:var(--text-primary);margin-bottom:4px;">1. Auto-Sync Pharmacy Logs</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-bottom:8px;">Automatically post 12 unbilled drug dispensations directly into final patient bills.</div>
              <button class="btn btn-secondary btn-sm" style="width:100%;">Sync 12 Dispensations</button>
            </div>

            <div style="padding:var(--space-4);background:var(--bg-surface-raised);border-radius:var(--radius-md);border-left:3px solid var(--status-warning);">
              <div style="font-weight:600;font-size:var(--text-sm);color:var(--text-primary);margin-bottom:4px;">2. Radiology Charge Verification</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-bottom:8px;">8 CT/MRI scans completed in PACS without matching billing order.</div>
              <button class="btn btn-secondary btn-sm" style="width:100%;">Reconcile 8 Scans</button>
            </div>

            <div style="padding:var(--space-4);background:var(--bg-surface-raised);border-radius:var(--radius-md);border-left:3px solid var(--brand-primary);">
              <div style="font-weight:600;font-size:var(--text-sm);color:var(--text-primary);margin-bottom:4px;">3. Procedure Code Optimization</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-bottom:8px;">Convert under-coded surgical procedures to full clinical tariff.</div>
              <button class="btn btn-secondary btn-sm" style="width:100%;">Apply Tariff Rules</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function afterRender() {}

  return { render, afterRender };
})();

window.RevenueModule = RevenueModule;

