// ============================================================
// WELLZY — AI Hospital Command Center Module
// Phase 4 Implementation
// ============================================================

const CommandCenter = (() => {
  let efficiencyChart = null;

  function render() {
    const stats = DemoData.hospitalStats;
    const insights = DemoData.aiInsights.slice(0, 3); // Get top 3 insights
    const opd = DemoData.opdQueue;
    
    return `
      <!-- Top Overview Stats -->
      <div class="dashboard-grid grid-cols-7" style="margin-bottom: var(--space-6);">
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Beds Occupied</span>
            <div class="stat-card-icon" style="background:var(--brand-primary-glow);color:var(--brand-primary);"><i data-lucide="bed-double"></i></div>
          </div>
          <div class="stat-card-value">${stats.occupiedBeds} <span style="font-size:var(--text-sm);color:var(--text-muted);font-weight:normal;">/ ${stats.totalBeds}</span></div>
          <div class="stat-card-sub">
            <span class="stat-card-trend up"><i data-lucide="trending-up"></i> +4</span>
            <span>since morning</span>
          </div>
        </div>
        
        <div class="stat-card" style="border-color:var(--status-critical-border);">
          <div class="stat-card-header">
            <span class="stat-card-label">ICU Occupancy</span>
            <div class="stat-card-icon" style="background:var(--status-critical-bg);color:var(--status-critical);"><i data-lucide="activity"></i></div>
          </div>
          <div class="stat-card-value" style="color:var(--status-critical);">${stats.icuOccupancy}%</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend down"><i data-lucide="alert-circle"></i> High</span>
            <span>46/50 beds</span>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">OT Utilization</span>
            <div class="stat-card-icon" style="background:var(--status-success-bg);color:var(--status-success);"><i data-lucide="scissors"></i></div>
          </div>
          <div class="stat-card-value">${stats.otUtilization}%</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend up"><i data-lucide="trending-up"></i> +2%</span>
            <span>vs yesterday</span>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">OPD Waiting</span>
            <div class="stat-card-icon" style="background:var(--status-warning-bg);color:var(--status-warning);"><i data-lucide="users"></i></div>
          </div>
          <div class="stat-card-value">${stats.opdWaiting}</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend down"><i data-lucide="clock"></i> ${stats.opdAvgWait}m avg</span>
            <span>wait time</span>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Emergency</span>
            <div class="stat-card-icon" style="background:var(--status-critical-bg);color:var(--status-critical);"><i data-lucide="ambulance"></i></div>
          </div>
          <div class="stat-card-value">${stats.emergencyActive}</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend down"><i data-lucide="trending-up"></i> Surge Pred.</span>
            <span>6PM-10PM</span>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Radiology Queue</span>
            <div class="stat-card-icon" style="background:var(--brand-secondary-light);color:var(--bg-primary);"><i data-lucide="scan"></i></div>
          </div>
          <div class="stat-card-value">${stats.radiologyPending}</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend down"><i data-lucide="trending-up"></i> +12</span>
            <span>MRI bottleneck</span>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Pending Claims</span>
            <div class="stat-card-icon" style="background:rgba(139, 92, 246, 0.15);color:var(--brand-accent);"><i data-lucide="indian-rupee"></i></div>
          </div>
          <div class="stat-card-value">${Formatters.rupee(stats.claimsPending, true)}</div>
          <div class="stat-card-sub">
            <span class="stat-card-trend down"><i data-lucide="alert-triangle"></i> 8 High Risk</span>
            <span>denial probability</span>
          </div>
        </div>
      </div>

      <div class="dashboard-grid grid-cols-3" style="gap: var(--space-6);">
        
        <!-- Left Column: Efficiency & Insights -->
        <div class="grid-span-1" style="display:flex;flex-direction:column;gap:var(--space-6);">
          
          <!-- Efficiency Score Panel -->
          <div class="panel">
            <div class="panel-header" style="margin-bottom:0;">
              <h2 class="panel-title">Hospital Efficiency Score</h2>
              <button class="navbar-icon-btn btn-sm"><i data-lucide="more-horizontal"></i></button>
            </div>
            
            <div class="efficiency-score">
              <div class="score-ring">
                <svg viewBox="0 0 100 100">
                  <circle class="score-ring-bg" cx="50" cy="50" r="45"></circle>
                  <circle class="score-ring-fill" id="efficiency-ring" cx="50" cy="50" r="45" stroke-dasharray="283" stroke-dashoffset="283"></circle>
                </svg>
                <div class="score-value">
                  <div class="score-number">${stats.efficiencyScore}</div>
                  <div class="score-max">/ 100</div>
                </div>
              </div>
              <div class="score-details">
                <div class="score-trend">
                  ${stats.efficiencyTrend.map((val, i) => `
                    <div class="score-trend-point">
                      <span class="score-trend-val">${val}</span>
                      <span class="score-trend-label">D-${stats.efficiencyTrend.length - 1 - i}</span>
                    </div>
                    ${i < stats.efficiencyTrend.length - 1 ? '<i data-lucide="chevron-right" class="score-trend-arrow"></i>' : ''}
                  `).join('')}
                </div>
                <div class="progress-bar" style="margin-bottom:8px;">
                  <div class="progress-bar-fill success" style="width: 88%"></div>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);">
                  <span>Revenue: 88</span>
                  <span>Staff: 80</span>
                  <span>ICU: 76</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Morning Briefing -->
          <div class="panel">
            <h2 class="panel-title" style="margin-bottom:var(--space-4);">
              <i data-lucide="coffee" style="color:var(--status-warning);"></i> Welsy Morning Briefing
            </h2>
            
            <div class="briefing-section">
              <div class="briefing-category">
                <span class="briefing-count critical">${DemoData.morningBriefing.critical.length}</span> Critical Issues
              </div>
              <ul class="insight-reason-list" style="padding-left:32px;">
                <li>${DemoData.morningBriefing.critical[0]}</li>
                <li>${DemoData.morningBriefing.critical[1]}</li>
              </ul>
            </div>
            
            <div class="briefing-section">
              <div class="briefing-category">
                <span class="briefing-count warning">${DemoData.morningBriefing.operational.length}</span> Operational Risks
              </div>
              <ul class="insight-reason-list" style="padding-left:32px;">
                <li>${DemoData.morningBriefing.operational[0]}</li>
                <li>${DemoData.morningBriefing.operational[1]}</li>
              </ul>
            </div>
            
            <div class="briefing-section" style="margin-bottom:0;">
              <div class="briefing-category">
                <span class="briefing-count success">${DemoData.morningBriefing.opportunities.length}</span> Optimization Opportunities
              </div>
              <ul class="insight-reason-list" style="padding-left:32px;">
                <li>${DemoData.morningBriefing.opportunities[0]}</li>
                <li>${DemoData.morningBriefing.opportunities[1]}</li>
              </ul>
            </div>
          </div>
          
        </div>

        <!-- Middle & Right Columns: AI Insights & Patient Flow -->
        <div class="grid-span-2" style="display:flex;flex-direction:column;gap:var(--space-6);">
          
          <!-- AI Insight Panel -->
          <div class="panel" style="background:var(--bg-surface-overlay); border-color:var(--brand-primary); box-shadow:var(--shadow-glow);">
            <div class="panel-header">
              <h2 class="panel-title">
                <i data-lucide="sparkles" style="color:var(--brand-primary-light);"></i>
                Welsy AI Insights
              </h2>
              <span class="badge badge-info">3 Active</span>
            </div>
            
            <div class="insights-container">
              ${insights.map(insight => `
                <div class="insight-card ${insight.severity}">
                  <div class="insight-header">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span class="insight-badge ${insight.severity}">${insight.severity === 'critical' ? 'CRITICAL' : (insight.severity === 'warning' ? 'OPERATIONAL RISK' : 'OPTIMIZATION')}</span>
                      <span style="font-size:var(--text-sm);font-weight:600;color:var(--text-primary);">${insight.title}</span>
                    </div>
                    <span class="insight-time">${insight.time}</span>
                  </div>
                  
                  <div class="insight-message">«${insight.message}»</div>
                  
                  <div class="insight-reason">
                    <div class="insight-reason-title">Reason:</div>
                    <ul class="insight-reason-list">
                      ${insight.reasons.map(r => `<li>${r}</li>`).join('')}
                    </ul>
                  </div>
                  
                  <div class="insight-recommendation">
                    <div class="insight-recommendation-label">Recommended Action:</div>
                    <div class="insight-recommendation-text">«${insight.recommendation}»</div>
                  </div>
                  
                  <div class="insight-actions">
                    <button class="btn btn-primary btn-sm">${insight.actions[1]}</button>
                    <button class="btn btn-secondary btn-sm">${insight.actions[0]}</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
          
          <!-- Patient Flow Pipeline -->
          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title">Patient Flow Command Center</h2>
              <button class="btn btn-ghost btn-sm" onclick="WellzyRouter.navigate('patients')">View Detail <i data-lucide="arrow-right"></i></button>
            </div>
            
            <div class="flow-pipeline">
              <div class="flow-node">
                <div class="flow-node-count">38</div>
                <div class="flow-node-label">Registration</div>
                <div class="flow-node-wait">Avg: 12m</div>
              </div>
              <i data-lucide="arrow-right" class="flow-connector"></i>
              
              <div class="flow-node bottleneck">
                <div class="flow-node-count">247</div>
                <div class="flow-node-label">OPD Queue</div>
                <div class="flow-node-wait" style="color:var(--status-warning);">Avg: 42m</div>
              </div>
              <i data-lucide="arrow-right" class="flow-connector"></i>
              
              <div class="flow-node bottleneck">
                <div class="flow-node-count">112</div>
                <div class="flow-node-label">Diagnostics</div>
                <div class="flow-node-wait" style="color:var(--status-warning);">MRI Wait: 3h</div>
              </div>
              <i data-lucide="arrow-right" class="flow-connector"></i>
              
              <div class="flow-node">
                <div class="flow-node-count">14</div>
                <div class="flow-node-label">Admission Pending</div>
                <div class="flow-node-wait">Avg: 2h</div>
              </div>
              <i data-lucide="arrow-right" class="flow-connector"></i>
              
              <div class="flow-node">
                <div class="flow-node-count">412</div>
                <div class="flow-node-label">IPD/ICU</div>
                <div class="flow-node-wait">Occupancy: 82%</div>
              </div>
              <i data-lucide="arrow-right" class="flow-connector"></i>
              
              <div class="flow-node">
                <div class="flow-node-count">37</div>
                <div class="flow-node-label">Discharge Ready</div>
                <div class="flow-node-wait">8 blocked</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;
  }

  function afterRender() {
    // Animate Efficiency Ring
    setTimeout(() => {
      const ring = document.getElementById('efficiency-ring');
      if (ring) {
        const score = DemoData.hospitalStats.efficiencyScore;
        const circumference = 2 * Math.PI * 45; // 283
        const offset = circumference - (score / 100) * circumference;
        ring.style.strokeDashoffset = offset;
      }
    }, 100);
  }

  return {
    render,
    afterRender
  };
})();

window.CommandCenter = CommandCenter;

