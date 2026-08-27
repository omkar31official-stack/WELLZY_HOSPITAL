// ============================================================
// WELLZY — Reports & Hospital Efficiency Analytics Module
// ============================================================

const ReportsModule = (() => {
  function render() {
    const stats = DemoData.hospitalStats;
    const depts = DemoData.departments;

    return `
      <div class="dashboard-grid grid-cols-4" style="margin-bottom: var(--space-6);">
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Hospital Efficiency Index</span>
            <div class="stat-card-icon" style="background:var(--brand-primary-glow);color:var(--brand-primary);"><i data-lucide="award"></i></div>
          </div>
          <div class="stat-card-value">${stats.efficiencyScore}%</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend up"><i data-lucide="trending-up"></i> +4.6%</span>
            <span>vs target (85%)</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Avg Bed Turnaround</span>
            <div class="stat-card-icon" style="background:var(--status-success-bg);color:var(--status-success);"><i data-lucide="clock"></i></div>
          </div>
          <div class="stat-card-value" style="color:var(--status-success);">42 min</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend up"><i data-lucide="trending-down"></i> -18 min</span>
            <span>post Welsy optimization</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Patient NPS Score</span>
            <div class="stat-card-icon" style="background:var(--brand-secondary-glow);color:var(--brand-secondary);"><i data-lucide="heart"></i></div>
          </div>
          <div class="stat-card-value">88 / 100</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend up"><i data-lucide="smile"></i> 94% positive</span>
            <span>feedback score</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Clean Claim Rate</span>
            <div class="stat-card-icon" style="background:var(--status-success-bg);color:var(--status-success);"><i data-lucide="shield-check"></i></div>
          </div>
          <div class="stat-card-value">91.4%</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend up"><i data-lucide="trending-up"></i> +8.2%</span>
            <span>first-pass approval</span>
          </div>
        </div>
      </div>

      <div class="dashboard-grid grid-cols-3" style="gap: var(--space-6); margin-bottom: var(--space-6);">
        <!-- Efficiency Trend Chart -->
        <div class="grid-span-2 panel">
          <div class="panel-header">
            <h2 class="panel-title">
              <i data-lucide="trending-up" style="color:var(--brand-primary-light);"></i>
              Operational Telemetry & Performance Trend
            </h2>
            <div class="panel-actions">
              <button class="btn btn-ghost btn-sm active">Monthly</button>
              <button class="btn btn-ghost btn-sm">Quarterly</button>
            </div>
          </div>

          <div style="height: 260px; margin-top:var(--space-4);">
            <canvas id="reportsTrendChart"></canvas>
          </div>
        </div>

        <!-- Export & Quick Download Reports -->
        <div class="grid-span-1 panel" style="display:flex;flex-direction:column;">
          <div class="panel-header">
            <h2 class="panel-title">Export Executive Reports</h2>
          </div>

          <div style="flex:1;display:flex;flex-direction:column;gap:var(--space-3);">
            <div style="padding:var(--space-3);background:var(--bg-surface-raised);border-radius:var(--radius-md);display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div style="font-weight:600;font-size:var(--text-sm);color:var(--text-primary);">Monthly Operations Summary</div>
                <div style="font-size:11px;color:var(--text-tertiary);">PDF • Updated 2 hours ago</div>
              </div>
              <button class="btn btn-secondary btn-sm" onclick="alert('Downloading Monthly Operations Summary PDF...')"><i data-lucide="download"></i></button>
            </div>

            <div style="padding:var(--space-3);background:var(--bg-surface-raised);border-radius:var(--radius-md);display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div style="font-weight:600;font-size:var(--text-sm);color:var(--text-primary);">ICU & Bed Capacity Audit</div>
                <div style="font-size:11px;color:var(--text-tertiary);">CSV • Real-time telemetry</div>
              </div>
              <button class="btn btn-secondary btn-sm" onclick="alert('Exporting ICU Bed Audit CSV...')"><i data-lucide="download"></i></button>
            </div>

            <div style="padding:var(--space-3);background:var(--bg-surface-raised);border-radius:var(--radius-md);display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div style="font-weight:600;font-size:var(--text-sm);color:var(--text-primary);">Revenue & Claims Denial Report</div>
                <div style="font-size:11px;color:var(--text-tertiary);">XLSX • Finance breakdown</div>
              </div>
              <button class="btn btn-secondary btn-sm" onclick="alert('Exporting Revenue Claims Report XLSX...')"><i data-lucide="download"></i></button>
            </div>

            <button class="btn btn-primary" style="width:100%;margin-top:auto;" onclick="alert('Generating Full Executive Suite Report Package...')">
              <i data-lucide="file-text"></i> Generate Full Executive Package
            </button>
          </div>
        </div>
      </div>

      <!-- Department Performance Matrix -->
      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Department Performance & Efficiency Matrix</h2>
          <span class="badge badge-info">NABH & NABH AI Benchmark</span>
        </div>

        <table class="data-table">
          <thead>
            <tr>
              <th>Department</th>
              <th>Occupancy / Load</th>
              <th>Staffing Ratio</th>
              <th>Avg Length of Stay</th>
              <th>Efficiency Score</th>
              <th>Operational Status</th>
            </tr>
          </thead>
          <tbody>
            ${depts.map(d => `
              <tr>
                <td style="font-weight:600;color:var(--text-primary);">${d.name}</td>
                <td>
                  <div style="display:flex;align-items:center;gap:var(--space-2);">
                    <div class="progress-bar" style="width:70px;">
                      <div class="progress-bar-fill ${d.occupancy > 90 ? 'critical' : (d.occupancy > 80 ? 'warning' : 'success')}" style="width:${d.occupancy}%"></div>
                    </div>
                    <span style="font-weight:600;font-size:12px;">${d.occupancy}%</span>
                  </div>
                </td>
                <td>${d.staffingRatio}</td>
                <td>${d.avgLOS} days</td>
                <td>
                  <span style="font-weight:700;color:${d.efficiency > 85 ? 'var(--status-success)' : (d.efficiency > 75 ? 'var(--status-warning)' : 'var(--status-critical)')};">${d.efficiency}%</span>
                </td>
                <td>
                  <span class="badge ${d.occupancy > 90 ? 'badge-critical' : (d.occupancy > 80 ? 'badge-warning' : 'badge-success')}">
                    ${d.occupancy > 90 ? 'Near Capacity' : (d.occupancy > 80 ? 'Optimal' : 'Normal')}
                  </span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function afterRender() {
    const ctx = document.getElementById('reportsTrendChart');
    if (ctx) {
      new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
          datasets: [
            {
              label: 'Welsy AI Optimized Efficiency',
              data: [72, 75, 78, 81, 84, 86, 88, 89],
              borderColor: '#3b82f6',
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              fill: true,
              tension: 0.4,
              borderWidth: 3
            },
            {
              label: 'Legacy Baseline',
              data: [68, 69, 70, 70, 71, 71, 72, 72],
              borderColor: '#94a3b8',
              borderDash: [5, 5],
              borderWidth: 2,
              pointRadius: 0
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: true, position: 'top', labels: { color: '#94a3b8' } } },
          scales: {
            y: { min: 50, max: 100, grid: { color: 'rgba(148, 163, 184, 0.1)' }, ticks: { color: '#94a3b8' } },
            x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
          }
        }
      });
    }
  }

  return { render, afterRender };
})();

window.ReportsModule = ReportsModule;
