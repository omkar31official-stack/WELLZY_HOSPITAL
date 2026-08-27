// ============================================================
// WELLZY — Doctor Workload Intelligence Module
// Phase 7 Implementation
// ============================================================

const DoctorsModule = (() => {
  function render() {
    // Sort doctors by workload descending
    const doctors = [...DemoData.doctors].sort((a, b) => b.workload - a.workload);
    
    // Calculate averages
    const avgWorkload = doctors.reduce((sum, d) => sum + d.workload, 0) / doctors.length;
    const overloaded = doctors.filter(d => d.workload > 110).length;

    return `
      <div class="dashboard-grid grid-cols-4" style="gap: var(--space-4); margin-bottom: var(--space-6);">
        <div class="stat-card">
          <div class="stat-card-label">Active Consultants</div>
          <div class="stat-card-value">${doctors.filter(d => d.available).length}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-label">Avg Workload</div>
          <div class="stat-card-value">${Math.round(avgWorkload)}%</div>
        </div>
        <div class="stat-card" style="border-color:var(--status-critical-border);">
          <div class="stat-card-label">Overloaded Doctors</div>
          <div class="stat-card-value" style="color:var(--status-critical);">${overloaded}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-label">Pending Discharges</div>
          <div class="stat-card-value">${doctors.reduce((sum, d) => sum + d.pendingDischarges, 0)}</div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Doctor Workload Intelligence</h2>
          <div class="panel-actions">
            <select class="input" style="width:auto;padding:4px 8px;font-size:12px;">
              <option>All Departments</option>
              ${DemoData.departments.map(d => `<option>${d.name}</option>`).join('')}
            </select>
          </div>
        </div>
        
        <table class="data-table">
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Department</th>
              <th>Overall Workload</th>
              <th>Patients (OPD / IPD / ICU)</th>
              <th>Tasks & Discharges</th>
              <th>AI Action</th>
            </tr>
          </thead>
          <tbody>
            ${doctors.slice(0, 15).map(d => `
              <tr>
                <td>
                  <div style="font-weight:600;color:var(--text-primary);">${d.name}</div>
                  <div style="font-size:11px;color:var(--text-tertiary);">${d.designation}</div>
                </td>
                <td>${d.departmentName}</td>
                <td>
                  <div style="display:flex;align-items:center;gap:var(--space-2);">
                    <div class="progress-bar" style="width:80px;">
                      <div class="progress-bar-fill ${d.workload > 110 ? 'critical' : (d.workload > 85 ? 'warning' : 'success')}" style="width:${Math.min(100, d.workload)}%"></div>
                    </div>
                    <span style="font-weight:600;font-size:12px;color:${d.workload > 110 ? 'var(--status-critical)' : 'inherit'};">${d.workload}%</span>
                  </div>
                </td>
                <td>
                  <div style="display:flex;gap:var(--space-2);font-size:11px;">
                    <span class="badge badge-neutral" data-tooltip="OPD Patients">${d.opdPatients} OPD</span>
                    <span class="badge badge-neutral" data-tooltip="IPD Patients">${d.ipdPatients} IPD</span>
                    ${d.icuPatients > 0 ? `<span class="badge badge-warning" data-tooltip="ICU Patients">${d.icuPatients} ICU</span>` : ''}
                  </div>
                </td>
                <td>
                  <div style="display:flex;gap:var(--space-2);font-size:11px;">
                    <span style="color:var(--text-secondary);"><i data-lucide="clipboard-list" style="width:12px;height:12px;"></i> ${d.pendingOrders} Orders</span>
                    ${d.pendingDischarges > 0 ? `<span style="color:var(--brand-primary-light);"><i data-lucide="door-open" style="width:12px;height:12px;"></i> ${d.pendingDischarges} Disch.</span>` : ''}
                  </div>
                </td>
                <td>
                  ${d.workload > 110 
                    ? `<button class="btn btn-secondary btn-sm" style="color:var(--status-warning);border-color:var(--status-warning-border);" data-tooltip="Redistribute 4 IPD reviews to another available consultant">Rebalance</button>`
                    : `<button class="btn btn-ghost btn-icon"><i data-lucide="more-horizontal"></i></button>`
                  }
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div class="insight-reason" style="margin-top:var(--space-4);background:var(--bg-surface-raised);">
          <div style="font-size:var(--text-sm);color:var(--brand-primary-light);font-weight:600;"><i data-lucide="lightbulb" style="width:16px;height:16px;display:inline-block;margin-bottom:-3px;"></i> Welsy Recommendation</div>
          <div style="font-size:var(--text-sm);color:var(--text-primary);margin-top:var(--space-1);">Dr. Rajesh Sharma is at 127% workload capacity. Recommend redistributing 4 routine IPD reviews to Dr. Vikram Singh (65% capacity) in Cardiology.</div>
        </div>
      </div>
    `;
  }

  function afterRender() {}

  return { render, afterRender };
})();

window.DoctorsModule = DoctorsModule;

