// ============================================================
// WELLZY — OPD Queue & Prediction Module
// Phase 8 Implementation
// ============================================================

const OPDModule = (() => {
  function render() {
    const queue = DemoData.opdQueue;
    const appointments = DemoData.appointments;

    return `
      <div class="dashboard-grid grid-cols-2" style="gap: var(--space-6); margin-bottom: var(--space-6);">
        <!-- OPD Predictor -->
        <div class="panel" style="background:var(--bg-surface-overlay);border-color:var(--brand-secondary-light);">
          <div class="panel-header">
            <h2 class="panel-title">
              <i data-lucide="users" style="color:var(--brand-secondary-light);"></i>
              AI Queue Predictor
            </h2>
          </div>
          
          <div class="dashboard-grid grid-cols-2" style="gap:var(--space-4);margin-bottom:var(--space-4);">
            <div class="stat-card">
              <div class="stat-card-label">Current Queue</div>
              <div class="stat-card-value">${queue.currentQueue}</div>
              <div class="stat-card-sub">Wait: ${queue.expectedWait}m</div>
            </div>
            <div class="stat-card" style="border-color:var(--status-warning-border);">
              <div class="stat-card-label">Predicted Peak</div>
              <div class="stat-card-value" style="color:var(--status-warning);">${queue.peakQueue}</div>
              <div class="stat-card-sub">At ${queue.predictedPeak}</div>
            </div>
          </div>
          
          <div class="insight-reason" style="margin-bottom:0;">
            <div class="insight-reason-title"><i data-lucide="clock" style="width:14px;height:14px;display:inline-block;margin-bottom:-2px;"></i> AI Recommendation:</div>
            <div style="font-size:var(--text-sm);color:var(--text-primary);margin-top:var(--space-1);margin-bottom:var(--space-3);">High queue volume expected in Cardiology at 5:30 PM. To prevent wait times exceeding 60m:</div>
            <ul class="insight-reason-list" style="margin-bottom:var(--space-3);">
              <li>Deploy 1 float nurse to Cardiology OPD</li>
              <li>Pre-allocate 3 additional ECG machines</li>
              <li>Activate dynamic tele-consult option for 4 follow-up patients</li>
            </ul>
            <button class="btn btn-secondary btn-sm" style="width:100%;">Apply Optimization</button>
          </div>
        </div>

        <!-- No-Show Intelligence -->
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Appointment No-Show Intelligence</h2>
          </div>
          
          <div style="text-align:center;margin-bottom:var(--space-4);">
            <div style="font-size:var(--text-sm);color:var(--text-secondary);">Predicted No-Show Rate (Today)</div>
            <div style="font-size:var(--text-3xl);font-weight:bold;color:var(--text-primary);">14.2%</div>
            <div style="font-size:var(--text-xs);color:var(--text-tertiary);">Historical Avg: 18.5%</div>
          </div>
          
          <h3 style="font-size:var(--text-xs);font-weight:600;color:var(--text-tertiary);text-transform:uppercase;margin-bottom:var(--space-2);">High-Risk Appointments (Next 2 Hours)</h3>
          
          <div style="display:flex;flex-direction:column;gap:var(--space-2);">
            ${appointments.filter(a => a.noShowProbability > 60).slice(0, 3).map(a => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:var(--space-3);background:var(--bg-surface-raised);border-radius:var(--radius-md);">
                <div>
                  <div style="font-size:var(--text-sm);font-weight:600;">${a.patientName}</div>
                  <div style="font-size:11px;color:var(--text-secondary);">${a.time} • ${a.doctor}</div>
                </div>
                <div style="text-align:right;">
                  <div style="font-size:12px;color:var(--status-critical);font-weight:600;">${a.noShowProbability}% Risk</div>
                  <button class="btn btn-ghost btn-sm" style="font-size:10px;padding:2px 6px;">Send Reminder</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Department Queues -->
      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Department Live Queues</h2>
        </div>
        
        <table class="data-table">
          <thead>
            <tr>
              <th>Department</th>
              <th>Active Doctors</th>
              <th>Current Queue</th>
              <th>Avg Wait Time</th>
              <th>Predicted Wait Trend</th>
            </tr>
          </thead>
          <tbody>
            ${queue.byDepartment.map(d => `
              <tr>
                <td style="font-weight:600;color:var(--text-primary);">${d.department}</td>
                <td>${d.doctors}</td>
                <td><span class="badge ${d.queue > 10 ? 'badge-warning' : 'badge-neutral'}">${d.queue} Waiting</span></td>
                <td><span style="color:${d.avgWait > 45 ? 'var(--status-critical)' : 'inherit'};">${d.avgWait} mins</span></td>
                <td>
                  ${d.avgWait > 45 
                    ? '<i data-lucide="trending-up" style="color:var(--status-critical);width:16px;height:16px;"></i> <span style="font-size:11px;color:var(--status-critical);">Increasing</span>'
                    : '<i data-lucide="trending-down" style="color:var(--status-success);width:16px;height:16px;"></i> <span style="font-size:11px;color:var(--status-success);">Stable</span>'
                  }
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

window.OPDModule = OPDModule;

