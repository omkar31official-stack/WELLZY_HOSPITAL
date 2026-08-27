// ============================================================
// WELLZY — Nursing Workload Balancer Module
// Phase 7 Implementation
// ============================================================

const NursingModule = (() => {
  function render() {
    // Sort nurses by workload descending
    const nurses = [...DemoData.nurses].sort((a, b) => b.workload - a.workload);
    
    // Group by department/floor for some summary stats
    const overloadedCount = nurses.filter(n => n.workload > 115).length;
    
    return `
      <div class="dashboard-grid grid-cols-2" style="gap: var(--space-6); margin-bottom: var(--space-6);">
        <!-- Acuity Based Balancer -->
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">
              <i data-lucide="scale" style="color:var(--brand-secondary-light);"></i>
              Acuity-Based Workload Balancer
            </h2>
          </div>
          
          <div style="padding:var(--space-4);background:rgba(245, 158, 11, 0.05);border:1px solid var(--status-warning-border);border-radius:var(--radius-lg);margin-bottom:var(--space-6);">
            <div style="font-size:var(--text-xs);color:var(--status-warning);font-weight:600;text-transform:uppercase;margin-bottom:var(--space-1);">AI Rebalancing Alert — Ward 3A</div>
            <div style="font-size:var(--text-sm);color:var(--text-primary);margin-bottom:var(--space-3);">Significant workload disparity detected between nurses on the same floor.</div>
            
            <div style="display:flex;align-items:center;gap:var(--space-4);margin-bottom:var(--space-4);">
              <div style="flex:1;background:var(--bg-surface);padding:var(--space-3);border-radius:var(--radius-md);border:1px solid var(--border-primary);">
                <div style="font-weight:600;font-size:var(--text-sm);">Nurse A</div>
                <div style="color:var(--status-critical);font-weight:bold;font-size:var(--text-lg);">128% <span style="font-size:10px;font-weight:normal;color:var(--text-muted);">Workload</span></div>
                <div style="font-size:11px;color:var(--text-secondary);margin-top:4px;">5 Patients (High Acuity)</div>
              </div>
              <i data-lucide="arrow-right" style="color:var(--text-muted);"></i>
              <div style="flex:1;background:var(--bg-surface);padding:var(--space-3);border-radius:var(--radius-md);border:1px solid var(--border-primary);">
                <div style="font-weight:600;font-size:var(--text-sm);">Nurse C</div>
                <div style="color:var(--status-success);font-weight:bold;font-size:var(--text-lg);">71% <span style="font-size:10px;font-weight:normal;color:var(--text-muted);">Workload</span></div>
                <div style="font-size:11px;color:var(--text-secondary);margin-top:4px;">4 Patients (Stable)</div>
              </div>
            </div>
            
            <div style="font-size:var(--text-sm);margin-bottom:var(--space-3);">
              <span style="color:var(--brand-primary-light);">Recommendation:</span> Move 2 suitable patients (Bed 304, 305) from Nurse A to Nurse C.
            </div>
            
            <div style="display:flex;gap:var(--space-2);">
              <button class="btn btn-primary btn-sm">Accept & Reassign</button>
              <button class="btn btn-secondary btn-sm">Modify</button>
            </div>
          </div>
          
          <h3 style="font-size:var(--text-sm);font-weight:600;color:var(--text-secondary);margin-bottom:var(--space-3);">Calculation Factors</h3>
          <div style="display:flex;flex-wrap:wrap;gap:var(--space-2);">
            <span class="badge badge-neutral">Patient Count</span>
            <span class="badge badge-neutral">+ Patient Acuity</span>
            <span class="badge badge-neutral">+ Medication Schedules</span>
            <span class="badge badge-neutral">+ Vitals Frequency</span>
            <span class="badge badge-neutral">+ Isolation Status</span>
          </div>
        </div>

        <!-- Shift Analytics -->
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Shift Analytics</h2>
            <div class="tabs">
              <button class="tab active">Morning</button>
              <button class="tab">Afternoon</button>
              <button class="tab">Night</button>
            </div>
          </div>
          
          <div class="dashboard-grid grid-cols-2" style="gap:var(--space-4);margin-bottom:var(--space-6);">
            <div class="stat-card">
              <div class="stat-card-label">Nurses on Shift</div>
              <div class="stat-card-value">48</div>
            </div>
            <div class="stat-card" style="border-color:var(--status-warning-border);">
              <div class="stat-card-label">Overload Alerts</div>
              <div class="stat-card-value" style="color:var(--status-warning);">${overloadedCount}</div>
            </div>
          </div>
          
          <h3 style="font-size:var(--text-sm);font-weight:600;color:var(--text-secondary);margin-bottom:var(--space-3);">Floor-wise Workload</h3>
          <div style="display:flex;flex-direction:column;gap:var(--space-3);">
            <div class="workload-bar">
              <div class="workload-name">Floor 1 (Gen Med)</div>
              <div class="workload-track"><div class="workload-fill normal" style="width: 82%"></div></div>
              <div class="workload-value normal">82%</div>
            </div>
            <div class="workload-bar">
              <div class="workload-name">Floor 2 (Surg)</div>
              <div class="workload-track"><div class="workload-fill high" style="width: 95%"></div></div>
              <div class="workload-value high">95%</div>
            </div>
            <div class="workload-bar">
              <div class="workload-name">Floor 3 (ICU/Cardio)</div>
              <div class="workload-track"><div class="workload-fill overload" style="width: 112%"></div></div>
              <div class="workload-value overload">112%</div>
            </div>
            <div class="workload-bar">
              <div class="workload-name">Floor 4 (Neuro/Nephro)</div>
              <div class="workload-track"><div class="workload-fill normal" style="width: 78%"></div></div>
              <div class="workload-value normal">78%</div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Full Roster Table -->
      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Active Nursing Roster</h2>
          <div class="panel-actions">
            <button class="btn btn-secondary btn-sm"><i data-lucide="filter"></i> Filter</button>
          </div>
        </div>
        
        <table class="data-table">
          <thead>
            <tr>
              <th>Nurse Name</th>
              <th>Department / Floor</th>
              <th>Overall Workload</th>
              <th>Patients</th>
              <th>Acuity Score</th>
              <th>Tasks (Meds/Procedures)</th>
            </tr>
          </thead>
          <tbody>
            ${nurses.slice(0, 10).map(n => `
              <tr>
                <td>
                  <div style="font-weight:600;color:var(--text-primary);">${n.name}</div>
                  <div style="font-size:11px;color:var(--text-tertiary);">${n.id}</div>
                </td>
                <td>${n.departmentName} (Fl. ${n.floor})</td>
                <td>
                  <div style="display:flex;align-items:center;gap:var(--space-2);">
                    <div class="progress-bar" style="width:80px;">
                      <div class="progress-bar-fill ${n.workload > 115 ? 'critical' : (n.workload > 90 ? 'warning' : 'success')}" style="width:${Math.min(100, n.workload)}%"></div>
                    </div>
                    <span style="font-weight:600;font-size:12px;color:${n.workload > 115 ? 'var(--status-critical)' : 'inherit'};">${n.workload}%</span>
                  </div>
                </td>
                <td><span class="badge badge-neutral">${n.patientCount} Patients</span></td>
                <td><span style="color:${n.acuityScore > 20 ? 'var(--status-warning)' : 'inherit'};font-weight:500;">${n.acuityScore} pts</span></td>
                <td style="font-size:12px;">
                  ${n.medicationSchedules} Meds • ${n.procedures} Proc.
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

window.NursingModule = NursingModule;

