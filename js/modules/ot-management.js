// ============================================================
// WELLZY — OT Management & Intelligence Module
// Phase 8 Implementation
// ============================================================

const OTModule = (() => {
  function render() {
    const otRooms = DemoData.otRooms;
    const lostTime = DemoData.otLostTime;

    return `
      <div class="dashboard-grid grid-cols-2" style="gap: var(--space-6); margin-bottom: var(--space-6);">
        <!-- OT Intelligence Overview -->
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">
              <i data-lucide="scissors" style="color:var(--brand-primary-light);"></i>
              OT Utilization Intelligence
            </h2>
          </div>
          
          <div class="dashboard-grid grid-cols-2" style="gap:var(--space-4);margin-bottom:var(--space-6);">
            <div class="stat-card">
              <div class="stat-card-label">Overall Utilization</div>
              <div class="stat-card-value">${DemoData.hospitalStats.otUtilization}%</div>
            </div>
            <div class="stat-card">
              <div class="stat-card-label">Avg Turnaround Time</div>
              <div class="stat-card-value">38m</div>
            </div>
          </div>
          
          <h3 style="font-size:var(--text-sm);font-weight:600;color:var(--text-secondary);margin-bottom:var(--space-3);">Lost OT Time Analysis</h3>
          <div style="display:flex;flex-direction:column;gap:var(--space-3);">
            <div class="workload-bar">
              <div class="workload-name" style="width:140px;">Patient Prep Delays</div>
              <div class="workload-track"><div class="workload-fill high" style="width: ${lostTime.patientPreparation}%"></div></div>
              <div class="workload-value high">${lostTime.patientPreparation}%</div>
            </div>
            <div class="workload-bar">
              <div class="workload-name" style="width:140px;">Surgeon Delays</div>
              <div class="workload-track"><div class="workload-fill high" style="width: ${lostTime.surgeonDelay}%"></div></div>
              <div class="workload-value high">${lostTime.surgeonDelay}%</div>
            </div>
            <div class="workload-bar">
              <div class="workload-name" style="width:140px;">Cleaning/Turnaround</div>
              <div class="workload-track"><div class="workload-fill normal" style="width: ${lostTime.cleaning}%"></div></div>
              <div class="workload-value normal">${lostTime.cleaning}%</div>
            </div>
            <div class="workload-bar">
              <div class="workload-name" style="width:140px;">Anesthesia Delays</div>
              <div class="workload-track"><div class="workload-fill normal" style="width: ${lostTime.anesthesia}%"></div></div>
              <div class="workload-value normal">${lostTime.anesthesia}%</div>
            </div>
          </div>
        </div>

        <!-- OT What-If Simulator -->
        <div class="panel simulation-panel">
          <div class="simulation-header">
            <div class="simulation-title">
              <i data-lucide="play-circle"></i> OT What-If Simulator
            </div>
          </div>
          <div class="simulation-body">
            <div style="font-size:var(--text-sm);color:var(--text-secondary);margin-bottom:var(--space-4);">Add a hypothetical surgery to evaluate downstream impact on hospital operations.</div>
            
            <div style="display:flex;gap:var(--space-2);margin-bottom:var(--space-6);">
              <select class="input" style="flex:2;">
                <option>CABG (Cardiac Surgery)</option>
                <option>Total Knee Replacement</option>
                <option>Craniotomy</option>
              </select>
              <select class="input" style="flex:1;">
                <option>Today 4:00 PM</option>
                <option>Tomorrow 8:00 AM</option>
              </select>
              <button class="btn btn-primary" onclick="this.innerHTML='<i data-lucide=\\'loader-2\\' class=\\'animate-spin\\'></i> Simulating'; setTimeout(() => this.innerHTML='Simulated', 800)">Simulate</button>
            </div>
            
            <h3 style="font-size:var(--text-xs);font-weight:600;color:var(--text-tertiary);text-transform:uppercase;margin-bottom:var(--space-3);">Predicted Impact (CABG @ 4:00 PM)</h3>
            
            <div class="dashboard-grid grid-cols-2" style="gap:var(--space-3);margin-bottom:var(--space-4);">
              <div style="background:var(--bg-surface-raised);padding:var(--space-3);border-radius:var(--radius-md);">
                <div style="font-size:11px;color:var(--text-muted);margin-bottom:2px;">OT Finish Time</div>
                <div style="font-size:var(--text-md);font-weight:600;color:var(--status-warning);">8:30 PM (Delay Risk)</div>
              </div>
              <div style="background:var(--bg-surface-raised);padding:var(--space-3);border-radius:var(--radius-md);">
                <div style="font-size:11px;color:var(--text-muted);margin-bottom:2px;">ICU Demand</div>
                <div style="font-size:var(--text-md);font-weight:600;color:var(--status-critical);">+1 Bed Req (Full)</div>
              </div>
              <div style="background:var(--bg-surface-raised);padding:var(--space-3);border-radius:var(--radius-md);">
                <div style="font-size:11px;color:var(--text-muted);margin-bottom:2px;">Recovery Room</div>
                <div style="font-size:var(--text-md);font-weight:600;color:var(--text-primary);">Capacity OK</div>
              </div>
              <div style="background:var(--bg-surface-raised);padding:var(--space-3);border-radius:var(--radius-md);">
                <div style="font-size:11px;color:var(--text-muted);margin-bottom:2px;">Anesthesia Workload</div>
                <div style="font-size:var(--text-md);font-weight:600;color:var(--status-warning);">Shift Overlap</div>
              </div>
            </div>
            
            <div class="insight-recommendation" style="margin:0;">
              <div class="insight-recommendation-label">Welsy Optimization</div>
              <div class="insight-recommendation-text" style="display:flex;justify-content:space-between;align-items:center;">
                <span>Best Slot: <b>Tomorrow 2:30 PM</b> (Avoids ICU bottleneck)</span>
                <button class="btn btn-secondary btn-sm" style="background:transparent;border-color:var(--brand-primary);">Schedule</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- OT Live Status -->
      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Live Theatre Status</h2>
        </div>
        
        <table class="data-table">
          <thead>
            <tr>
              <th>Theatre</th>
              <th>Specialty</th>
              <th>Current Status</th>
              <th>Active / Next Procedure</th>
              <th>Surgeon</th>
              <th>Utilization</th>
            </tr>
          </thead>
          <tbody>
            ${otRooms.map(ot => `
              <tr>
                <td style="font-weight:600;color:var(--text-primary);">${ot.name}</td>
                <td>${ot.type}</td>
                <td>
                  <span class="badge ${ot.status === 'In Use' ? 'badge-critical' : (ot.status === 'Available' ? 'badge-success' : 'badge-neutral')}">${ot.status}</span>
                </td>
                <td>
                  ${ot.currentSurgery ? `<div style="font-size:13px;">${ot.currentSurgery}</div><div style="font-size:11px;color:var(--text-tertiary);">${ot.startTime} - ${ot.estimatedEnd}</div>` : '<span style="color:var(--text-muted);">None</span>'}
                </td>
                <td>${ot.surgeon || '-'}</td>
                <td>
                  <div style="display:flex;align-items:center;gap:var(--space-2);">
                    <div class="progress-bar" style="width:60px;">
                      <div class="progress-bar-fill ${ot.utilization > 85 ? 'success' : 'warning'}" style="width:${ot.utilization}%"></div>
                    </div>
                    <span style="font-size:12px;">${ot.utilization}%</span>
                  </div>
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

window.OTModule = OTModule;

