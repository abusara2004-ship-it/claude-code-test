// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
    updateExtractBtn();
  });
});

// File upload
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const filePreview = document.getElementById('file-preview');
const fileName = document.getElementById('file-name');
const clearFile = document.getElementById('clear-file');
let selectedFile = null;

dropZone.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('drag-over'); });
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
dropZone.addEventListener('drop', e => {
  e.preventDefault();
  dropZone.classList.remove('drag-over');
  if (e.dataTransfer.files.length) setFile(e.dataTransfer.files[0]);
});
fileInput.addEventListener('change', () => { if (fileInput.files.length) setFile(fileInput.files[0]); });
clearFile.addEventListener('click', () => { selectedFile = null; filePreview.classList.add('hidden'); dropZone.classList.remove('hidden'); updateExtractBtn(); });

function setFile(file) {
  selectedFile = file;
  fileName.textContent = file.name;
  filePreview.classList.remove('hidden');
  dropZone.classList.add('hidden');
  updateExtractBtn();
}

// Text input
document.getElementById('text-input').addEventListener('input', updateExtractBtn);

function updateExtractBtn() {
  const activeTab = document.querySelector('.tab.active').dataset.tab;
  const hasFile = activeTab === 'file' && selectedFile;
  const hasText = activeTab === 'text' && document.getElementById('text-input').value.trim().length > 10;
  document.getElementById('extract-btn').disabled = !(hasFile || hasText);
}

// Extract
document.getElementById('extract-btn').addEventListener('click', async () => {
  const activeTab = document.querySelector('.tab.active').dataset.tab;
  setLoading(true);
  hideError();
  hideResults();

  try {
    let response;
    if (activeTab === 'file') {
      const formData = new FormData();
      formData.append('report', selectedFile);
      response = await fetch('/api/extract', { method: 'POST', body: formData });
    } else {
      const text = document.getElementById('text-input').value.trim();
      response = await fetch('/api/extract-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
    }

    const result = await response.json();
    if (!response.ok || !result.success) {
      showError(result.error || 'Unknown error');
      return;
    }
    renderResults(result.data);
  } catch (err) {
    showError(err.message);
  } finally {
    setLoading(false);
  }
});

function setLoading(on) {
  const btn = document.getElementById('extract-btn');
  btn.querySelector('.btn-text').classList.toggle('hidden', on);
  btn.querySelector('.btn-spinner').classList.toggle('hidden', !on);
  btn.disabled = on;
}

function hideError() { document.getElementById('error-box').classList.add('hidden'); }
function showError(msg) {
  document.getElementById('error-msg').textContent = msg;
  document.getElementById('error-box').classList.remove('hidden');
}
function hideResults() { document.getElementById('results').classList.add('hidden'); }

function fmt(val, prefix = '') {
  if (val === null || val === undefined) return null;
  return `${prefix}${typeof val === 'number' ? val.toLocaleString() : val}`;
}

function renderResults(d) {
  const results = document.getElementById('results');
  results.classList.remove('hidden');

  // Meta
  const meta = [];
  if (d.reportDate) meta.push(d.reportDate);
  if (d.shift) meta.push(d.shift + ' shift');
  if (d.supervisor) meta.push('Supervisor: ' + d.supervisor);
  if (d.overallRating) meta.push('Rating: ' + d.overallRating);
  document.getElementById('results-meta').textContent = meta.join(' · ') || 'Report extracted';

  // Highlights
  if (d.rawHighlights && d.rawHighlights.length) {
    document.getElementById('highlights-card').classList.remove('hidden');
    const ul = document.getElementById('highlights-list');
    ul.innerHTML = d.rawHighlights.map(h => `<li>${h}</li>`).join('');
  }

  // Stats
  const cur = (d.sales && d.sales.currency) || '$';
  setStatValue('val-revenue', d.sales?.totalRevenue != null ? `${cur}${Number(d.sales.totalRevenue).toLocaleString()}` : null);
  setStatValue('val-transactions', fmt(d.sales?.transactions));
  setStatValue('val-avg', d.sales?.averageTransactionValue != null ? `${cur}${Number(d.sales.averageTransactionValue).toFixed(2)}` : null);
  setStatValue('val-customers', fmt(d.customerCount));

  // Staff
  renderCard('card-staff', 'detail-staff', () => {
    if (!d.staffOnDuty || !d.staffOnDuty.length) return null;
    return `<div class="tag-list">${d.staffOnDuty.map(s => `<span class="tag">${s}</span>`).join('')}</div>`;
  });

  // Cash
  renderCard('card-cash', 'detail-cash', () => {
    const c = d.cash;
    if (!c || (c.openingFloat == null && c.closingFloat == null)) return null;
    const rows = [];
    if (c.openingFloat != null) rows.push(['Opening Float', `${cur}${c.openingFloat}`]);
    if (c.closingFloat != null) rows.push(['Closing Float', `${cur}${c.closingFloat}`]);
    if (c.variance != null) {
      const varClass = c.variance < 0 ? 'color:#c62828' : c.variance > 0 ? 'color:#2e7d32' : '';
      rows.push(['Variance', `<span style="${varClass}">${c.variance > 0 ? '+' : ''}${cur}${c.variance}</span>`]);
    }
    return rows.map(([l, v]) => `<div class="kv-row"><span class="kv-label">${l}</span><span class="kv-value">${v}</span></div>`).join('');
  });

  // Sales breakdown
  renderCard('card-sales-breakdown', 'detail-sales-breakdown', () => {
    const s = d.sales;
    if (!s) return null;
    const rows = [];
    if (s.cashSales != null) rows.push(['Cash', `${cur}${Number(s.cashSales).toLocaleString()}`]);
    if (s.cardSales != null) rows.push(['Card / EFTPOS', `${cur}${Number(s.cardSales).toLocaleString()}`]);
    if (s.onlineSales != null) rows.push(['Online / Delivery', `${cur}${Number(s.onlineSales).toLocaleString()}`]);
    if (!rows.length) return null;
    return rows.map(([l, v]) => `<div class="kv-row"><span class="kv-label">${l}</span><span class="kv-value">${v}</span></div>`).join('');
  });

  // Top items
  renderCard('card-top-items', 'detail-top-items', () => {
    if (!d.topSellingItems || !d.topSellingItems.length) return null;
    return `<ul class="items-list">${d.topSellingItems.map((item, i) =>
      `<li><span><span class="item-rank">#${i+1}</span>${item.item}</span><span class="item-qty">×${item.quantity || '?'}</span></li>`
    ).join('')}</ul>`;
  });

  // Inventory
  renderCard('card-inventory', 'detail-inventory', () => {
    const inv = d.inventory;
    if (!inv) return null;
    let html = '';
    if (inv.outOfStockItems && inv.outOfStockItems.length) {
      html += `<p style="font-size:0.8rem;color:#777;margin-bottom:6px">OUT OF STOCK</p>`;
      html += `<div class="tag-list">${inv.outOfStockItems.map(i => `<span class="tag danger">${i}</span>`).join('')}</div>`;
    }
    if (inv.lowStockItems && inv.lowStockItems.length) {
      html += `<p style="font-size:0.8rem;color:#777;margin:10px 0 6px">LOW STOCK</p>`;
      html += `<div class="tag-list">${inv.lowStockItems.map(i => `<span class="tag warn">${i}</span>`).join('')}</div>`;
    }
    if (inv.wasteItems && inv.wasteItems.length) {
      html += `<p style="font-size:0.8rem;color:#777;margin:10px 0 6px">WASTE</p>`;
      html += `<div class="tag-list">${inv.wasteItems.map(i => `<span class="tag">${i}</span>`).join('')}</div>`;
    }
    if (inv.notes) html += `<p style="margin-top:10px;font-size:0.88rem;color:#555">${inv.notes}</p>`;
    return html || null;
  });

  // Incidents
  renderCard('card-incidents', 'detail-incidents', () => {
    if (!d.incidents || !d.incidents.length) return `<p class="empty-state">No incidents reported ✓</p>`;
    return `<ul class="incident-list">${d.incidents.map(i => `<li>${i}</li>`).join('')}</ul>`;
  });

  // Maintenance
  renderCard('card-maintenance', 'detail-maintenance', () => {
    if (!d.maintenanceIssues || !d.maintenanceIssues.length) return `<p class="empty-state">No maintenance issues ✓</p>`;
    return `<ul class="incident-list">${d.maintenanceIssues.map(i => `<li>${i}</li>`).join('')}</ul>`;
  });

  // Action items
  renderCard('card-actions', 'detail-actions', () => {
    if (!d.actionItems || !d.actionItems.length) return null;
    return `<ul class="incident-list">${d.actionItems.map(a => `<li>${a}</li>`).join('')}</ul>`;
  });

  // Supervisor notes
  renderCard('card-notes', 'detail-notes', () => {
    if (!d.supervisorNotes) return null;
    return `<div class="supervisor-notes">${d.supervisorNotes}</div>`;
  });

  // Raw JSON
  document.getElementById('raw-json').textContent = JSON.stringify(d, null, 2);

  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setStatValue(id, val) {
  document.getElementById(id).textContent = val || '—';
}

function renderCard(cardId, contentId, fn) {
  const html = fn();
  const card = document.getElementById(cardId);
  if (html) {
    document.getElementById(contentId).innerHTML = html;
    card.classList.remove('hidden');
  } else {
    card.classList.add('hidden');
  }
}

// Raw JSON toggle
document.getElementById('raw-toggle').addEventListener('click', () => {
  const el = document.getElementById('raw-json');
  const btn = document.getElementById('raw-toggle');
  el.classList.toggle('hidden');
  btn.textContent = el.classList.contains('hidden') ? 'Show Raw JSON ▼' : 'Hide Raw JSON ▲';
});

// Copy JSON
document.getElementById('copy-btn').addEventListener('click', () => {
  const text = document.getElementById('raw-json').textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('copy-btn');
    const orig = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = orig, 1500);
  });
});
