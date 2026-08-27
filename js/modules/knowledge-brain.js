// ============================================================
// WELLZY — Knowledge Brain Module
// Phase 9 Implementation
// ============================================================

const KnowledgeBrainModule = (() => {
  function render() {
    const entries = DemoData.knowledgeEntries;

    return `
      <div class="dashboard-grid grid-cols-3" style="gap: var(--space-6); margin-bottom: var(--space-6);">
        <!-- Search & Ask Interface -->
        <div class="grid-span-2 panel" style="display:flex;flex-direction:column;">
          <div class="panel-header" style="border-bottom:none;padding-bottom:0;">
            <h2 class="panel-title">
              <i data-lucide="brain-circuit" style="color:var(--brand-primary-light);"></i>
              Hospital Knowledge Brain
            </h2>
          </div>
          
          <div style="padding:var(--space-4);">
            <div style="position:relative;margin-bottom:var(--space-4);">
              <i data-lucide="search" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--text-muted);"></i>
              <input type="text" class="input" style="padding-left:40px;font-size:var(--text-md);height:48px;" placeholder="Ask any policy, SOP, or clinical protocol (e.g., 'What is the ICU admission criteria?')">
              <button class="btn btn-primary" style="position:absolute;right:4px;top:4px;bottom:4px;padding:0 16px;">Ask Welsy</button>
            </div>
            
            <div style="display:flex;gap:var(--space-2);flex-wrap:wrap;margin-bottom:var(--space-6);">
              <span style="font-size:12px;color:var(--text-muted);margin-right:8px;align-self:center;">Suggested:</span>
              <span class="badge badge-neutral" style="cursor:pointer;border:1px solid var(--border-primary);">Cashless Surgery Process</span>
              <span class="badge badge-neutral" style="cursor:pointer;border:1px solid var(--border-primary);">NABH Discharge Rules</span>
              <span class="badge badge-neutral" style="cursor:pointer;border:1px solid var(--border-primary);">Code Blue Protocol</span>
            </div>
            
            <!-- Example Answer (Static for demo) -->
            <div style="background:var(--bg-surface-raised);border:1px solid var(--brand-primary);border-radius:var(--radius-lg);padding:var(--space-5);">
              <div style="display:flex;align-items:center;gap:var(--space-2);margin-bottom:var(--space-3);">
                <i data-lucide="sparkles" style="color:var(--brand-primary-light);"></i>
                <span style="font-weight:600;color:var(--text-primary);">Welsy Answer</span>
              </div>
              <div style="font-size:var(--text-sm);color:var(--text-secondary);line-height:1.6;margin-bottom:var(--space-4);">
                According to the <strong>Medical Director Guidelines</strong>, ICU admission criteria prioritize patients requiring continuous hemodynamic monitoring, mechanical ventilation, or vasopressor support. Patients with a Glasgow Coma Scale (GCS) < 8 or those requiring post-major surgery observation are also indicated.
              </div>
              <div style="font-size:11px;color:var(--text-muted);display:flex;gap:var(--space-4);border-top:1px solid var(--border-primary);padding-top:var(--space-3);">
                <span>Source: Hospital SOP v4.2</span>
                <span>Category: Clinical Protocol</span>
                <span>Last Updated: 12 Oct 2025</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Document Categories -->
        <div class="grid-span-1 panel">
          <div class="panel-header">
            <h2 class="panel-title">Indexed Documents</h2>
          </div>
          
          <div style="display:flex;flex-direction:column;gap:var(--space-3);">
            <div style="display:flex;justify-content:space-between;align-items:center;padding:var(--space-3);background:var(--bg-surface-raised);border-radius:var(--radius-md);">
              <div style="display:flex;align-items:center;gap:var(--space-2);">
                <i data-lucide="file-text" style="color:var(--brand-primary-light);"></i>
                <span style="font-weight:500;">Clinical Protocols</span>
              </div>
              <span class="badge badge-neutral">142 Docs</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:var(--space-3);background:var(--bg-surface-raised);border-radius:var(--radius-md);">
              <div style="display:flex;align-items:center;gap:var(--space-2);">
                <i data-lucide="shield-check" style="color:var(--status-success);"></i>
                <span style="font-weight:500;">NABH Standards</span>
              </div>
              <span class="badge badge-neutral">58 Docs</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:var(--space-3);background:var(--bg-surface-raised);border-radius:var(--radius-md);">
              <div style="display:flex;align-items:center;gap:var(--space-2);">
                <i data-lucide="indian-rupee" style="color:var(--status-warning);"></i>
                <span style="font-weight:500;">Billing & Insurance</span>
              </div>
              <span class="badge badge-neutral">84 Docs</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:var(--space-3);background:var(--bg-surface-raised);border-radius:var(--radius-md);">
              <div style="display:flex;align-items:center;gap:var(--space-2);">
                <i data-lucide="users" style="color:var(--text-secondary);"></i>
                <span style="font-weight:500;">HR & Admin SOPs</span>
              </div>
              <span class="badge badge-neutral">215 Docs</span>
            </div>
          </div>
          
          <button class="btn btn-secondary" style="width:100%;margin-top:var(--space-4);"><i data-lucide="upload"></i> Upload New Document</button>
        </div>
      </div>
      
      <!-- Recent Updates -->
      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Recently Indexed Knowledge</h2>
        </div>
        
        <table class="data-table">
          <thead>
            <tr>
              <th>Document Title</th>
              <th>Category</th>
              <th>Source</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${entries.map(e => `
              <tr>
                <td style="font-weight:500;color:var(--text-primary);">${e.title}</td>
                <td><span class="badge badge-neutral">${e.category}</span></td>
                <td style="color:var(--text-secondary);">${e.source}</td>
                <td>
                  <button class="btn btn-ghost btn-sm">View Details</button>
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

window.KnowledgeBrainModule = KnowledgeBrainModule;

