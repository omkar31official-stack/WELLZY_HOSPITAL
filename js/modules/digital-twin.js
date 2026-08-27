// ============================================================
// WELLZY — Hospital Digital Twin Module
// Phase 9 Implementation
// ============================================================

const DigitalTwinModule = (() => {
  function render() {
    const sim = DemoData.simulationState;

    return `
      <div class="panel" style="margin-bottom:var(--space-6);background:var(--bg-surface-overlay);border-color:var(--brand-primary);box-shadow:var(--shadow-glow);">
        <div class="panel-header">
          <h2 class="panel-title">
            <i data-lucide="monitor-play" style="color:var(--brand-primary-light);"></i>
            Hospital Digital Twin — Simulation Engine
          </h2>
          <div class="panel-actions">
            <span class="badge badge-info">Engine Ready</span>
          </div>
        </div>
        
        <div style="display:flex;gap:var(--space-6);margin-bottom:var(--space-6);">
          <div style="flex:1;">
            <h3 style="font-size:var(--text-sm);font-weight:600;color:var(--text-secondary);margin-bottom:var(--space-3);text-transform:uppercase;">Select Scenario</h3>
            <select class="input" style="margin-bottom:var(--space-4);" id="sim-scenario">
              <option value="emergency">Mass Casualty / 30 Emergency Admissions (Next 2 Hours)</option>
              <option value="staffing">20% Nursing Staff Shortage (Night Shift)</option>
              <option value="equipment">MRI Machine Breakdown (24 Hours)</option>
              <option value="weather">Severe Cyclone Warning (48 Hour Prep)</option>
            </select>
            
            <div class="insight-reason" style="background:var(--bg-surface-raised);">
              <div class="insight-reason-title"><i data-lucide="info" style="width:14px;height:14px;display:inline-block;margin-bottom:-2px;"></i> Scenario Details</div>
              <div style="font-size:var(--text-sm);color:var(--text-primary);margin-top:var(--space-1);">Simulates the sudden arrival of 30 high-acuity patients requiring immediate triage, imaging, and potential ICU admission. Evaluates current capacity, identifies breaking points, and recommends pre-emptive actions.</div>
            </div>
          </div>
          
          <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;background:var(--bg-surface);border:1px dashed var(--border-primary);border-radius:var(--radius-lg);padding:var(--space-6);">
            <button class="btn btn-primary btn-xl" id="run-sim-btn" onclick="DigitalTwinModule.runSimulation()">
              <i data-lucide="play"></i> Run Simulation
            </button>
            <div style="font-size:var(--text-sm);color:var(--text-muted);margin-top:var(--space-3);">Powered by Welsy AI</div>
          </div>
        </div>
        
        <!-- Simulation Results (Hidden initially) -->
        <div id="sim-results" style="display:none;border-top:1px solid var(--border-primary);padding-top:var(--space-6);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-4);">
            <h3 style="font-size:var(--text-lg);font-weight:600;color:var(--text-primary);">Simulation Results: <span style="color:var(--brand-primary-light);">30 Emergency Admissions</span></h3>
            <button class="btn btn-secondary btn-sm" onclick="document.getElementById('sim-results').style.display='none'"><i data-lucide="rotate-ccw"></i> Reset</button>
          </div>
          
          <div class="dashboard-grid grid-cols-3" style="gap:var(--space-4);margin-bottom:var(--space-6);">
            <div style="background:var(--bg-surface-raised);padding:var(--space-4);border-radius:var(--radius-lg);">
              <div style="font-size:11px;color:var(--text-muted);text-transform:uppercase;margin-bottom:var(--space-2);">Current State</div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span>ICU Occupancy</span> <span>${sim.before.icuOccupancy}%</span></div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span>Bed Occupancy</span> <span>${sim.before.bedOccupancy}%</span></div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span>Nursing Workload</span> <span>${sim.before.nursingWorkload}%</span></div>
            </div>
            
            <div style="background:rgba(239, 68, 68, 0.05);border:1px solid rgba(239, 68, 68, 0.2);padding:var(--space-4);border-radius:var(--radius-lg);">
              <div style="font-size:11px;color:var(--status-critical);text-transform:uppercase;margin-bottom:var(--space-2);font-weight:bold;">Predicted Impact (Do Nothing)</div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;color:var(--status-critical);font-weight:bold;"><span>ICU Occupancy</span> <span>${sim.after.icuOccupancy}% (Overflow)</span></div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span>Bed Occupancy</span> <span>${sim.after.bedOccupancy}%</span></div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;color:var(--status-critical);font-weight:bold;"><span>Nursing Workload</span> <span>${sim.after.nursingWorkload}% (Critical)</span></div>
            </div>
            
            <div style="background:rgba(16, 185, 129, 0.05);border:1px solid rgba(16, 185, 129, 0.2);padding:var(--space-4);border-radius:var(--radius-lg);">
              <div style="font-size:11px;color:var(--status-success);text-transform:uppercase;margin-bottom:var(--space-2);font-weight:bold;">With Welsy Action Plan</div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;color:var(--status-success);font-weight:bold;"><span>ICU Occupancy</span> <span>${sim.withActions.icuOccupancy}% (Stable)</span></div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span>Bed Occupancy</span> <span>${sim.withActions.bedOccupancy}%</span></div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;color:var(--status-success);font-weight:bold;"><span>Nursing Workload</span> <span>${sim.withActions.nursingWorkload}% (Managed)</span></div>
            </div>
          </div>
          
          <div class="insight-recommendation" style="margin:0;">
            <div class="insight-recommendation-label">Welsy Action Plan to Mitigate Impact</div>
            <ul class="insight-reason-list" style="margin-bottom:var(--space-4);">
              ${sim.recommendedActions.map(a => `<li>${a}</li>`).join('')}
            </ul>
            <button class="btn btn-primary">Execute Action Plan Workflow</button>
          </div>
        </div>
      </div>
      
      <!-- Facility Topology -->
      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Facility Heatmap</h2>
          <div class="panel-actions">
            <span class="badge badge-neutral">Floor 1-3</span>
          </div>
        </div>
        
        <div style="display:flex;justify-content:center;align-items:center;height:300px;background:var(--bg-surface-raised);border-radius:var(--radius-lg);border:1px dashed var(--border-primary);">
          <div style="text-align:center;color:var(--text-muted);">
            <i data-lucide="map" style="width:48px;height:48px;margin-bottom:var(--space-3);opacity:0.5;"></i>
            <div>Interactive 3D Digital Twin visualization would render here.<br>Currently running in lightweight UI mode.</div>
          </div>
        </div>
      </div>
    `;
  }

  function runSimulation() {
    const btn = document.getElementById('run-sim-btn');
    const results = document.getElementById('sim-results');
    
    btn.innerHTML = '<i data-lucide="loader-2" class="animate-spin"></i> Running Simulation...';
    btn.classList.add('disabled');
    lucide.createIcons();
    
    setTimeout(() => {
      btn.innerHTML = '<i data-lucide="play"></i> Run Simulation';
      btn.classList.remove('disabled');
      results.style.display = 'block';
      results.classList.add('animate-fade-in-up');
      lucide.createIcons();
      
      // Scroll to results
      results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 1500);
  }

  function afterRender() {}

  return { render, afterRender, runSimulation };
})();

window.DigitalTwinModule = DigitalTwinModule;

