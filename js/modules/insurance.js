// ============================================================
// WELLZY — Insurance & Claims AI Module
// ============================================================

const InsuranceModule = (() => {
  function render() {
    const claims = DemoData.claims.slice(0, 8);
    const analytics = DemoData.denialAnalytics;

    return `
      <div class="dashboard-grid grid-cols-4" style="margin-bottom: var(--space-6);">
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Overall Denial Rate</span>
            <div class="stat-card-icon" style="background:var(--status-critical-bg);color:var(--status-critical);"><i data-lucide="alert-octagon"></i></div>
          </div>
          <div class="stat-card-value" style="color:var(--status-critical);">${analytics.overallRate}%</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend down"><i data-lucide="trending-down"></i> -1.8%</span>
            <span>vs last month</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Pending Claims Pool</span>
            <div class="stat-card-icon" style="background:var(--brand-primary-glow);color:var(--brand-primary);"><i data-lucide="file-text"></i></div>
          </div>
          <div class="stat-card-value">${Formatters.rupee(DemoData.hospitalStats.claimsPending, true)}</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend up"><i data-lucide="file"></i> 200 active</span>
            <span>claims in pipeline</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">High-Risk Denial Pool</span>
            <div class="stat-card-icon" style="background:var(--status-warning-bg);color:var(--status-warning);"><i data-lucide="shield-alert"></i></div>
          </div>
          <div class="stat-card-value" style="color:var(--status-warning);">8 Claims</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend down"><i data-lucide="alert-triangle"></i> >40% denial prob</span>
            <span>needs review</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Pre-Auth Turnaround</span>
            <div class="stat-card-icon" style="background:var(--status-success-bg);color:var(--status-success);"><i data-lucide="clock"></i></div>
          </div>
          <div class="stat-card-value">2.4 hrs</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend up"><i data-lucide="check-circle"></i> 94% on-time</span>
            <span>SLA compliance</span>
          </div>
        </div>
      </div>

      <div class="dashboard-grid grid-cols-3" style="gap: var(--space-6); margin-bottom: var(--space-6);">
        <!-- Insurance Denial AI Analytics -->
        <div class="grid-span-2 panel" style="background:var(--bg-surface-overlay);border-color:var(--brand-primary);box-shadow:var(--shadow-glow);">
          <div class="panel-header">
            <h2 class="panel-title">
              <i data-lucide="shield-check" style="color:var(--brand-primary-light);"></i>
              Insurer Risk Simulation & Denial Predictor
            </h2>
            <span class="badge badge-info">AI Pre-Submission Scan</span>
          </div>

          <div style="margin-bottom:var(--space-5);">
            <div style="font-size:var(--text-sm);color:var(--text-secondary);margin-bottom:var(--space-3);">
              Welsy AI simulates medical auditor reviews against top TPA & Insurer policy guidelines before claim submission.
            </div>
            
            <div class="dashboard-grid grid-cols-2" style="gap:var(--space-4);">
              <div style="background:var(--bg-surface-raised);padding:var(--space-4);border-radius:var(--radius-lg);border:1px solid var(--border-primary);">
                <div style="font-size:var(--text-xs);color:var(--text-muted);text-transform:uppercase;margin-bottom:var(--space-2);font-weight:600;">Top Denial Trigger</div>
                <div style="font-size:var(--text-md);font-weight:700;color:var(--status-critical);margin-bottom:var(--space-1);">Missing Operative & Investigation Notes</div>
                <div style="font-size:var(--text-xs);color:var(--text-tertiary);">Accounts for 38% of rejection queries in General Surgery & Orthopedics.</div>
              </div>

              <div style="background:var(--bg-surface-raised);padding:var(--space-4);border-radius:var(--radius-lg);border:1px solid var(--border-primary);">
                <div style="font-size:var(--text-xs);color:var(--text-muted);text-transform:uppercase;margin-bottom:var(--space-2);font-weight:600;">Pre-submission Prevention</div>
                <div style="font-size:var(--text-md);font-weight:700;color:var(--status-success);margin-bottom:var(--space-1);">₹4.2L Potential Savings</div>
                <div style="font-size:var(--text-xs);color:var(--text-tertiary);">By auto-attaching missing pre-auth & clinical summaries.</div>
              </div>
            </div>
          </div>

          <h3 style="font-size:var(--text-sm);font-weight:600;color:var(--text-primary);margin-bottom:var(--space-3);">Denial Rates by Insurer</h3>
          <div style="display:flex;flex-direction:column;gap:var(--space-3);">
            ${analytics.byInsurer.map(ins => `
              <div style="display:flex;align-items:center;gap:var(--space-4);background:var(--bg-surface-raised);padding:var(--space-3);border-radius:var(--radius-md);">
                <div style="width:140px;font-weight:600;font-size:var(--text-sm);color:var(--text-primary);">${ins.name}</div>
                <div style="flex:1;">
                  <div class="progress-bar">
                    <div class="progress-bar-fill ${parseFloat(ins.denialRate) > 15 ? 'critical' : (parseFloat(ins.denialRate) > 10 ? 'warning' : 'success')}" style="width:${ins.denialRate * 3}%"></div>
                  </div>
                </div>
                <div style="width:60px;text-align:right;font-weight:700;font-size:var(--text-sm);color:${parseFloat(ins.denialRate) > 15 ? 'var(--status-critical)' : 'var(--text-primary)'};">${ins.denialRate}%</div>
                <div style="width:160px;font-size:11px;color:var(--text-muted);">${ins.topReason} (${ins.reasonPercent}%)</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Right Side: Top Denial Reasons -->
        <div class="grid-span-1 panel">
          <div class="panel-header">
            <h2 class="panel-title">Top Rejection Reasons</h2>
          </div>
          
          <div style="display:flex;flex-direction:column;gap:var(--space-3);">
            ${analytics.byReason.map(r => `
              <div style="padding:var(--space-3);background:var(--bg-surface-raised);border-radius:var(--radius-md);border-left:3px solid var(--brand-primary);">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                  <span style="font-weight:600;font-size:var(--text-sm);color:var(--text-primary);">${r.reason}</span>
                  <span class="badge badge-neutral">${r.percentage}%</span>
                </div>
                <div style="font-size:11px;color:var(--text-tertiary);">${r.count} claims affected this month</div>
              </div>
            `).join('')}
          </div>

          <button class="btn btn-primary" style="width:100%;margin-top:var(--space-5);">
            <i data-lucide="play-circle"></i> Run Full Audit Simulation
          </button>
        </div>
      </div>

      <!-- Active Claims Table -->
      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Claims Pre-Submission Inspection Pipeline</h2>
          <div class="panel-actions">
            <button class="btn btn-secondary btn-sm"><i data-lucide="filter"></i> Filter Risk</button>
          </div>
        </div>

        <table class="data-table">
          <thead>
            <tr>
              <th>Claim ID</th>
              <th>Patient / Doctor</th>
              <th>Insurer & TPA</th>
              <th>Procedure / Category</th>
              <th>Claim Amount</th>
              <th>Acceptance Probability</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${claims.map(c => `
              <tr>
                <td style="font-family:var(--font-mono);font-size:12px;">${c.id}</td>
                <td>
                  <div style="font-weight:600;color:var(--text-primary);">${c.patientName}</div>
                  <div style="font-size:11px;color:var(--text-tertiary);">${c.doctor}</div>
                </td>
                <td>
                  <div style="font-weight:500;color:var(--text-secondary);">${c.insurer}</div>
                  <div style="font-size:11px;color:var(--text-tertiary);">${c.tpa}</div>
                </td>
                <td>${c.procedure}</td>
                <td style="font-weight:700;color:var(--text-primary);">${Formatters.rupee(c.claimAmount)}</td>
                <td>
                  <div style="display:flex;align-items:center;gap:var(--space-2);">
                    <div class="progress-bar" style="width:60px;">
                      <div class="progress-bar-fill ${c.acceptanceProbability > 80 ? 'success' : (c.acceptanceProbability > 50 ? 'warning' : 'critical')}" style="width:${c.acceptanceProbability}%"></div>
                    </div>
                    <span style="font-size:12px;font-weight:700;color:${c.acceptanceProbability > 80 ? 'var(--status-success)' : (c.acceptanceProbability > 50 ? 'var(--status-warning)' : 'var(--status-critical)')};">${c.acceptanceProbability}%</span>
                  </div>
                </td>
                <td>
                  <span class="badge ${c.status === 'Approved' ? 'badge-success' : (c.status === 'Query Raised' || c.status === 'Rejected' ? 'badge-critical' : 'badge-warning')}">${c.status}</span>
                </td>
                <td>
                  <button class="btn btn-ghost btn-sm" onclick="alert('Viewing Audit details for ${c.id}')">Audit</button>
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

window.InsuranceModule = InsuranceModule;

