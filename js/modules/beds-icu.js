// ============================================================
// WELLZY — Smart Bed & ICU Module
// Phase 5 Implementation
// ============================================================

const BedsModule = (() => {
  function render() {
    const stats = DemoData.hospitalStats;
    const icuPred = DemoData.icuPredictions;
    const bedRec = DemoData.bedRecommendation;

    return `
      <div class="dashboard-grid grid-cols-2" style="gap: var(--space-6); margin-bottom: var(--space-6);">
        
        <!-- ICU Crisis Predictor -->
        <div class="panel" style="background:var(--bg-surface-overlay); border-color:var(--status-critical-border); box-shadow:var(--shadow-glow-critical);">
          <div class="panel-header">
            <h2 class="panel-title">
              <i data-lucide="activity" style="color:var(--status-critical);"></i>
              AI ICU Crisis Predictor
            </h2>
            <span class="badge badge-critical pulse">Crisis Predicted in ${icuPred.crisisIn}h</span>
          </div>
          
          <div class="prediction-timeline">
            <div class="prediction-point">
              <div class="prediction-time">Current</div>
              <div class="prediction-val">${icuPred.current}%</div>
            </div>
            <div class="prediction-point danger">
              <div class="prediction-time">Next 6h</div>
              <div class="prediction-val">${icuPred.next6h}%</div>
            </div>
            <div class="prediction-point danger">
              <div class="prediction-time">Next 12h</div>
              <div class="prediction-val">${icuPred.next12h}%</div>
            </div>
            <div class="prediction-point danger" style="box-shadow:0 0 15px rgba(239, 68, 68, 0.3);">
              <div class="prediction-time">Next 24h</div>
              <div class="prediction-val">${icuPred.next24h}%</div>
            </div>
          </div>
          
          <div style="margin-top:var(--space-4);display:flex;gap:var(--space-6);">
            <div style="flex:1;">
              <div style="font-size:var(--text-xs);color:var(--text-tertiary);text-transform:uppercase;margin-bottom:var(--space-3);">Contributing Factors</div>
              ${icuPred.factors.map(f => `
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-2);font-size:var(--text-sm);">
                  <span>${f.label}</span>
                  <span style="font-weight:600;color:${f.impact === 'high' ? 'var(--status-critical)' : 'var(--text-primary)'}">${f.value}</span>
                </div>
              `).join('')}
            </div>
            <div style="flex:1;background:rgba(239, 68, 68, 0.05);padding:var(--space-4);border-radius:var(--radius-lg);border:1px solid rgba(239, 68, 68, 0.2);">
              <h4 style="font-size:var(--text-sm);color:var(--status-critical);margin-bottom:var(--space-2);">Recommended Actions</h4>
              <ul class="insight-reason-list" style="font-size:var(--text-xs);">
                <li>Expedite 2 stable discharges</li>
                <li>Review 2 elective surgeries</li>
                <li>Prepare HDU overflow beds</li>
              </ul>
              <button class="btn btn-danger btn-sm" style="width:100%;margin-top:var(--space-3);">Initiate Crisis Protocol</button>
            </div>
          </div>
        </div>

        <!-- Smart Bed Assignment -->
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Smart Bed Assignment</h2>
            <div class="panel-actions">
              <span class="badge badge-info">1 Bed Available</span>
            </div>
          </div>
          
          <div style="text-align:center;margin-bottom:var(--space-4);">
            <div style="font-size:var(--text-sm);color:var(--text-secondary);">Bed Available: <span style="font-weight:bold;color:var(--text-primary);">${bedRec.bed}</span></div>
          </div>
          
          <div style="padding:var(--space-4);background:var(--brand-primary-glow);border:1px solid rgba(59, 130, 246, 0.3);border-radius:var(--radius-lg);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-4);">
              <div>
                <div style="font-size:11px;color:var(--brand-primary-light);font-weight:bold;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">AI Recommended Patient</div>
                <div style="font-size:var(--text-lg);font-weight:600;color:var(--text-primary);">${bedRec.patientName} <span style="font-size:12px;color:var(--text-tertiary);font-weight:normal;">(${bedRec.patient})</span></div>
              </div>
              <div class="gauge-ring" style="width:60px;height:60px;margin:0;">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(59,130,246,0.2)" stroke-width="8"></circle>
                  <circle cx="50" cy="50" r="45" fill="none" stroke="var(--brand-primary)" stroke-width="8" stroke-dasharray="283" stroke-dashoffset="${283 - (283 * bedRec.suitability / 100)}"></circle>
                </svg>
                <div class="gauge-value" style="font-size:14px;font-weight:bold;">${bedRec.suitability}%</div>
              </div>
            </div>
            
            <div class="checklist" style="margin-bottom:var(--space-4);">
              ${bedRec.reasons.map(r => `
                <div class="checklist-item" style="padding:4px 0;">
                  <div class="checklist-icon done"><i data-lucide="check"></i></div>
                  <div class="checklist-label" style="font-size:12px;">${r.label}</div>
                </div>
              `).join('')}
            </div>
            
            <div style="display:flex;gap:var(--space-3);">
              <button class="btn btn-primary" style="flex:1;">Accept Recommendation</button>
              <button class="btn btn-secondary" style="flex:1;">View Alternatives</button>
            </div>
          </div>
        </div>
      </div>

      <div class="dashboard-grid grid-cols-2" style="gap: var(--space-6);">
        <!-- Discharge Barrier Graph -->
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Discharge Prediction & Barriers</h2>
            <select class="input" style="width:auto;padding:4px 8px;font-size:12px;">
              <option>PAT-4182 (Rajesh S.)</option>
              <option>PAT-3921 (Priya P.)</option>
            </select>
          </div>
          
          <div style="display:flex;align-items:center;justify-content:space-between;padding:var(--space-4);background:var(--bg-surface-raised);border-radius:var(--radius-lg);margin-bottom:var(--space-4);">
            <div>
              <div style="font-size:var(--text-sm);color:var(--text-secondary);">Predicted Discharge Probability</div>
              <div style="font-size:var(--text-xs);color:var(--text-tertiary);">Within 24 Hours</div>
            </div>
            <div style="font-size:var(--text-3xl);font-weight:bold;color:var(--status-success);">82%</div>
          </div>
          
          <div class="barrier-graph">
            <div class="barrier-node complete">
              <div class="barrier-status-icon complete"><i data-lucide="check"></i></div>
              <div class="barrier-label">Clinical Clearance</div>
              <div class="barrier-detail">Dr. Sharma (10:30 AM)</div>
            </div>
            <div class="barrier-node complete">
              <div class="barrier-status-icon complete"><i data-lucide="check"></i></div>
              <div class="barrier-label">Lab & Imaging</div>
              <div class="barrier-detail">All results normal</div>
            </div>
            <div class="barrier-node complete">
              <div class="barrier-status-icon complete"><i data-lucide="check"></i></div>
              <div class="barrier-label">Consultant Approval</div>
              <div class="barrier-detail">Approved (11:15 AM)</div>
            </div>
            <div class="barrier-node blocked">
              <div class="barrier-status-icon blocked"><i data-lucide="x"></i></div>
              <div class="barrier-label">Insurance Approval</div>
              <div class="barrier-detail">Pending Query Response</div>
            </div>
            <div class="barrier-node pending">
              <div class="barrier-status-icon pending"><i data-lucide="clock"></i></div>
              <div class="barrier-label">Pharmacy Clearance</div>
              <div class="barrier-detail">Waiting on final meds</div>
            </div>
          </div>
          
          <div class="insight-reason" style="margin-top:var(--space-4);background:var(--status-critical-bg);border:1px solid var(--status-critical-border);">
            <div style="font-size:var(--text-sm);color:var(--status-critical);font-weight:600;"><i data-lucide="alert-triangle" style="width:16px;height:16px;display:inline-block;margin-bottom:-3px;"></i> Critical Blocker</div>
            <div style="font-size:var(--text-sm);color:var(--text-primary);margin-top:var(--space-1);margin-bottom:var(--space-3);">Insurance approval is currently the critical discharge blocker. Query regarding room rent cap pending.</div>
            <button class="btn btn-danger btn-sm">Resolve Blocker (Finance Team)</button>
          </div>
        </div>

        <!-- Length of Stay Predictor -->
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Dynamic Length-of-Stay (LOS)</h2>
          </div>
          
          <div class="chart-container" style="height: 250px;">
            <canvas id="losChart"></canvas>
          </div>
          
          <div style="margin-top:var(--space-6);">
            <h4 style="font-size:var(--text-sm);color:var(--text-secondary);margin-bottom:var(--space-3);">Major Factors Influencing Prediction</h4>
            <div class="workload-bar">
              <div class="workload-name">Patient Age (68)</div>
              <div class="workload-track"><div class="workload-fill high" style="width: 75%"></div></div>
              <div class="workload-value high">+1.2d</div>
            </div>
            <div class="workload-bar">
              <div class="workload-name">Comorbidity (DM)</div>
              <div class="workload-track"><div class="workload-fill high" style="width: 60%"></div></div>
              <div class="workload-value high">+0.8d</div>
            </div>
            <div class="workload-bar">
              <div class="workload-name">Vitals Trend</div>
              <div class="workload-track"><div class="workload-fill normal" style="width: 40%"></div></div>
              <div class="workload-value normal">-0.5d</div>
            </div>
          </div>
          <div style="font-size:10px;color:var(--text-muted);margin-top:var(--space-4);text-align:center;">
            * Operational planning tool. Does not replace clinical judgment.
          </div>
        </div>
      </div>
    `;
  }

  function afterRender() {
    // Render LOS Chart
    const ctx = document.getElementById('losChart');
    if (ctx) {
      new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Day 1', 'Day 2', 'Day 3', 'Today (Day 4)'],
          datasets: [{
            label: 'Predicted LOS (Days)',
            data: [4.8, 4.5, 5.1, 4.2],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            fill: true,
            pointBackgroundColor: '#3b82f6',
            pointRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              beginAtZero: false,
              min: 3,
              max: 6,
              grid: { color: 'rgba(148, 163, 184, 0.1)' },
              ticks: { color: '#94a3b8' }
            },
            x: {
              grid: { display: false },
              ticks: { color: '#94a3b8' }
            }
          }
        }
      });
    }
  }

  return { render, afterRender };
})();

window.BedsModule = BedsModule;

