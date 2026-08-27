// ============================================================
// WELLZY — Pharmacy Intelligence Module
// Phase 8 Implementation
// ============================================================

const PharmacyModule = (() => {
  function render() {
    const inventory = DemoData.pharmacyInventory;
    const criticalStock = inventory.filter(i => i.stockStatus() === 'critical');
    const lowStock = inventory.filter(i => i.stockStatus() === 'low');

    return `
      <div class="dashboard-grid grid-cols-4" style="gap: var(--space-4); margin-bottom: var(--space-6);">
        <div class="stat-card">
          <div class="stat-card-label">Total Stock Items</div>
          <div class="stat-card-value">${inventory.length}</div>
        </div>
        <div class="stat-card" style="border-color:var(--status-critical-border);">
          <div class="stat-card-label">Critical Shortages</div>
          <div class="stat-card-value" style="color:var(--status-critical);">${criticalStock.length}</div>
        </div>
        <div class="stat-card" style="border-color:var(--status-warning-border);">
          <div class="stat-card-label">Low Stock Alerts</div>
          <div class="stat-card-value" style="color:var(--status-warning);">${lowStock.length}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-label">Expiring < 30 Days</div>
          <div class="stat-card-value">${inventory.filter(i => i.expiryAlert).length}</div>
        </div>
      </div>

      <div class="dashboard-grid grid-cols-3" style="gap: var(--space-6); margin-bottom: var(--space-6);">
        <!-- Demand Prediction -->
        <div class="grid-span-2 panel" style="background:var(--bg-surface-overlay);border-color:var(--brand-primary);">
          <div class="panel-header">
            <h2 class="panel-title">
              <i data-lucide="line-chart" style="color:var(--brand-primary-light);"></i>
              AI Pharmacy Demand Prediction
            </h2>
            <select class="input" style="width:auto;padding:4px 8px;font-size:12px;">
              <option>Antibiotics (ICU)</option>
              <option>Cardiac Meds</option>
              <option>Analgesics</option>
            </select>
          </div>
          
          <div style="display:flex;gap:var(--space-6);align-items:center;padding:var(--space-4);background:rgba(59, 130, 246, 0.05);border:1px solid rgba(59, 130, 246, 0.2);border-radius:var(--radius-lg);">
            <div style="flex:1;">
              <div style="font-size:var(--text-lg);font-weight:600;color:var(--text-primary);margin-bottom:var(--space-2);">"ICU antibiotic demand expected to increase 23% next week."</div>
              <div style="font-size:var(--text-xs);color:var(--text-tertiary);margin-bottom:var(--space-3);">Based on historical usage, current admission trends, and scheduled surgeries.</div>
              <ul class="insight-reason-list" style="font-size:12px;">
                <li>+15% increase in respiratory admissions</li>
                <li>4 complex GI surgeries scheduled</li>
                <li>Current Meropenem stock below safety threshold</li>
              </ul>
            </div>
            <div style="width:160px;">
              <div style="background:var(--bg-surface);padding:var(--space-3);border-radius:var(--radius-md);border:1px solid var(--border-primary);margin-bottom:var(--space-2);">
                <div style="font-size:10px;color:var(--text-muted);text-transform:uppercase;">Predicted Demand (7 Days)</div>
                <div style="font-size:var(--text-xl);font-weight:bold;color:var(--brand-primary-light);">+23%</div>
              </div>
              <button class="btn btn-primary btn-sm" style="width:100%;">Auto-Reorder Items</button>
            </div>
          </div>
        </div>

        <!-- Value at Risk -->
        <div class="grid-span-1 panel">
          <div class="panel-header">
            <h2 class="panel-title">Inventory Value</h2>
          </div>
          
          <div style="text-align:center;margin-bottom:var(--space-4);">
            <div style="font-size:var(--text-sm);color:var(--text-secondary);">Total Value</div>
            <div style="font-size:var(--text-2xl);font-weight:bold;color:var(--text-primary);">${Formatters.rupee(12500000, true)}</div>
          </div>
          
          <h3 style="font-size:var(--text-xs);font-weight:600;color:var(--text-tertiary);text-transform:uppercase;margin-bottom:var(--space-2);">Value at Risk</h3>
          <div style="background:var(--bg-surface-raised);padding:var(--space-3);border-radius:var(--radius-md);margin-bottom:var(--space-2);display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:var(--text-sm);">Expiring Soon</span>
            <span style="font-weight:600;color:var(--status-warning);">${Formatters.rupee(450000, true)}</span>
          </div>
          <div style="background:var(--bg-surface-raised);padding:var(--space-3);border-radius:var(--radius-md);display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:var(--text-sm);">Overstocked</span>
            <span style="font-weight:600;color:var(--text-primary);">${Formatters.rupee(1200000, true)}</span>
          </div>
        </div>
      </div>

      <!-- Inventory Table -->
      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Inventory Intelligence (Top Items)</h2>
          <div class="panel-actions">
            <button class="btn btn-secondary btn-sm"><i data-lucide="filter"></i> Filter</button>
          </div>
        </div>
        
        <table class="data-table">
          <thead>
            <tr>
              <th>Item ID</th>
              <th>Medication Name</th>
              <th>Category</th>
              <th>Current Stock</th>
              <th>Safety Stock</th>
              <th>Predicted Demand (7d)</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${inventory.slice(0, 10).map(i => {
              const status = i.stockStatus();
              let stockColor = 'inherit';
              if (status === 'critical') stockColor = 'var(--status-critical)';
              if (status === 'low') stockColor = 'var(--status-warning)';
              
              return `
                <tr>
                  <td style="font-family:var(--font-mono);font-size:12px;">${i.id}</td>
                  <td style="font-weight:600;color:var(--text-primary);">${i.name}
                    ${i.expiryAlert ? ' <span class="badge badge-warning" style="font-size:9px;margin-left:4px;">Exp. Risk</span>' : ''}
                  </td>
                  <td>${i.category}</td>
                  <td>
                    <span style="color:${stockColor};font-weight:600;">${i.currentStock}</span>
                  </td>
                  <td style="color:var(--text-secondary);">${i.safetyStock}</td>
                  <td>
                    <div style="display:flex;align-items:center;gap:var(--space-2);">
                      <span style="font-weight:600;color:${i.predictedDemand > i.currentStock ? 'var(--status-critical)' : 'var(--text-primary)'}">${i.predictedDemand}</span>
                      ${i.predictedDemand > i.currentStock ? '<i data-lucide="trending-up" style="color:var(--status-critical);width:14px;height:14px;"></i>' : ''}
                    </div>
                  </td>
                  <td>
                    ${i.predictedDemand > i.currentStock 
                      ? `<button class="btn btn-primary btn-sm" data-tooltip="Reorder ${i.reorderQuantity} units">Reorder</button>`
                      : `<button class="btn btn-ghost btn-sm">Review</button>`
                    }
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function afterRender() {}

  return { render, afterRender };
})();

window.PharmacyModule = PharmacyModule;

