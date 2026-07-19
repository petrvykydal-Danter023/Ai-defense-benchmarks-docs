// Defense AI Arena - Main Application Logic
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initSearch();
  renderOverviewMetrics();
  renderMilestones();
  renderScenarios();
  renderPricing();
  renderRoadmap();
  renderRiskMatrix();
  renderSecondaryRevenue();
  renderPriorityMatrix();
  renderMoatPillars();
  renderCommunityAssets();
  renderEngineExtensions();
  renderVcStrategy();
  renderGovEmbedding();
  renderUxDetails();
  renderKpis();
  renderConceptValidation();
  renderPicksAndShovels();
  renderTechStack();
  renderFeaturesAndSpecs();
  initCalculator();
  initCharts();
  initMarkdownReader();
  initMermaid();
});

// Theme Management
function initTheme() {
  const toggleBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    // Re-render charts on theme change for appropriate colors
    initCharts();
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#themeToggle i');
  if (icon) {
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

// Tab Navigation
function initNavigation() {
  const navButtons = document.querySelectorAll('.nav-item button');
  const tabPanes = document.querySelectorAll('.tab-pane');

  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tabId = button.getAttribute('data-tab');

      // Update active nav button
      navButtons.forEach(btn => btn.parentElement.classList.remove('active'));
      button.parentElement.classList.add('active');

      // Update active tab pane
      tabPanes.forEach(pane => {
        if (pane.id === tabId) {
          pane.classList.add('active');
        } else {
          pane.classList.remove('active');
        }
      });

      // Scroll to top of content
      document.querySelector('.app-content').scrollTop = 0;
    });
  });
}

// Global Search across tabs and text
function initSearch() {
  const searchInput = document.getElementById('globalSearch');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
      clearHighlights();
      return;
    }

    // Highlighting matching elements in current tab
    const activePane = document.querySelector('.tab-pane.active');
    if (!activePane) return;

    const cards = activePane.querySelectorAll('.card, .scenario-card, .milestone-item, .pricing-card, .doc-body p, .doc-body li');
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (text.includes(query)) {
        card.style.opacity = '1';
        card.style.transform = 'scale(1.01)';
      } else {
        card.style.opacity = '0.3';
        card.style.transform = 'none';
      }
    });
  });
}

function clearHighlights() {
  const cards = document.querySelectorAll('.card, .scenario-card, .milestone-item, .pricing-card, .doc-body p, .doc-body li');
  cards.forEach(card => {
    card.style.opacity = '1';
    card.style.transform = 'none';
  });
}

// Render Overview Metrics
function renderOverviewMetrics() {
  const container = document.getElementById('overviewMetrics');
  if (!container) return;

  const data = window.DOCS_DATA.metrics;
  const metrics = [
    { label: 'Obranný AI Trh v EU', val: data.marketSize, icon: 'fa-chart-pie', color: 'blue', note: data.marketGrowth },
    { label: 'NATO "Drone Edge"', val: data.natoInitiative, icon: 'fa-shield-halved', color: 'cyan', note: '5letý budget' },
    { label: 'EU EDDI (Drone Wall)', val: data.euEddiBudget, icon: 'fa-border-all', color: 'emerald', note: 'Readiness 2030' },
    { label: 'EU-UA Drone Deal', val: data.ukraineDeal, icon: 'fa-handshake', color: 'amber', note: 'Reálné bojové testy' },
    { label: 'Readiness Scan SLA', val: `${data.readinessScanHours}h`, icon: 'fa-bolt', color: 'purple', note: 'Credibility Bootstrap' }
  ];

  container.innerHTML = metrics.map(m => `
    <div class="metric-card">
      <div class="metric-icon ${m.color}">
        <i class="fa-solid ${m.icon}"></i>
      </div>
      <div class="metric-data">
        <div class="val">${m.val}</div>
        <div class="lbl">${m.label} <span style="font-size:0.7em; color:var(--accent-cyan);">(${m.note})</span></div>
      </div>
    </div>
  `).join('');
}

// Render Macro Milestones
function renderMilestones() {
  const container = document.getElementById('macroMilestonesList');
  if (!container) return;

  const milestones = window.DOCS_DATA.macromilestones;
  container.innerHTML = milestones.map(m => `
    <div class="milestone-item">
      <div class="milestone-header">
        <span class="milestone-title"><i class="fa-solid fa-flag-checkered" style="color:var(--accent-cyan); margin-right:6px;"></i> ${m.title}</span>
        <span class="milestone-budget">${m.budget}</span>
      </div>
      <div class="milestone-desc">
        <strong>${m.program}:</strong> ${m.focus}
      </div>
    </div>
  `).join('');
}

// Render Scenarios
function renderScenarios() {
  const container = document.getElementById('scenariosGrid');
  if (!container) return;

  const scenarios = window.DOCS_DATA.scenarios;
  container.innerHTML = scenarios.map(s => `
    <div class="scenario-card">
      <div>
        <div class="scenario-header">
          <div class="scenario-icon-wrapper">
            <i class="fa-solid ${s.icon}"></i>
          </div>
          <div class="scenario-title-box">
            <span>Scénář #${s.number} • ${s.type}</span>
            <h3>${s.title}</h3>
          </div>
        </div>
        <div class="scenario-desc">${s.desc}</div>
      </div>
      <div class="scenario-footer">
        <span class="scenario-metric"><i class="fa-solid fa-gauge-high"></i> ${s.keyMetric}</span>
        <span class="badge ${s.difficulty === 'Kritická' ? 'badge-warning' : 'badge-primary'}">${s.difficulty} Náročnost</span>
      </div>
    </div>
  `).join('');
}

// Render Pricing Tiers
function renderPricing() {
  const container = document.getElementById('pricingGrid');
  if (!container) return;

  const tiers = window.DOCS_DATA.pricingTiers;
  container.innerHTML = tiers.map(t => `
    <div class="pricing-card ${t.recommended ? 'recommended' : ''}">
      ${t.recommended ? '<div class="recommended-ribbon">Vlajková nabídka</div>' : ''}
      <div class="pricing-title">${t.name}</div>
      <div class="pricing-subtitle">${t.subtitle}</div>
      <div class="pricing-amount">${t.price}</div>
      <div class="pricing-duration"><i class="fa-regular fa-clock"></i> ${t.duration}</div>
      <ul class="pricing-features">
        ${t.features.map(f => `<li><i class="fa-solid fa-circle-check"></i> ${f}</li>`).join('')}
      </ul>
      <button class="btn ${t.recommended ? 'btn-primary' : 'btn-outline'}" onclick="openContactModal('${t.name}')">
        ${t.cta}
      </button>
    </div>
  `).join('');
}

// Render Secondary Revenue Options
function renderSecondaryRevenue() {
  const container = document.getElementById('secondaryRevenueGrid');
  if (!container) return;

  const items = window.DOCS_DATA.secondaryRevenue;
  container.innerHTML = items.map(item => `
    <div class="card" style="padding:1.1rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem;">
        <strong style="color:var(--text-primary); font-size:0.95rem;">${item.name}</strong>
        <span class="badge badge-success">${item.price}</span>
      </div>
      <p style="font-size:0.825rem; color:var(--text-secondary); margin:0;">${item.desc}</p>
    </div>
  `).join('');
}

// Render Roadmap
function renderRoadmap() {
  const container = document.getElementById('roadmapTimeline');
  if (!container) return;

  const steps = window.DOCS_DATA.roadmap;
  container.innerHTML = steps.map(s => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-month">${s.month}</div>
        <div class="timeline-title">${s.title}</div>
        <p style="font-size:0.875rem; color:var(--text-secondary); margin:0;">${s.desc}</p>
      </div>
    </div>
  `).join('');
}

// Render Risk Matrix
function renderRiskMatrix() {
  const container = document.getElementById('riskMatrixBody');
  if (!container) return;

  const risks = window.DOCS_DATA.risks;
  container.innerHTML = risks.map(r => `
    <tr>
      <td><strong>${r.title}</strong></td>
      <td><span class="badge ${r.level === 'Vysoká' ? 'badge-risk-high' : 'badge-risk-med'}">${r.level}</span></td>
      <td><span class="badge ${r.impact === 'Kritický' ? 'badge-risk-high' : 'badge-risk-med'}">${r.impact}</span></td>
      <td style="font-size:0.875rem; color:var(--text-secondary);">${r.mitigation}</td>
    </tr>
  `).join('');
}

// Calculator Logic
function initCalculator() {
  const tierSelect = document.getElementById('calcTier');
  const scenarioPacks = document.getElementById('calcScenarioPacks');
  const retestCount = document.getElementById('calcRetests');
  const airgapCheck = document.getElementById('calcAirgap');
  const outputPrice = document.getElementById('calcTotalPrice');
  const outputDelivery = document.getElementById('calcDeliveryTime');

  if (!tierSelect) return;

  function recalculate() {
    let basePrice = 0;
    let days = 3;

    const tier = tierSelect.value;
    if (tier === 'scan') {
      basePrice = 0; // Free / Case study
      days = 3;
    } else if (tier === 'full') {
      basePrice = 25000;
      days = 7;
    } else if (tier === 'saas') {
      basePrice = 400; // Monthly
      days = 1;
    } else if (tier === 'enterprise') {
      basePrice = 150000;
      days = 14;
    }

    const packs = parseInt(scenarioPacks.value || 0) * 3500;
    const retests = parseInt(retestCount.value || 0) * 2500;
    const airgapExtra = airgapCheck.checked ? 15000 : 0;

    const total = basePrice + packs + retests + airgapExtra;

    if (tier === 'scan' && total === 0) {
      outputPrice.textContent = 'Zdarma / Case Study';
    } else if (tier === 'saas') {
      outputPrice.textContent = `€${total} / měsíc`;
    } else {
      outputPrice.textContent = `€${total.toLocaleString()}`;
    }

    outputDelivery.textContent = `Předpokládané vyhotovení: ${days} dnů`;
  }

  [tierSelect, scenarioPacks, retestCount, airgapCheck].forEach(el => {
    if (el) el.addEventListener('change', recalculate);
    if (el) el.addEventListener('input', recalculate);
  });

  recalculate();
}

// Contact / Action Modal
window.openContactModal = function(productName) {
  const modal = document.getElementById('contactModal');
  const title = document.getElementById('modalTitle');
  if (modal && title) {
    title.textContent = `Poptávka pro: ${productName}`;
    modal.classList.add('active');
  }
};

window.closeContactModal = function() {
  const modal = document.getElementById('contactModal');
  if (modal) modal.classList.remove('active');
};

// Initialize Chart.js charts
function initCharts() {
  if (typeof Chart === 'undefined') return;

  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const textColor = isDark ? '#94a3b8' : '#475569';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)';

  // Chart 1: Market & Financial Initiatives
  const ctxMarket = document.getElementById('chartMarket');
  if (ctxMarket) {
    if (window.chartMarketInstance) window.chartMarketInstance.destroy();
    window.chartMarketInstance = new Chart(ctxMarket, {
      type: 'bar',
      data: {
        labels: ['Obranný AI Trh (2026)', 'NATO Drone Edge', 'EU EDDI (Drone Wall)', 'EU-UA Drone Deal'],
        datasets: [{
          label: 'Rozpočet / Velikost (miliardy €)',
          data: [12.6, 36.8, 6.0, 1.0], // converted approx $40B to ~36.8B EUR
          backgroundColor: [
            'rgba(59, 130, 246, 0.7)',
            'rgba(6, 182, 212, 0.7)',
            'rgba(16, 185, 129, 0.7)',
            'rgba(245, 158, 11, 0.7)'
          ],
          borderColor: [
            '#3b82f6',
            '#06b6d4',
            '#10b981',
            '#f59e0b'
          ],
          borderWidth: 1.5,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (item) => `${item.raw} Miliard EUR`
            }
          }
        },
        scales: {
          x: { ticks: { color: textColor }, grid: { display: false } },
          y: { ticks: { color: textColor }, grid: { color: gridColor }, title: { display: true, text: 'Miliardy €', color: textColor } }
        }
      }
    });
  }

  // Chart 2: Conversion Sales Funnel
  const ctxFunnel = document.getElementById('chartFunnel');
  if (ctxFunnel) {
    if (window.chartFunnelInstance) window.chartFunnelInstance.destroy();
    window.chartFunnelInstance = new Chart(ctxFunnel, {
      type: 'doughnut',
      data: {
        labels: ['Kontaktovaný Lead', 'Kvalifikační Call', 'Nabídka Readiness Scanu', 'Podpis Scanu (72h)', 'Konverze Full Benchmark'],
        datasets: [{
          data: [100, 45, 30, 22, 10],
          backgroundColor: [
            'rgba(99, 102, 241, 0.8)',
            'rgba(59, 130, 246, 0.8)',
            'rgba(6, 182, 212, 0.8)',
            'rgba(16, 185, 129, 0.8)',
            'rgba(245, 158, 11, 0.8)'
          ]
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } }
        }
      }
    });
  }
}

// Render Markdown Reader Tab
function initMarkdownReader() {
  const masterplanBody = document.getElementById('docMasterPlanBody');
  const masterplanToc = document.getElementById('docMasterPlanToc');
  const bioBody = document.getElementById('docBioBody');
  const ideasBody = document.getElementById('docIdeasBody');
  const ideasCodingBody = document.getElementById('docIdeasCodingBody');
  const ideasFeaturesBody = document.getElementById('docIdeasFeaturesBody');

  if (masterplanBody && typeof marked !== 'undefined') {
    fetchMarkdownDocument('Defense_AI_Arena_Master_Plan.md', (html, toc) => {
      masterplanBody.innerHTML = html;
      masterplanToc.innerHTML = toc;
    });
  }

  if (bioBody && typeof marked !== 'undefined') {
    fetchMarkdownDocument('bio.md', (html) => {
      bioBody.innerHTML = html;
    });
  }

  if (ideasBody && typeof marked !== 'undefined') {
    fetchMarkdownDocument('ideas.md', (html) => {
      ideasBody.innerHTML = html;
    });
  }

  if (ideasCodingBody && typeof marked !== 'undefined') {
    fetchMarkdownDocument('ideas-coding.md', (html) => {
      ideasCodingBody.innerHTML = html;
    });
  }

  if (ideasFeaturesBody && typeof marked !== 'undefined') {
    fetchMarkdownDocument('ideas-featuresandspecs.md', (html) => {
      ideasFeaturesBody.innerHTML = html;
    });
  }
}

function fetchMarkdownDocument(filename, callback) {
  // Use embedded RAW markdown strings or fetch locally
  if (window.RAW_DOCS && window.RAW_DOCS[filename]) {
    const rawText = window.RAW_DOCS[filename];
    parseAndRenderMarkdown(rawText, callback);
  } else {
    fetch(filename)
      .then(res => res.text())
      .then(text => parseAndRenderMarkdown(text, callback))
      .catch(err => {
        console.error('Error loading markdown file:', err);
      });
  }
}

function parseAndRenderMarkdown(markdownText, callback) {
  const html = marked.parse(markdownText);
  
  // Extract headings for TOC
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;
  
  const headings = tempDiv.querySelectorAll('h1, h2, h3');
  let tocHtml = '<ul class="toc-list">';
  
  headings.forEach((h, index) => {
    const id = `heading-${index}`;
    h.id = id;
    const level = h.tagName.toLowerCase();
    const text = h.textContent;
    tocHtml += `<li><a href="#${id}" class="toc-${level}">${text}</a></li>`;
  });
  
  tocHtml += '</ul>';
  callback(tempDiv.innerHTML, tocHtml);
}

// Initialize Mermaid.js
function initMermaid() {
  if (typeof mermaid !== 'undefined') {
    mermaid.initialize({
      startOnLoad: true,
      theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'default' : 'dark',
      securityLevel: 'loose'
    });
  }
}

// ─── NEW RENDER FUNCTIONS ───────────────────────────────────────────────────

// Helper: small generic card
function smallCard(icon, title, desc, badge) {
  return `<div class="card" style="padding:1rem;">
    <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.4rem;">
      <i class="fa-solid ${icon}" style="color:var(--accent-cyan);width:18px;"></i>
      <strong style="font-size:0.9rem;">${title}</strong>
      ${badge ? `<span class="badge badge-success" style="margin-left:auto;font-size:0.7em;">${badge}</span>` : ''}
    </div>
    <p style="font-size:0.82rem;color:var(--text-secondary);margin:0;">${desc}</p>
  </div>`;
}

// Render Priority Matrix
function renderPriorityMatrix() {
  const d = window.DOCS_DATA.priorityMatrix;
  if (!d) return;

  const listHtml = (arr) => arr.map(i => `
    <div style="padding:0.75rem; background:var(--bg-card); border-radius:8px; margin-bottom:0.5rem;">
      <div style="font-weight:600; font-size:0.9rem; color:var(--text-primary); margin-bottom:0.2rem;">${i.item}</div>
      <div style="font-size:0.8rem; color:var(--text-secondary);">${i.detail}</div>
    </div>`).join('');

  const ci = document.getElementById('priorityImmediate');
  const c3 = document.getElementById('priority3to6');
  const cn = document.getElementById('priorityNorthStar');
  const kc = document.getElementById('kpisGrid');

  if (ci) ci.innerHTML = listHtml(d.immediate);
  if (c3) c3.innerHTML = listHtml(d.build3to6);
  if (cn) cn.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.5rem;">${listHtml(d.northStar)}</div>`;

  // KPIs in same tab
  const kpis = window.DOCS_DATA.kpis || [];
  if (kc) {
    kc.innerHTML = `<div style="overflow-x:auto;"><table class="doc-body risk-matrix-table" style="margin:0;">
      <thead><tr><th>Metrika</th><th>Formula</th><th>Kadence</th><th>Cíl</th></tr></thead>
      <tbody>${kpis.map(k => `<tr>
        <td><strong>${k.metric}</strong></td>
        <td style="font-size:0.8rem;color:var(--accent-cyan);">${k.formula}</td>
        <td><span class="badge badge-primary">${k.cadence}</span></td>
        <td style="font-size:0.8rem;">${k.target}</td>
      </tr>`).join('')}</tbody>
    </table></div>`;
  }
}

// Render Moat Pillars
function renderMoatPillars() {
  const items = window.DOCS_DATA.moatPillars || [];
  const c = document.getElementById('moatPillarsGrid');
  if (!c) return;
  c.innerHTML = items.map(m => `
    <div class="metric-card">
      <div class="metric-icon ${m.color}"><i class="fa-solid ${m.icon}"></i></div>
      <div class="metric-data">
        <div class="val" style="font-size:1rem;">${m.title}</div>
        <div class="lbl">${m.desc}</div>
      </div>
    </div>`).join('');
}

// Render Community Assets
function renderCommunityAssets() {
  const items = window.DOCS_DATA.communityAssets || [];
  const c = document.getElementById('communityAssetsGrid');
  if (!c) return;
  c.innerHTML = items.map(i => smallCard(i.icon, i.title, i.desc)).join('');
}

// Render Engine Extensions
function renderEngineExtensions() {
  const items = window.DOCS_DATA.engineExtensions || [];
  const c = document.getElementById('engineExtGrid');
  if (!c) return;
  c.innerHTML = items.map(i => `
    <div class="card" style="padding:1rem;">
      <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.4rem;">
        <i class="fa-solid ${i.icon}" style="color:var(--accent-purple);width:20px;font-size:1.1rem;"></i>
        <strong style="font-size:0.9rem;">${i.title}</strong>
        <span class="badge ${i.timeline === 'Dlouhodobě' ? 'badge-primary' : 'badge-success'}" style="margin-left:auto;font-size:0.7em;">${i.timeline}</span>
      </div>
      <p style="font-size:0.82rem;color:var(--text-secondary);margin:0;">${i.desc}</p>
    </div>`).join('');
}

// Render VC Strategy
function renderVcStrategy() {
  const d = window.DOCS_DATA.vcStrategy;
  if (!d) return;
  const core = document.getElementById('vcStrategyCore');
  const tact = document.getElementById('vcStrategyTactics');
  if (core) core.textContent = d.core;
  if (tact) tact.innerHTML = (d.tactics || []).map(t => `
    <div class="card" style="padding:1rem;">
      <strong style="font-size:0.9rem;">${t.tactic}</strong>
      <p style="font-size:0.82rem;color:var(--text-secondary);margin:0.3rem 0 0;">${t.detail}</p>
    </div>`).join('');
}

// Render Gov Embedding
function renderGovEmbedding() {
  const items = window.DOCS_DATA.govEmbedding || [];
  const c = document.getElementById('govEmbeddingGrid');
  if (!c) return;
  c.innerHTML = items.map(i => smallCard('fa-landmark', i.title, i.desc)).join('');
}

// Render UX Details
function renderUxDetails() {
  const items = window.DOCS_DATA.uxDetails || [];
  const c = document.getElementById('uxDetailsGrid');
  if (!c) return;
  c.innerHTML = items.map(i => smallCard(i.icon, i.title, i.desc)).join('');
}

// renderKpis is handled inside renderPriorityMatrix above
function renderKpis() { /* covered in renderPriorityMatrix */ }

// Render Concept Validation section
function renderConceptValidation() {
  const d = window.DOCS_DATA.conceptValidation;
  if (!d) return;

  const pitch = document.getElementById('picksPitch');
  if (pitch) pitch.textContent = d.pitch;

  const why = document.getElementById('whyItWorksGrid');
  if (why) {
    why.innerHTML = (d.whyItWorks || []).map(w => `
      <div class="card" style="padding:1rem;">
        <div style="font-weight:600; font-size:0.9rem; margin-bottom:0.3rem; color:var(--accent-cyan);">${w.title}</div>
        <p style="font-size:0.82rem; color:var(--text-secondary); margin:0;">${w.desc}</p>
      </div>`).join('');
  }

  const sp = d.conceptSprintProduct;
  if (sp) {
    const el = id => document.getElementById(id);
    if (el('sprintDesc')) el('sprintDesc').textContent = sp.desc;
    if (el('sprintPrice')) el('sprintPrice').textContent = sp.price;
    if (el('sprintTimeline')) el('sprintTimeline').textContent = sp.timeline;
    if (el('sprintTarget')) el('sprintTarget').textContent = sp.targetCustomer;
    if (el('sprintSteps')) {
      el('sprintSteps').innerHTML = (sp.steps || []).map((s, i) => `
        <div style="display:flex; gap:0.75rem; align-items:flex-start;">
          <div style="min-width:28px; height:28px; border-radius:50%; background:var(--accent-cyan); display:flex; align-items:center; justify-content:center; font-size:0.75rem; font-weight:700; color:#0f172a;">${i+1}</div>
          <div>
            <div style="font-weight:600; font-size:0.9rem; margin-bottom:0.15rem;">${s.step}</div>
            <div style="font-size:0.82rem; color:var(--text-secondary);">${s.detail}</div>
          </div>
        </div>`).join('');
    }
  }

  const bs = d.brandSeparation;
  if (bs) {
    const bp = document.getElementById('brandProblem');
    if (bp) bp.textContent = bs.problem;
    const bsol = document.getElementById('brandSolution');
    if (bsol) {
      bsol.innerHTML = (bs.solution || []).map((s, i) => `
        <div style="padding:1rem; background:var(--bg-card); border-radius:8px; border-top:3px solid ${i === 0 ? 'var(--accent-cyan)' : 'var(--accent-emerald)'};">
          <div style="font-weight:700; font-size:0.9rem; color:${i === 0 ? 'var(--accent-cyan)' : 'var(--accent-emerald)'}; margin-bottom:0.4rem;">${s.brand}</div>
          <div style="font-size:0.82rem; color:var(--text-secondary);">${s.role}</div>
        </div>`).join('');
    }
  }
}

// Render Picks & Shovels infrastructure products
function renderPicksAndShovels() {
  const items = window.DOCS_DATA.picksAndShovels || [];
  const c = document.getElementById('picksGrid');
  if (!c) return;

  const priorityColor = { 'Vysoká': 'var(--accent-emerald)', 'Střední': 'var(--accent-amber)', 'Dlouhodobě': 'var(--text-muted)' };
  const accentMap = { blue: 'var(--accent-blue)', cyan: 'var(--accent-cyan)', emerald: 'var(--accent-emerald)', purple: 'var(--accent-purple)', amber: 'var(--accent-amber)', rose: 'var(--accent-rose)' };

  c.innerHTML = items.map(item => `
    <div class="card" style="padding:1.1rem; border-left:3px solid ${accentMap[item.color] || 'var(--accent-cyan)'};">
      <div style="display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:0.5rem;">
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <i class="fa-solid ${item.icon}" style="color:${accentMap[item.color]}; font-size:1.1rem; width:20px;"></i>
          <strong style="font-size:0.95rem;">${item.name}</strong>
        </div>
        <span style="font-size:0.7rem; font-weight:700; color:${priorityColor[item.priority] || 'var(--text-muted)'}; white-space:nowrap; margin-left:0.5rem;">${item.priority}</span>
      </div>
      <p style="font-size:0.82rem; color:var(--text-secondary); margin:0 0 0.75rem;">${item.desc}</p>
      <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
        <span class="badge badge-success" style="font-size:0.72em;"><i class="fa-solid fa-coins" style="margin-right:4px;"></i>${item.revenue}</span>
        <span class="badge badge-primary" style="font-size:0.72em;"><i class="fa-regular fa-clock" style="margin-right:4px;"></i>${item.timeline}</span>
      </div>
    </div>`).join('');
}

// Render Tech Stack
function renderTechStack() {
  const stack = window.DOCS_DATA.techStack;
  const c = document.getElementById('techStackGrid');
  if (!stack || !c) return;

  const accentMap = { blue: 'var(--accent-blue)', cyan: 'var(--accent-cyan)', emerald: 'var(--accent-emerald)', purple: 'var(--accent-purple)', amber: 'var(--accent-amber)', rose: 'var(--accent-rose)' };

  c.innerHTML = stack.map(cat => `
    <div class="card" style="padding:1.25rem;">
      <div style="display:flex; align-items:center; gap:0.6rem; margin-bottom:1rem; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:0.75rem;">
        <i class="fa-solid ${cat.icon}" style="color:${accentMap[cat.color]}; font-size:1.25rem;"></i>
        <h3 style="font-size:1rem; margin:0; color:var(--text-primary); font-weight:600;">${cat.category}</h3>
      </div>
      <div style="display:flex; flex-direction:column; gap:0.75rem;">
        ${cat.items.map(item => `
          <div>
            <strong style="font-size:0.85rem; color:var(--text-primary); display:block; margin-bottom:0.15rem;">${item.name}</strong>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin:0;">${item.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

// Render Core Features & Specs
function renderFeaturesAndSpecs() {
  const data = window.DOCS_DATA.featuresAndSpecs;
  const modC = document.getElementById('featuresModulesGrid');
  const prioC = document.getElementById('featuresPrioritiesList');
  if (!data || !modC || !prioC) return;

  // Render Modules
  modC.innerHTML = data.modules.map(mod => `
    <div class="card" style="padding:1rem;">
      <div style="display:flex; align-items:flex-start; gap:0.5rem; margin-bottom:0.5rem;">
        <span class="badge badge-primary" style="font-size:0.7rem; padding:0.1rem 0.4rem; height:fit-content;">Modul ${mod.id}</span>
        <h4 style="margin:0; font-size:0.95rem; color:var(--accent-cyan); font-weight:600;">${mod.title}</h4>
      </div>
      <p style="font-size:0.8rem; color:var(--text-secondary); margin:0 0 0.75rem;">${mod.desc}</p>
      <ul style="margin:0; padding-left:1.2rem; font-size:0.8rem; color:var(--text-primary);">
        ${mod.items.map(item => `<li style="margin-bottom:0.25rem;">${item}</li>`).join('')}
      </ul>
    </div>
  `).join('');

  // Render Priorities
  prioC.innerHTML = data.priorities.map(prio => {
    let badgeClass = 'badge-primary';
    if (prio.type === 'Must-have') badgeClass = 'badge-danger';
    else if (prio.type.includes('Nice-to-have')) badgeClass = 'badge-success';
    else if (prio.type.includes('Rok 2')) badgeClass = 'badge-warning';

    return `
    <div class="card" style="padding:0.75rem 1rem; border-left: 2px solid var(--accent-blue);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.25rem;">
        <strong style="font-size:0.9rem; color:var(--text-primary);">${prio.feature}</strong>
        <span class="badge ${badgeClass}" style="font-size:0.65rem;">${prio.type}</span>
      </div>
      <p style="font-size:0.8rem; color:var(--text-secondary); margin:0;">${prio.desc}</p>
    </div>
    `;
  }).join('');
}

