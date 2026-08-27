// ============================================================
// WELLZY — Emergency Surge Module
// Phase 8 Implementation
// ============================================================

const EmergencyModule = (() => {
  function render() {
    const surge = DemoData.emergencySurge;

    return `
      <div class="dashboard-grid grid-cols-3" style="gap: var(--space-6); margin-bottom: var(--space-6);">
        
        <!-- Emergency Surge Predictor -->
        <div class="grid-span-2 panel" style="background:var(--bg-surface-overlay);border-color:var(--status-critical-border);box-shadow:var(--shadow-glow-critical);">
          <div class="panel-header">
            <h2 class="panel-title">
              <i data-lucide="ambulance" style="color:var(--status-critical);"></i>
              AI Emergency Surge Predictor
            </h2>
            <span class="badge badge-critical pulse">High Alert</span>
          </div>
          
          <div style="display:flex;align-items:center;justify-content:space-between;padding:var(--space-4);background:rgba(239, 68, 68, 0.05);border:1px solid rgba(239, 68, 68, 0.2);border-radius:var(--radius-lg);margin-bottom:var(--space-6);">
            <div>
              <div style="font-size:var(--text-sm);color:var(--text-secondary);">Predicted Surge Window</div>
              <div style="font-size:var(--text-xl);font-weight:bold;color:var(--text-primary);">${surge.timeWindow}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:var(--text-sm);color:var(--text-secondary);">Probability</div>
              <div style="font-size:var(--text-3xl);font-weight:bold;color:var(--status-critical);">${surge.probability}%</div>
            </div>
          </div>
          
          <h3 style="font-size:var(--text-sm);font-weight:600;color:var(--text-secondary);margin-bottom:var(--space-3);">Surge Trend Visualization</h3>
          <div style="height:200px;margin-bottom:var(--space-4);">
            <canvas id="surgeChart"></canvas>
          </div>
          
          <div class="insight-recommendation" style="background:var(--bg-surface-raised);">
            <div class="insight-recommendation-label">Welsy Pre-emptive Action Plan</div>
            <ul class="insight-reason-list">
              ${surge.recommendations.map(r => `<li>${r}</li>`).join('')}
            </ul>
            <div style="display:flex;gap:var(--space-2);margin-top:var(--space-3);">
              <button class="btn btn-danger btn-sm" style="flex:1;">Activate Surge Protocol</button>
            </div>
          </div>
        </div>
        
        <!-- Active Emergency Cases -->
        <div class="grid-span-1 panel" style="display:flex;flex-direction:column;">
          <div class="panel-header">
            <h2 class="panel-title">Active Cases</h2>
          </div>
          
          <div style="flex:1;display:flex;flex-direction:column;gap:var(--space-3);">
            <!-- Mock active cases -->
            <div style="padding:var(--space-3);background:var(--bg-surface-raised);border-left:3px solid var(--status-critical);border-radius:var(--radius-md);">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <div style="font-size:var(--text-sm);font-weight:600;">PAT-4112</div>
                <span class="badge badge-critical" style="font-size:9px;">Triage Red</span>
              </div>
              <div style="font-size:12px;color:var(--text-secondary);margin-bottom:4px;">Acute Myocardial Infarction</div>
              <div style="font-size:11px;color:var(--text-tertiary);">Arrived: 12 mins ago • ECG Done</div>
            </div>
            
            <div style="padding:var(--space-3);background:var(--bg-surface-raised);border-left:3px solid var(--status-warning);border-radius:var(--radius-md);">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <div style="font-size:var(--text-sm);font-weight:600;">PAT-4115</div>
                <span class="badge badge-warning" style="font-size:9px;">Triage Orange</span>
              </div>
              <div style="font-size:12px;color:var(--text-secondary);margin-bottom:4px;">Stroke (Suspected)</div>
              <div style="font-size:11px;color:var(--text-tertiary);">Arrived: 25 mins ago • Waiting CT</div>
            </div>
            
            <div style="padding:var(--space-3);background:var(--bg-surface-raised);border-left:3px solid var(--brand-secondary);border-radius:var(--radius-md);">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <div style="font-size:var(--text-sm);font-weight:600;">PAT-4118</div>
                <span class="badge badge-neutral" style="font-size:9px;">Triage Yellow</span>
              </div>
              <div style="font-size:12px;color:var(--text-secondary);margin-bottom:4px;">Femur Fracture</div>
              <div style="font-size:11px;color:var(--text-tertiary);">Arrived: 45 mins ago • X-Ray Done</div>
            </div>
            
            <button class="btn btn-secondary btn-sm" style="margin-top:auto;">View All 18 Cases</button>
          </div>
        </div>
      </div>
    `;
  }

  function afterRender() {
    const surge = DemoData.emergencySurge;
    const ctx = document.getElementById('surgeChart');
    if (ctx) {
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: surge.historicalPattern.map(p => p.hour),
          datasets: [{
            label: 'Predicted Cases',
            data: surge.historicalPattern.map(p => p.cases),
            backgroundColor: surge.historicalPattern.map(p => 
              p.cases >= 15 ? 'rgba(239, 68, 68, 0.8)' : 
              p.cases >= 10 ? 'rgba(245, 158, 11, 0.8)' : 
              'rgba(59, 130, 246, 0.4)'
            ),
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { grid: { color: 'rgba(148, 163, 184, 0.1)' }, ticks: { color: '#94a3b8' } },
            x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
          }
        }
      });
    }
  }

  return { render, afterRender };
})();

window.EmergencyModule = EmergencyModule;

