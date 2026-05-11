// Set purity from quick-fill buttons
function setPurity(value) {
  document.getElementById('purity').value = value;
  calc();
}

// Main calculation function
function calc() {
  const gross     = parseFloat(document.getElementById('gross').value)   || 0;
  const stone     = parseFloat(document.getElementById('stone').value)   || 0;
  const purityPct = parseFloat(document.getElementById('purity').value);
  const rate      = parseFloat(document.getElementById('rate').value);
  const cur       = document.getElementById('cur').value;

  // Net weight after deducting stone/alloy
  const net = Math.max(0, gross - stone);
  document.getElementById('r_net').textContent = gross ? net.toFixed(3) + ' g' : '—';

  // If purity or net weight is missing, clear results
  if (!purityPct || purityPct <= 0 || purityPct > 100 || !net) {
    document.getElementById('r_purity').textContent         = purityPct ? purityPct.toFixed(3) + '%' : '—';
    document.getElementById('r_pure').textContent           = '—';
    document.getElementById('formula_box').style.display   = 'none';
    document.getElementById('val_row').style.display       = 'none';
    return;
  }

  // Core formula: pure gold = net weight × (purity% / 100)
  const pureGold = net * (purityPct / 100);

  document.getElementById('r_purity').textContent = purityPct.toFixed(3) + '%';
  document.getElementById('r_pure').textContent   = pureGold.toFixed(4) + ' g';

  // Show formula breakdown
  const formulaBox = document.getElementById('formula_box');
  formulaBox.style.display = 'block';
  document.getElementById('formula_text').innerHTML =
    net.toFixed(3) + ' g &times; ' + purityPct.toFixed(3) + '% &divide; 100 = <strong>' +
    pureGold.toFixed(4) + ' g</strong> pure 24K gold';

  // Optional: calculate gold value if rate is entered
  if (rate && isFinite(rate)) {
    const value = pureGold * rate;
    document.getElementById('r_value').textContent =
      cur + ' ' + value.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    document.getElementById('val_row').style.display = 'flex';
  } else {
    document.getElementById('val_row').style.display = 'none';
  }
}