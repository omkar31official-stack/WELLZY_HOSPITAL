// ============================================================
// WELLZY — Radiology & Lab Diagnostics Module
// Phase 8 Implementation
// ============================================================

const DiagnosticsModule = (() => {
  function render() {
    const tests = DemoData.diagnosticTests;

    return `
      <div class="dashboard-grid grid-cols-2" style="gap: var(--space-6); margin-bottom: var(--space-6);">
        <!-- Radiology Bottleneck Predictor -->
        <div class="panel" style="background:var(--bg-surface-overlay);border-color:var(--status-warning-border);">
          <div class="panel-header">
            <h2 class="panel-title">
              <i data-lucide="scan" style="color:var(--status-warning);"></i>
              AI Radiology Bottleneck Predictor
            </h2>
            <span class="badge badge-warning">High Load</span>
          </div>
          
          <div style="display:flex;align-items:center;justify-content:space-between;padding:var(--space-4);background:var(--bg-surface-raised);border-radius:var(--radius-lg);margin-bottom:var(--space-4);">
            <div>
              <div style="font-size:var(--text-sm);color:var(--text-secondary);">MRI Waiting Time</div>
              <div style="font-size:var(--text-xl);font-weight:bold;color:var(--text-primary);">Current: 1h 48m</div>
            </div>
            <i data-lucide="arrow-right" style="color:var(--text-muted);"></i>
            <div style="text-align:right;">
              <div style="font-size:var(--text-sm);color:var(--text-secondary);">Predicted (at 5 PM)</div>
              <div style="font-size:var(--text-xl);font-weight:bold;color:var(--status-critical);">3h 12m</div>
            </div>
          </div>
          
          <div class="insight-reason" style="margin-bottom:var(--space-4);">
            <div class="insight-reason-title"><i data-lucide="brain-circuit" style="width:14px;height:14px;display:inline-block;margin-bottom:-2px;"></i> AI Identifies Causes:</div>
            <ul class="insight-reason-list">
              <li>Machine utilization at 94% (Target: 85%)</li>
              <li>2 Technicians on scheduled leave today</li>
              <li>High influx of emergency cases in last 2 hours</li>
              <li>Clustered routine appointments between 2 PM–4 PM</li>
            </ul>
          </div>
          
          <div class="insight-recommendation">
            <div class="insight-recommendation-label">Optimization Recommendation</div>
            <div class="insight-recommendation-text">Rebalance MRI appointments. Move 4 routine scans to 6 PM–8 PM slot. Shift 1 available technician from CT to MRI.</div>
            <div style="display:flex;gap:var(--space-2);margin-top:var(--space-3);">
              <button class="btn btn-primary btn-sm" style="flex:1;">Apply Rebalancing</button>
            </div>
          </div>
        </div>

        <!-- Diagnostic Analytics -->
        <div class="panel" style="display:flex;flex-direction:column;">
          <div class="panel-header">
            <h2 class="panel-title">Department Utilization</h2>
          </div>
          
          <div style="flex:1;display:flex;flex-direction:column;gap:var(--space-3);">
            <div class="workload-bar">
              <div class="workload-name" style="width:100px;">MRI</div>
              <div class="workload-track"><div class="workload-fill overload" style="width: 94%"></div></div>
              <div class="workload-value overload">94%</div>
            </div>
            <div class="workload-bar">
              <div class="workload-name" style="width:100px;">CT Scan</div>
              <div class="workload-track"><div class="workload-fill high" style="width: 87%"></div></div>
              <div class="workload-value high">87%</div>
            </div>
            <div class="workload-bar">
              <div class="workload-name" style="width:100px;">Ultrasound</div>
              <div class="workload-track"><div class="workload-fill high" style="width: 81%"></div></div>
              <div class="workload-value high">81%</div>
            </div>
            <div class="workload-bar">
              <div class="workload-name" style="width:100px;">Lab (Blood)</div>
              <div class="workload-track"><div class="workload-fill normal" style="width: 78%"></div></div>
              <div class="workload-value normal">78%</div>
            </div>
            <div class="workload-bar">
              <div class="workload-name" style="width:100px;">X-Ray</div>
              <div class="workload-track"><div class="workload-fill normal" style="width: 72%"></div></div>
              <div class="workload-value normal">72%</div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Test Queue Table -->
      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Diagnostics Queue Analytics</h2>
        </div>
        
        <table class="data-table">
          <thead>
            <tr>
              <th>Modality</th>
              <th>Active Machines</th>
              <th>Pending Queue</th>
              <th>Current Avg Wait</th>
              <th>Predicted Peak Wait</th>
              <th>Utilization Status</th>
            </tr>
          </thead>
          <tbody>
            ${tests.map(t => `
              <tr>
                <td style="font-weight:600;color:var(--text-primary);">${t.type}</td>
                <td>${t.machines}</td>
                <td><span class="badge ${t.pending > 15 ? 'badge-warning' : 'badge-neutral'}">${t.pending} tests</span></td>
                <td><span style="color:${t.avgWait > 60 ? 'var(--status-critical)' : 'inherit'};">${Formatters.duration(t.avgWait)}</span></td>
                <td style="color:var(--text-tertiary);">${Formatters.duration(t.predicted)}</td>
                <td>
                  <div style="font-size:12px;color:${t.utilization > 90 ? 'var(--status-critical)' : 'var(--text-secondary)'}">${t.utilization}% Load</div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function afterRender() {}

  return { render, afterRender };
})();

window.DiagnosticsModule = DiagnosticsModule;

