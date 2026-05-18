'use strict';

// ── CONSTANTS & FURNITURE CATALOG DATA ──────────────────────────────────────────

const FURNITURE = [
  { id: 1,  name: 'Modern Sofa',      emoji: '🛋️', price: 25000, cat: 'Sofa',    desc: '3-seater premium framework', length: 6, width: 3, height: 2.5, woodType: "500", finish: "0" },
  { id: 2,  name: 'Wooden Bed',       emoji: '🛏️', price: 35000, cat: 'Bed',     desc: 'King size with designer headboard', length: 6.5, width: 6, height: 1.5, woodType: "500", finish: "0" },
  { id: 3,  name: 'Kitchen Cabinet',  emoji: '🗄️', price: 40000, cat: 'Cabinet', desc: 'Modular 8-door heavy shelving', length: 8, width: 2, height: 7, woodType: "150", finish: "50" },
  { id: 4,  name: 'Dining Table',     emoji: '🍽️', price: 18000, cat: 'Table',   desc: '6-seater dense sheesham wood', length: 5, width: 3, height: 2.5, woodType: "400", finish: "0" },
  { id: 5,  name: 'Wardrobe',         emoji: '👗', price: 32000, cat: 'Cabinet', desc: 'Sliding door, 4-panel vanity', length: 5, width: 2.2, height: 7, woodType: "150", finish: "50" },
  { id: 6,  name: 'Study Desk',       emoji: '📚', price: 12000, cat: 'Table',   desc: 'L-shaped with utility drawers', length: 4.5, width: 2.5, height: 2.5, woodType: "250", finish: "20" },
  { id: 7,  name: 'Coffee Table',     emoji: '☕', price:  8500, cat: 'Table',   desc: 'Rustic reclaimed walnut finish', length: 3, width: 2, height: 1.5, woodType: "400", finish: "20" },
  { id: 8,  name: 'Bookshelf',        emoji: '📖', price:  9500, cat: 'Shelf',   desc: '5-tier modular open shelf', length: 3.5, width: 1.2, height: 6, woodType: "250", finish: "0" },
  { id: 9,  name: 'TV Unit',          emoji: '📺', price: 15000, cat: 'Cabinet', desc: 'Wall-mounted console panel', length: 6, width: 1.5, height: 1.8, woodType: "150", finish: "50" },
  { id: 10, name: 'Rocking Chair',    emoji: '🪑', price: 11000, cat: 'Chair',   desc: 'Ergonomic hand-bent frame', length: 3, width: 2, height: 3.5, woodType: "500", finish: "20" },
  { id: 11, name: 'Shoe Rack',        emoji: '👟', price:  6500, cat: 'Shelf',   desc: '4-tier shuttered cabinet', length: 2.5, width: 1.2, height: 3, woodType: "250", finish: "0" },
  { id: 12, name: 'Dressing Table',   emoji: '🪞', price: 19000, cat: 'Table',   desc: 'With LED vanity mirror & stool', length: 3.5, width: 1.8, height: 5.5, woodType: "150", finish: "50" },
];

const STATIC_PORTFOLIO = [
  { emoji: '🏠', title: 'Sharma Residence',  meta: 'Bespoke Walnut Sofa, Beds & custom Wardrobes', year: '2025' },
  { emoji: '🏢', title: 'Nexus Headquarters',meta: 'Minimalist Reception desk & board room tables', year: '2025' },
  { emoji: '🍕', title: 'Pizza Romano Café', meta: 'Rustic bar counter & distressed pine shelves', year: '2024' },
  { emoji: '🛕', title: 'Auroville Ashram',  meta: 'Hand-carved premium Teak meditation panels', year: '2024' },
  { emoji: '🏥', title: 'St. Mary Clinic',    meta: 'Anti-microbial laminates, cabinets & seating', year: '2024' },
  { emoji: '🎓', title: 'Lotus Prep School', meta: 'Ergonomic library desk grids & book bins', year: '2023' },
];

// ── STATE MANAGEMENT & LOCAL STORAGE SYNC ──────────────────────────────────────

let favorites = new Set();
let savedQuotes = [];
let customPortfolio = [];
let activeCategory = 'All';
let currentProduct = null; // Store active product inside modal

function initStorage() {
  try {
    const savedFavs = localStorage.getItem('kk_favorites');
    if (savedFavs) {
      favorites = new Set(JSON.parse(savedFavs));
    }
    
    const quotes = localStorage.getItem('kk_quotes');
    if (quotes) {
      savedQuotes = JSON.parse(quotes);
    }
    
    const portfolio = localStorage.getItem('kk_portfolio');
    if (portfolio) {
      customPortfolio = JSON.parse(portfolio);
    }
  } catch (err) {
    console.error('Failed to load LocalStorage. Operating in-memory.', err);
  }
}

function syncFavorites() {
  try {
    localStorage.setItem('kk_favorites', JSON.stringify([...favorites]));
  } catch (err) {
    console.error('Failed to sync favorites', err);
  }
}

function syncQuotes() {
  try {
    localStorage.setItem('kk_quotes', JSON.stringify(savedQuotes));
  } catch (err) {
    console.error('Failed to sync quotes', err);
  }
}

function syncPortfolio() {
  try {
    localStorage.setItem('kk_portfolio', JSON.stringify(customPortfolio));
  } catch (err) {
    console.error('Failed to sync portfolio', err);
  }
}

// ── CORE UTILITY FUNCTIONS ───────────────────────────────────────────────────

function fmt(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN');
}

function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.innerHTML = `<i class="ti ti-check"></i> ${msg}`;
  t.classList.add('show');
  
  // Custom spring dynamic animation reset
  setTimeout(() => {
    t.classList.remove('show');
  }, 2500);
}

// ── APPLICATION NAVIGATION ───────────────────────────────────────────────────

function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
  
  if (id === 'favorites') {
    renderFavorites();
  } else if (id === 'portfolio') {
    buildPortfolio();
  }
}

// ── CATALOG FUNCTIONS ────────────────────────────────────────────────────────

function buildCatalog() {
  const cats = ['All', ...new Set(FURNITURE.map(f => f.cat))];
  document.getElementById('cats').innerHTML = cats.map(c =>
    `<div class="cat-pill${c === 'All' ? ' active' : ''}" onclick="setCategory('${c}',this)">${c}</div>`
  ).join('');
  renderCatalog(FURNITURE);
}

function setCategory(cat, el) {
  activeCategory = cat;
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  
  const q = document.querySelector('.search-bar input').value;
  filterCatalog(q);
}

function filterCatalog(q) {
  let items = FURNITURE;
  if (activeCategory !== 'All') {
    items = items.filter(f => f.cat === activeCategory);
  }
  if (q.trim()) {
    items = items.filter(f => f.name.toLowerCase().includes(q.toLowerCase()) || f.desc.toLowerCase().includes(q.toLowerCase()));
  }
  renderCatalog(items);
}

function renderCatalog(items) {
  const g = document.getElementById('catalog-grid');
  if (!items.length) {
    g.innerHTML = '<p class="empty-msg">No custom furniture designs found.</p>';
    return;
  }
  g.innerHTML = items.map(f => `
    <div class="card" onclick="openProductModal(${f.id})">
      <div class="card-img">${f.emoji}</div>
      <div class="card-info">
        <div class="card-name">${f.name}</div>
        <div class="card-desc">${f.desc}</div>
        <div class="card-price">${fmt(f.price)}</div>
        <div class="card-row">
          <span class="cat-tag">${f.cat}</span>
          <button class="fav-btn" onclick="event.stopPropagation(); toggleFav(${f.id},this)" title="Save Design">
            ${favorites.has(f.id) ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleFav(id, btn) {
  if (favorites.has(id)) {
    favorites.delete(id);
    btn.textContent = '🤍';
    showToast('Removed from saved designs');
  } else {
    favorites.add(id);
    btn.textContent = '❤️';
    showToast('Added to saved designs');
  }
  syncFavorites();
}

// ── PRODUCT DETAILS & DYNAMIC CALCULATOR MODAL ───────────────────────────────

function openProductModal(id) {
  const f = FURNITURE.find(p => p.id === id);
  if (!f) return;
  
  currentProduct = f;
  
  document.getElementById('m-emoji').textContent = f.emoji;
  document.getElementById('m-title').textContent = f.name;
  document.getElementById('m-desc').textContent = f.desc;
  
  // Set default customizable inputs
  document.getElementById('m-wood-type').value = f.woodType || "500";
  document.getElementById('m-finish').value = f.finish || "0";
  document.getElementById('m-length').value = f.length || 4;
  document.getElementById('m-width').value = f.width || 3;
  document.getElementById('m-height').value = f.height || 2.5;
  document.getElementById('m-waste').value = "1.10"; // Default 10% waste
  
  recalcModalPrice();
  
  document.getElementById('product-modal').classList.add('show');
}

function closeProductModal(event) {
  // If event is passed, close only on background tap
  if (event && event.target !== event.currentTarget) return;
  document.getElementById('product-modal').classList.remove('show');
  currentProduct = null;
}

function recalcModalPrice() {
  if (!currentProduct) return;
  
  const l = parseFloat(document.getElementById('m-length').value) || 0;
  const w = parseFloat(document.getElementById('m-width').value) || 0;
  const h = parseFloat(document.getElementById('m-height').value) || 0;
  
  const woodSel = document.getElementById('m-wood-type');
  const woodRate = parseFloat(woodSel.value) || 0;
  
  // Get active option's density (kg/m3) from data attribute
  const selectedWoodOpt = woodSel.options[woodSel.selectedIndex];
  const density = parseFloat(selectedWoodOpt.getAttribute('data-density')) || 650;
  
  const finishRate = parseFloat(document.getElementById('m-finish').value) || 0;
  const waste = parseFloat(document.getElementById('m-waste').value) || 1.10;
  
  // Real wood physics & volume
  const vol = l * w * h; // Cubic feet
  const totalVol = vol * waste;
  
  // Weight formula: cubic feet converted to cubic meters, multiplied by density (kg/m3)
  const volCubicMeter = totalVol * 0.0283168;
  const estWeight = volCubicMeter * density;
  
  // Coating Polish Surface Area (sqft) = 2*(L*W + W*H + L*H)
  const surfaceArea = 2 * (l * w + w * h + l * h);
  
  const materialCost = totalVol * woodRate;
  const finishCost = surfaceArea * finishRate;
  const totalCustomCost = materialCost + finishCost;
  
  // Update modal metrics
  document.getElementById('ms-vol').textContent = totalVol.toFixed(1) + ' cuft';
  document.getElementById('ms-weight').textContent = estWeight.toFixed(1) + ' kg';
  document.getElementById('ms-base').textContent = fmt(materialCost);
  document.getElementById('m-total-price').textContent = fmt(totalCustomCost);
}

function bridgeToQuote() {
  if (!currentProduct) return;
  
  // Extract custom parameters
  const l = parseFloat(document.getElementById('m-length').value) || 0;
  const w = parseFloat(document.getElementById('m-width').value) || 0;
  const h = parseFloat(document.getElementById('m-height').value) || 0;
  
  const woodSel = document.getElementById('m-wood-type');
  const woodName = woodSel.options[woodSel.selectedIndex].text.split('(')[0].trim();
  const finishSel = document.getElementById('m-finish');
  const finishName = finishSel.options[finishSel.selectedIndex].text.split('(')[0].trim();
  
  const totalVol = parseFloat(document.getElementById('ms-vol').textContent) || 0;
  const baseCost = parseFloat(document.getElementById('ms-base').textContent.replace(/[^\d]/g, '')) || 0;
  const estPrice = parseFloat(document.getElementById('m-total-price').textContent.replace(/[^\d]/g, '')) || 0;
  
  // Prepare data values for quote generator
  document.getElementById('q-name').value = "Client - Custom " + currentProduct.name;
  document.getElementById('q-desc').value = `${currentProduct.emoji} ${woodName} woodwork (${l}x${w}x${h} ft) with ${finishName}`;
  
  // Fill raw costs
  document.getElementById('q-mat').value = Math.round(estPrice);
  document.getElementById('q-lab').value = Math.round(estPrice * 0.25); // Default artisan labor: 25% of material
  document.getElementById('q-trans').value = 1500; // Flat transport default
  document.getElementById('q-margin').value = 15;  // Default 15% profit margin
  
  updateQuoteTotal();
  closeProductModal();
  
  // Route to the Quote tab and update styling
  const quoteBtn = document.getElementById('nav-quote');
  showPage('quote', quoteBtn);
  
  showToast('Custom project cost loaded to Quote tab!');
}

// ── ADVANCED CARPENTRY VOLUME & WEIGHT ESTIMATOR ────────────────────────────

function applyPreset() {
  const sel = document.getElementById('est-preset');
  const opt = sel.options[sel.selectedIndex];
  if (!opt.value) return;
  
  document.getElementById('el').value = opt.getAttribute('data-l');
  document.getElementById('ew').value = opt.getAttribute('data-w');
  document.getElementById('eh').value = opt.getAttribute('data-h');
  
  liveCalcEstimator();
}

function liveCalcEstimator() {
  const l = parseFloat(document.getElementById('el').value) || 0;
  const w = parseFloat(document.getElementById('ew').value) || 0;
  const h = parseFloat(document.getElementById('eh').value) || 0;
  
  const woodSel = document.getElementById('wood-type');
  const rate = parseFloat(woodSel.value) || 0;
  const density = parseFloat(woodSel.options[woodSel.selectedIndex].getAttribute('data-density')) || 650;
  const typeLabel = woodSel.options[woodSel.selectedIndex].text.split('(')[0].trim();
  
  const waste = parseFloat(document.getElementById('est-waste').value) || 1.10;
  const labor = parseFloat(document.getElementById('est-labor').value) || 0;
  
  const resultBox = document.getElementById('est-result');
  
  if (!l || !w || !h) {
    resultBox.classList.remove('show');
    return;
  }
  
  const surfaceArea = l * w;
  const vol = l * w * h;
  const totalVol = vol * waste;
  
  // Weight estimation
  const volCubicMeter = totalVol * 0.0283168;
  const weight = volCubicMeter * density;
  
  const matCost = totalVol * rate;
  const totalCost = matCost + labor;
  
  // Render results live
  document.getElementById('r-area').textContent = surfaceArea.toFixed(1) + ' sq ft';
  document.getElementById('r-vol').textContent  = totalVol.toFixed(1)  + ' cu ft';
  document.getElementById('r-weight').textContent = weight.toFixed(1) + ' kg (' + typeLabel + ')';
  document.getElementById('r-wood-cost').textContent = fmt(matCost);
  document.getElementById('r-lab-cost').textContent = fmt(labor);
  document.getElementById('r-cost').textContent = fmt(totalCost);
  
  resultBox.classList.add('show');
}

function calcEstimator() {
  // Save estimation to active quotes list under "Estimator"
  const l = parseFloat(document.getElementById('el').value) || 0;
  const w = parseFloat(document.getElementById('ew').value) || 0;
  const h = parseFloat(document.getElementById('eh').value) || 0;
  
  if (!l || !w || !h) {
    showToast('Please enter complete dimensions first');
    return;
  }
  
  const woodSel = document.getElementById('wood-type');
  const woodLabel = woodSel.options[woodSel.selectedIndex].text.split('(')[0].trim();
  const totalCost = document.getElementById('r-cost').textContent;
  
  savedQuotes.unshift({
    name: "Wood Volume Calculation",
    desc: `Carpentry Estimate: ${woodLabel} frame (${l}x${w}x${h} ft)`,
    amount: totalCost,
    date: new Date().toLocaleDateString('en-IN'),
  });
  
  syncQuotes();
  showToast('Estimator details saved to Saved tab!');
  
  // Reset
  document.getElementById('el').value = '';
  document.getElementById('ew').value = '';
  document.getElementById('eh').value = '';
  document.getElementById('est-labor').value = '';
  document.getElementById('est-preset').value = '';
  document.getElementById('est-result').classList.remove('show');
}

// ── PROFESSIONAL QUOTE GENERATION & PRINT SYSTEM ─────────────────────────────

function updateQuoteTotal() {
  const mat    = parseFloat(document.getElementById('q-mat').value) || 0;
  const lab    = parseFloat(document.getElementById('q-lab').value) || 0;
  const trans  = parseFloat(document.getElementById('q-trans').value) || 0;
  const margin = parseFloat(document.getElementById('q-margin').value) || 0;
  const gstRate = parseFloat(document.getElementById('q-gst-rate').value) || 18;
  
  const subTotal = mat + lab + trans;
  const marginAmt = subTotal * margin / 100;
  const beforeGst = subTotal + marginAmt;
  const gstAmt = beforeGst * (gstRate / 100);
  const grandTotal = beforeGst + gstAmt;
  
  document.getElementById('qs-sub').textContent = fmt(subTotal);
  document.getElementById('qs-margin').textContent = fmt(marginAmt);
  document.getElementById('qs-gst').textContent = fmt(gstAmt) + ` (${gstRate}%)`;
  document.getElementById('qs-total').textContent = fmt(grandTotal);
}

function saveQuote() {
  const name = document.getElementById('q-name').value.trim();
  const desc = document.getElementById('q-desc').value.trim();
  
  if (!name) {
    showToast('Please enter customer name');
    return;
  }
  
  const mat = parseFloat(document.getElementById('q-mat').value) || 0;
  const lab = parseFloat(document.getElementById('q-lab').value) || 0;
  const trans = parseFloat(document.getElementById('q-trans').value) || 0;
  
  if (mat + lab + trans === 0) {
    showToast('Please enter project cost parameters');
    return;
  }
  
  const total = document.getElementById('qs-total').textContent;
  
  savedQuotes.unshift({
    name,
    desc: desc || 'Premium bespoke woodwork project',
    amount: total,
    date: new Date().toLocaleDateString('en-IN'),
    
    // Core parameters stored for printing
    mat: fmt(mat),
    lab: fmt(lab),
    trans: fmt(trans),
    margin: fmt(mat + lab + trans * (parseFloat(document.getElementById('q-margin').value) || 15) / 100),
    gst: document.getElementById('qs-gst').textContent,
    sub: document.getElementById('qs-sub').textContent,
  });
  
  syncQuotes();
  showToast('Quote saved for ' + name + '!');
  
  // Clear forms
  document.getElementById('q-name').value = '';
  document.getElementById('q-desc').value = '';
  ['q-mat', 'q-lab', 'q-trans', 'q-margin'].forEach(id => {
    document.getElementById(id).value = '';
  });
  updateQuoteTotal();
}

function printActiveQuote() {
  const clientName = document.getElementById('q-name').value.trim() || "Valued Client";
  const clientDesc = document.getElementById('q-desc').value.trim() || "Custom Woodwork Architecture & Installation";
  
  const mat = parseFloat(document.getElementById('q-mat').value) || 0;
  const lab = parseFloat(document.getElementById('q-lab').value) || 0;
  const trans = parseFloat(document.getElementById('q-trans').value) || 0;
  const margin = parseFloat(document.getElementById('q-margin').value) || 15;
  const gstRate = parseFloat(document.getElementById('q-gst-rate').value) || 18;
  
  const sub = mat + lab + trans;
  const marginAmt = sub * margin / 100;
  const beforeGst = sub + marginAmt;
  const gst = beforeGst * (gstRate / 100);
  const total = beforeGst + gst;
  
  // Bind items to printable hidden container
  document.getElementById('pi-client-name').textContent = clientName;
  document.getElementById('pi-client-desc').textContent = clientDesc;
  document.getElementById('pi-date').textContent = new Date().toLocaleDateString('en-IN');
  document.getElementById('pi-number').textContent = '#KK-' + Math.floor(1000 + Math.random() * 9000);
  
  document.getElementById('pi-mat').textContent = fmt(mat);
  document.getElementById('pi-lab').textContent = fmt(lab);
  document.getElementById('pi-trans').textContent = fmt(trans);
  document.getElementById('pi-subtotal').textContent = fmt(sub);
  document.getElementById('pi-margin').textContent = fmt(marginAmt);
  document.getElementById('pi-gst').textContent = fmt(gst) + ` (${gstRate}%)`;
  document.getElementById('pi-total').textContent = fmt(total);
  
  // Fire browser system printer
  window.print();
}

function printSavedQuote(index) {
  const q = savedQuotes[index];
  if (!q) return;
  
  document.getElementById('pi-client-name').textContent = q.name;
  document.getElementById('pi-client-desc').textContent = q.desc;
  document.getElementById('pi-date').textContent = q.date;
  document.getElementById('pi-number').textContent = '#KK-' + Math.floor(1000 + Math.random() * 9000);
  
  document.getElementById('pi-mat').textContent = q.mat || '—';
  document.getElementById('pi-lab').textContent = q.lab || '—';
  document.getElementById('pi-trans').textContent = q.trans || '—';
  document.getElementById('pi-subtotal').textContent = q.sub || '—';
  document.getElementById('pi-margin').textContent = q.margin || '—';
  document.getElementById('pi-gst').textContent = q.gst || '—';
  document.getElementById('pi-total').textContent = q.amount;
  
  window.print();
}

// ── CUSTOM DYNAMIC PORTFOLIO MANAGEMENT ─────────────────────────────────────

function buildPortfolio() {
  const pg = document.getElementById('portfolio-grid');
  
  // Combine native portfolio items and custom LocalStorage uploads
  const combined = [...customPortfolio, ...STATIC_PORTFOLIO];
  
  pg.innerHTML = combined.map(p => {
    // Check if background image is saved as base64 URL
    const bgStyle = p.image ? `style="background-image: url('${p.image}')"` : '';
    const emojiSymbol = p.image ? '' : p.emoji;
    
    return `
      <div class="portfolio-card">
        <div class="portfolio-img" ${bgStyle}>${emojiSymbol}</div>
        <div class="portfolio-info">
          <div class="portfolio-title">${p.title}</div>
          <div class="portfolio-meta">${p.meta}</div>
          <div class="portfolio-year">${p.year}</div>
        </div>
      </div>
    `;
  }).join('') + `
    <div class="add-card" onclick="openPortfolioModal()">
      <i class="ti ti-plus"></i>
      <span>Add Project</span>
    </div>
  `;
}

function openPortfolioModal() {
  document.getElementById('p-new-title').value = '';
  document.getElementById('p-new-meta').value = '';
  document.getElementById('p-new-year').value = new Date().getFullYear();
  document.getElementById('p-new-file').value = null;
  document.getElementById('portfolio-modal').classList.add('show');
}

function closePortfolioModal(event) {
  if (event && event.target !== event.currentTarget) return;
  document.getElementById('portfolio-modal').classList.remove('show');
}

function savePortfolioItem() {
  const title = document.getElementById('p-new-title').value.trim();
  const meta = document.getElementById('p-new-meta').value.trim();
  const year = document.getElementById('p-new-year').value.trim();
  const emoji = document.getElementById('p-new-emoji').value;
  const fileInput = document.getElementById('p-new-file');
  
  if (!title) {
    showToast('Please enter project name');
    return;
  }
  
  const newItem = {
    title,
    meta: meta || 'Custom artisan crafted woodwork',
    year: year || new Date().getFullYear().toString(),
    emoji,
    image: null
  };
  
  const finishSave = () => {
    customPortfolio.unshift(newItem);
    syncPortfolio();
    buildPortfolio();
    closePortfolioModal();
    showToast('New project showcased in portfolio!');
  };
  
  // If photo is uploaded, convert to Base64 data URI
  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      newItem.image = e.target.result;
      finishSave();
    };
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    finishSave();
  }
}

// ── FAVORITES & SAVED LISTS PAGE ─────────────────────────────────────────────

function renderFavorites() {
  const favItems = FURNITURE.filter(f => favorites.has(f.id));
  const fg = document.getElementById('fav-grid');
  
  fg.innerHTML = favItems.length
    ? favItems.map(f => `
        <div class="card" onclick="openProductModal(${f.id})">
          <div class="card-img">${f.emoji}</div>
          <div class="card-info">
            <div class="card-name">${f.name}</div>
            <div class="card-desc">${f.desc}</div>
            <div class="card-price">${fmt(f.price)}</div>
            <div class="card-row">
              <span class="cat-tag">${f.cat}</span>
              <button class="fav-btn" onclick="event.stopPropagation(); toggleFav(${f.id},this)" title="Unsave">
                ❤️
              </button>
            </div>
          </div>
        </div>
      `).join('')
    : '<p class="empty-msg">No saved designs yet. Tap ❤️ on catalog cards to build a collection.</p>';
    
  const ql = document.getElementById('quotes-list');
  ql.innerHTML = savedQuotes.length
    ? savedQuotes.map((q, i) => `
        <div class="quote-item">
          <div style="flex:1;">
            <div class="quote-name">${q.name}</div>
            <div class="quote-meta">${q.desc} · ${q.date}</div>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="quote-amount">${q.amount}</div>
            <button class="del-btn" style="color:var(--accent);" onclick="printSavedQuote(${i})" title="Print Invoice">
              <i class="ti ti-printer"></i>
            </button>
            <button class="del-btn" onclick="deleteQuote(${i})" title="Delete Estimate">
              <i class="ti ti-trash"></i>
            </button>
          </div>
        </div>
      `).join('')
    : '<p class="empty-msg">No saved quotes or estimation logs yet.</p>';
}

function deleteQuote(i) {
  savedQuotes.splice(i, 1);
  syncQuotes();
  renderFavorites();
  showToast('Estimate deleted');
}

// ── INITIALIZATION ───────────────────────────────────────────────────────────

initStorage();
buildCatalog();
buildPortfolio();
updateQuoteTotal();
