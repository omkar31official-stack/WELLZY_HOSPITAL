// ============================================================
// WELLZY — Patient Flow Intelligence Module
// Phase 5 Implementation
// ============================================================

const PatientsModule = (() => {
  function render() {
    const patients = DemoData.patients.slice(0, 8); // sample for list
    const opd = DemoData.opdQueue;

    return `
      <div class="dashboard-grid grid-cols-3" style="gap: var(--space-6);">
        
        <!-- Patient Flow Pipeline Full View -->
        <div class="grid-span-full panel" style="background:var(--bg-surface-overlay);border-color:var(--brand-primary);box-shadow:var(--shadow-glow);">
          <div class="panel-header">
            <h2 class="panel-title">
              <i data-lucide="activity" style="color:var(--brand-primary-light);"></i>
              Live Patient Flow
            </h2>
            <div class="panel-actions">
              <span class="badge badge-warning">OPD Peak Predicted at 5:30 PM</span>
            </div>
          </div>
          
          <div class="flow-pipeline" style="justify-content:space-between;padding:var(--space-6) var(--space-4);">
            <div class="flow-node">
              <div class="flow-node-count">38</div>
              <div class="flow-node-label">Registration</div>
              <div class="flow-node-wait">Avg: 12m</div>
            </div>
            <i data-lucide="chevron-right" class="flow-connector"></i>
            
            <div class="flow-node bottleneck">
              <div class="flow-node-count">${opd.currentQueue}</div>
              <div class="flow-node-label">OPD Queue</div>
              <div class="flow-node-wait" style="color:var(--status-warning);">Avg: ${opd.expectedWait}m</div>
            </div>
            <i data-lucide="chevron-right" class="flow-connector"></i>
            
            <div class="flow-node bottleneck">
              <div class="flow-node-count">112</div>
              <div class="flow-node-label">Diagnostics</div>
              <div class="flow-node-wait" style="color:var(--status-warning);">MRI Wait: 3h</div>
            </div>
            <i data-lucide="chevron-right" class="flow-connector"></i>
            
            <div class="flow-node">
              <div class="flow-node-count">14</div>
              <div class="flow-node-label">Admission Pending</div>
              <div class="flow-node-wait">Avg: 2h</div>
            </div>
            <i data-lucide="chevron-right" class="flow-connector"></i>
            
            <div class="flow-node">
              <div class="flow-node-count">412</div>
              <div class="flow-node-label">IPD / Wards</div>
              <div class="flow-node-wait">Occupancy: 82%</div>
            </div>
            <i data-lucide="chevron-right" class="flow-connector"></i>
            
            <div class="flow-node">
              <div class="flow-node-count">37</div>
              <div class="flow-node-label">Discharge Ready</div>
              <div class="flow-node-wait">8 blocked</div>
            </div>
          </div>
          
          <!-- Routing Suggestion -->
          <div class="insight-recommendation" style="margin-top:var(--space-4);display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div class="insight-recommendation-label">AI Routing Recommendation</div>
              <div class="insight-recommendation-text">Temporarily allocate one available physician to high-volume OPD to reduce waiting time by 18 mins.</div>
            </div>
            <button class="btn btn-primary btn-sm">Accept & Re-route</button>
          </div>
        </div>

        <!-- Left Column: Patient Time Machine & Routing -->
        <div class="grid-span-1" style="display:flex;flex-direction:column;gap:var(--space-6);">
          
          <div class="panel">
            <h2 class="panel-title" style="margin-bottom:var(--space-4);">Patient Journey Time Machine</h2>
            <div class="timeline">
              <div class="timeline-item">
                <div class="timeline-dot complete"></div>
                <div class="timeline-content">
                  <div class="timeline-label">Registration</div>
                  <div class="timeline-time">
                    <span class="timeline-expected">Expected: 10m</span>
                    <span class="timeline-actual on-time">Actual: 8m</span>
                  </div>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-dot delayed"></div>
                <div class="timeline-content">
                  <div class="timeline-label">Doctor Consultation</div>
                  <div class="timeline-time">
                    <span class="timeline-expected">Expected: 20m</span>
                    <span class="timeline-actual delayed">Actual: 47m</span>
                  </div>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-dot delayed"></div>
                <div class="timeline-content">
                  <div class="timeline-label">Lab Tests</div>
                  <div class="timeline-time">
                    <span class="timeline-expected">Expected: 30m</span>
                    <span class="timeline-actual delayed">Actual: 75m</span>
                  </div>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-dot delayed"></div>
                <div class="timeline-content">
                  <div class="timeline-label">Radiology</div>
                  <div class="timeline-time">
                    <span class="timeline-expected">Expected: 45m</span>
                    <span class="timeline-actual delayed">Actual: 110m</span>
                  </div>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-content" style="border:none;">
                  <div class="timeline-label">Pharmacy</div>
                  <div class="timeline-time">
                    <span class="timeline-expected">Expected: 10m</span>
                    <span class="timeline-actual">Pending</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="insight-reason" style="margin-top:var(--space-4);background:var(--status-warning-bg);border:1px solid var(--status-warning-border);">
              <div style="font-size:var(--text-sm);color:var(--status-warning);font-weight:600;"><i data-lucide="brain-circuit" style="width:16px;height:16px;display:inline-block;margin-bottom:-3px;"></i> AI Analysis</div>
              <div style="font-size:var(--text-sm);color:var(--text-primary);margin-top:var(--space-1);">Radiology contributed 46% of this patient's total delay.</div>
            </div>
          </div>

          <div class="panel">
            <h2 class="panel-title" style="margin-bottom:var(--space-4);">Smart Patient Routing</h2>
            <div style="padding:var(--space-4);background:var(--bg-surface-raised);border-radius:var(--radius-lg);">
              <div style="font-size:var(--text-xs);color:var(--text-muted);margin-bottom:var(--space-1);">Incoming Patient Complaint:</div>
              <div style="font-size:var(--text-md);font-weight:600;color:var(--status-critical);">"Severe Chest Pain"</div>
              
              <div style="margin:var(--space-4) 0;border-top:1px dashed var(--border-primary);"></div>
              
              <div style="font-size:var(--text-xs);color:var(--brand-primary-light);font-weight:600;margin-bottom:var(--space-2);">WELZY RECOMMENDED PATHWAY:</div>
              <div style="font-size:var(--text-sm);font-weight:600;color:var(--text-primary);margin-bottom:var(--space-3);">High-Risk Cardiac Pathway</div>
              
              <div style="display:flex;align-items:center;gap:var(--space-2);font-size:12px;color:var(--text-secondary);margin-bottom:var(--space-4);flex-wrap:wrap;">
                <span class="badge badge-neutral">Emergency</span> →
                <span class="badge badge-neutral">ECG</span> →
                <span class="badge badge-neutral">Troponin</span> →
                <span class="badge badge-neutral">Cardiologist</span> →
                <span class="badge badge-neutral">ICU Eval</span>
              </div>
              
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:12px;color:var(--status-success);"><i data-lucide="clock" style="width:12px;height:12px;"></i> Expected time saved: 45m</span>
                <button class="btn btn-primary btn-sm">Activate Pathway</button>
              </div>
            </div>
            <div style="font-size:10px;color:var(--text-muted);margin-top:var(--space-2);text-align:center;">
              * Clinical decision support only. Final decisions remain with healthcare professionals.
            </div>
          </div>

        </div>

        <!-- Right Columns: Patient List & Wait Times -->
        <div class="grid-span-2 panel">
          <div class="panel-header">
            <h2 class="panel-title">Active Patients (IPD / Wards)</h2>
            <div class="panel-actions">
              <button class="btn btn-secondary btn-sm"><i data-lucide="filter"></i> Filter</button>
            </div>
          </div>
          
          <table class="data-table">
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Name / Details</th>
                <th>Department</th>
                <th>Bed</th>
                <th>LOS Status</th>
                <th>Discharge Prediction</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${patients.map(p => `
                <tr>
                  <td style="font-family:var(--font-mono);font-size:12px;">${p.id}</td>
                  <td>
                    <div style="font-weight:600;color:var(--text-primary);">${p.name}</div>
                    <div style="font-size:11px;color:var(--text-tertiary);">${p.age} yrs • ${p.gender}</div>
                  </td>
                  <td>${p.departmentName}</td>
                  <td>${p.bedId || 'Waiting'}</td>
                  <td>
                    <div>Day ${p.los.actual}</div>
                    <div style="font-size:11px;color:${p.los.actual > p.los.predicted ? 'var(--status-warning)' : 'var(--text-tertiary)'};">
                      Pred: ${p.los.predicted} days
                    </div>
                  </td>
                  <td>
                    <div style="display:flex;align-items:center;gap:var(--space-2);">
                      <div class="progress-bar" style="width:60px;">
                        <div class="progress-bar-fill ${p.dischargePrediction.probability > 70 ? 'success' : 'warning'}" style="width:${p.dischargePrediction.probability}%"></div>
                      </div>
                      <span style="font-size:12px;font-weight:600;">${p.dischargePrediction.probability}%</span>
                    </div>
                  </td>
                  <td>
                    <button class="btn btn-ghost btn-icon"><i data-lucide="more-vertical"></i></button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        
      </div>
    `;
  }

  function afterRender() {}

  return { render, afterRender };
})();

window.PatientsModule = PatientsModule;

