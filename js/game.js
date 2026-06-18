// === CAREER SYSTEM (multiple save slots) ===
const CAREER_PREFIX = 'sre_profile_';
const CAREER_META_KEY = 'sre_meta';

function getCareerMeta() {
  try {
    const data = localStorage.getItem(CAREER_META_KEY);
    return data ? JSON.parse(data) : { slots: {}, activeSlot: null };
  } catch(e) { return { slots: {}, activeSlot: null }; }
}

function saveCareerMeta(meta) {
  try { localStorage.setItem(CAREER_META_KEY, JSON.stringify(meta)); } catch(e) {}
}

function getCareerData(slot) {
  try {
    const data = localStorage.getItem(CAREER_PREFIX + slot);
    return data ? JSON.parse(data) : null;
  } catch(e) { return null; }
}

function saveCareerData(slot, data) {
  try { localStorage.setItem(CAREER_PREFIX + slot, JSON.stringify(data)); } catch(e) {}
}

function deleteCareerData(slot) {
  try { localStorage.removeItem(CAREER_PREFIX + slot); } catch(e) {}
}

function getDefaultGame() {
  return { money: 15000, ownedCars: [], activeCarId: null, wins: 0, losses: 0, reputation: 0 };
}

function saveGame() {
  const meta = getCareerMeta();
  if (meta.activeSlot == null) return;
  saveCareerData(meta.activeSlot, game);
}

function loadGame() {
  const meta = getCareerMeta();
  if (meta.activeSlot == null) { game = getDefaultGame(); return; }
  const data = getCareerData(meta.activeSlot);
  if (data) {
    game.money = data.money ?? 15000;
    game.ownedCars = data.ownedCars || [];
    game.activeCarId = data.activeCarId || null;
    game.wins = data.wins ?? 0;
    game.losses = data.losses ?? 0;
    game.reputation = data.reputation ?? 0;
    game.modsSubTab = 'mods';

    // Ensure all mod categories exist for existing saves
    for (const car of game.ownedCars) {
      if (!car.mods) car.mods = {};
      for (const cat of MODS_ORDER) {
        if (!car.mods[cat]) car.mods[cat] = MODS[cat].items[0].id;
      }
      // Initialize turboHealth for factory turbo cars
      if (car.turboHealth == null) {
        const c = getCarById(car.id);
        if (c && c.aspiration === 'Turbo') car.turboHealth = 100;
      }
    }

  } else {
    game = getDefaultGame();
  }
}

function resetGame() {
  game.money = 15000;
  game.ownedCars = [];
  game.activeCarId = null;
  game.wins = 0;
  game.losses = 0;
  game.reputation = 0;
  game.modsSubTab = 'mods';
  const starterMods = {};
  for (const cat of MODS_ORDER) {
    starterMods[cat] = MODS[cat].items[0].id;
  }
  game.ownedCars.push({ id: 'chevette_sl', mods: starterMods, raceCount: 0, purchasedMods: initPurchasedMods(), engineHealth: 100 });
  game.activeCarId = 'chevette_sl';
  saveGame();
  renderAll();
}

function showCareerScreen() {
  document.getElementById('careerScreen').classList.remove('hidden');
  renderCareerGrid();
}

function hideCareerScreen() {
  document.getElementById('careerScreen').classList.add('hidden');
}

function renderCareerGrid() {
  const meta = getCareerMeta();
  const grid = document.getElementById('careerGrid');
  grid.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const slot = document.createElement('div');
    slot.className = 'career-slot' + (meta.slots[i] ? '' : ' empty');
    if (meta.slots[i]) {
      const data = getCareerData(i);
      slot.innerHTML =
        `<div class="slot-name">${escHtml(meta.slots[i])}</div>` +
        `<div class="slot-stats">$${fmt(data?.money || 0)} · ${data?.wins || 0}V/${data?.losses || 0}D · ${data?.ownedCars?.length || 0} carros</div>` +
        `<div class="slot-actions">` +
        `<button class="btn-load" data-slot="${i}" data-action="load">Carregar</button>` +
        `<button class="btn-del" data-slot="${i}" data-action="del">Excluir</button>` +
        `</div>`;
    } else {
      slot.innerHTML = `<button class="btn-new" data-slot="${i}" data-action="new">+ Novo Jogo</button>`;
    }
    grid.appendChild(slot);
  }
}

function escHtml(s) {
  return String(s).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]);
}

// Career event delegation (grid buttons)
document.getElementById('careerGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const slot = btn.dataset.slot;
  const action = btn.dataset.action;
  if (action === 'new') {
    document.getElementById('nameInput').value = '';
    document.getElementById('nameModal').classList.add('active');
    document.getElementById('nameInput').focus();
    document.getElementById('nameModal').dataset.slot = slot;
  } else if (action === 'load') {
    const meta = getCareerMeta();
    meta.activeSlot = parseInt(slot);
    saveCareerMeta(meta);
    loadGame();
    renderAll();
    updateCareerHeader();
    hideCareerScreen();
  } else if (action === 'del') {
    deleteCareer(slot);
  }
});

document.getElementById('nameConfirm').addEventListener('click', () => {
  const name = document.getElementById('nameInput').value.trim();
  if (!name) return;
  document.getElementById('nameModal').classList.remove('active');
  createCareer(name);
});

document.getElementById('nameCancel').addEventListener('click', () => {
  document.getElementById('nameModal').classList.remove('active');
});

document.getElementById('nameInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('nameConfirm').click();
});

function createCareer(name) {
  const meta = getCareerMeta();
  let slot = null;
  for (let i = 0; i < 6; i++) {
    if (!meta.slots[i]) { slot = i; break; }
  }
  if (slot === null) return;

  const data = getDefaultGame();
  data.name = name;
  const starterMods = {};
  for (const cat of MODS_ORDER) {
    starterMods[cat] = MODS[cat].items[0].id;
  }
  data.ownedCars.push({ id: 'chevette_sl', mods: starterMods, raceCount: 0, purchasedMods: initPurchasedMods(), engineHealth: 100 });
  data.activeCarId = 'chevette_sl';

  saveCareerData(slot, data);
  meta.slots[slot] = name;
  meta.activeSlot = slot;
  saveCareerMeta(meta);

  loadGame();
  renderAll();
  updateCareerHeader();
  hideCareerScreen();
}

function deleteCareer(slot) {
  const meta = getCareerMeta();
  const name = meta.slots[slot];
  if (!confirm(`Excluir carreira "${name}"? Todo o progresso será perdido.`)) return;
  delete meta.slots[slot];
  deleteCareerData(slot);
  const remaining = Object.keys(meta.slots);
  if (meta.activeSlot == slot) {
    if (remaining.length > 0) {
      meta.activeSlot = parseInt(remaining[0]);
      saveCareerMeta(meta);
      loadGame();
      renderAll();
      updateCareerHeader();
      hideCareerScreen();
    } else {
      meta.activeSlot = null;
      saveCareerMeta(meta);
      game = getDefaultGame();
      showCareerScreen();
    }
  } else {
    saveCareerMeta(meta);
    renderCareerGrid();
  }
}

function updateCareerHeader() {
  const meta = getCareerMeta();
  const el = document.getElementById('careerName');
  if (meta.activeSlot != null && meta.slots[meta.activeSlot]) {
    el.textContent = `👤 ${meta.slots[meta.activeSlot]}`;
    el.style.display = 'inline';
  } else {
    el.style.display = 'none';
  }
}

document.getElementById('careerName').addEventListener('click', showCareerScreen);

// === SHOP ===
function buyCar(carId) {
  const car = getCarById(carId);
  if (!car) return;
  if (game.money < car.price) return;
  if (getOwnedCar(carId)) return;
  game.money -= car.price;
  const mods = {};
  for (const cat of MODS_ORDER) {
    mods[cat] = MODS[cat].items[0].id;
  }
  const entry = { id: carId, mods, raceCount: 0, purchasedMods: initPurchasedMods(), engineHealth: 100 };
  if (car.aspiration === 'Turbo') entry.turboHealth = 100;
  game.ownedCars.push(entry);
  if (!game.activeCarId) game.activeCarId = carId;
  saveGame();
  renderAll();
}

function sellCar(carId) {
  if (!confirm('Tem certeza que deseja vender este carro?')) return;
  const owned = getOwnedCar(carId);
  if (!owned) return;
  const car = getCarById(carId);
  if (!car) return;
  const sellPrice = calcSellPrice(car, owned);
  game.money += sellPrice;
  game.ownedCars = game.ownedCars.filter(c => c.id !== carId);
  if (game.activeCarId === carId) {
    game.activeCarId = game.ownedCars.length > 0 ? game.ownedCars[0].id : null;
  }
  saveGame();
  renderAll();
}

function selectCar(carId) {
  game.activeCarId = carId;
  saveGame();
  renderAll();
}

function initPurchasedMods() {
  const p = {};
  for (const cat of MODS_ORDER) {
    p[MODS[cat].items[0].id] = true;
  }
  return p;
}

// === MODS ===
function installMod(carId, category, modId) {
  const owned = getOwnedCar(carId);
  if (!owned) return null;
  const mod = MODS[category].items.find(m => m.id === modId);
  if (!mod) return null;
  if (!meetsRequirement(owned, mod.requires)) return null;
  if (mod.requiresAspiration) {
    const car = getCarById(carId);
    if (!car || car.aspiration !== mod.requiresAspiration) return null;
  }
  if (mod.requiresECU && !hasPiggyback(owned)) return null;
  if (mod.requiresECU && mod.requiresECU === true && !hasPiggyback(owned)) return null;
  if (!owned.purchasedMods) owned.purchasedMods = initPurchasedMods();
  if (!owned.purchasedMods[modId]) {
    if (game.money < mod.cost) return null;
    game.money -= mod.cost;
    owned.purchasedMods[modId] = true;
  }
  const oldModId = owned.mods[category];
  owned.mods[category] = modId;

  // Initialize boostLevel when turbo is installed
  if (mod.isTurbo) {
    if (owned.boostLevel == null) owned.boostLevel = mod.turboBar || 0;
    if (owned.turboHealth == null) owned.turboHealth = 100;
    // Clamp boostLevel when switching to a lower-rated turbo
    if (oldModId && oldModId !== modId) {
      owned.boostLevel = Math.min(owned.boostLevel, mod.turboBar || 0);
    }
  }

  saveGame();
  renderAll();
  return true;
}

// === VISUAL CAR SYSTEM ===
function drawWheel(ctx, cx, cy, r, rimType, angle = 0) {
  ctx.save();
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#333'; ctx.lineWidth = 1.5; ctx.stroke();

  const rimR = r * 0.55;

  if (rimType === 'slicks') {
    ctx.fillStyle = '#0a0a0a';
    ctx.beginPath(); ctx.arc(cx, cy, rimR, 0, Math.PI * 2); ctx.fill();
    ctx.restore(); return;
  }

  if (rimType === 'alloy') {
    ctx.fillStyle = '#c0c0c0'; ctx.strokeStyle = '#999';
  } else if (rimType === 'forged') {
    ctx.fillStyle = '#ddd'; ctx.strokeStyle = '#aaa';
  } else {
    ctx.fillStyle = '#888'; ctx.strokeStyle = '#666';
  }
  ctx.beginPath(); ctx.arc(cx, cy, rimR, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 1; ctx.stroke();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  if (rimType === 'alloy') {
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 2.5) {
      const cosa = Math.cos(a), sina = Math.sin(a);
      ctx.beginPath();
      ctx.moveTo(cosa * rimR * 0.2, sina * rimR * 0.2);
      ctx.lineTo(cosa * rimR, sina * rimR);
      ctx.lineTo(Math.cos(a + 0.3) * rimR * 0.85, Math.sin(a + 0.3) * rimR * 0.85);
      ctx.closePath(); ctx.fill();
    }
  } else if (rimType === 'forged') {
    ctx.strokeStyle = '#aaa'; ctx.lineWidth = 2.5;
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * rimR * 0.1, Math.sin(a) * rimR * 0.1);
      ctx.lineTo(Math.cos(a) * rimR * 0.95, Math.sin(a) * rimR * 0.95);
      ctx.stroke();
    }
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#aaa';
    ctx.beginPath(); ctx.arc(0, 0, rimR, 0, Math.PI * 2); ctx.stroke();
  } else {
    ctx.fillStyle = '#999';
    ctx.beginPath(); ctx.arc(0, 0, rimR * 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#555';
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 3) {
      ctx.beginPath();
      ctx.arc(Math.cos(a) * rimR * 0.6, Math.sin(a) * rimR * 0.6, rimR * 0.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  if (rimType === 'forged' || rimType === 'alloy') {
    ctx.fillStyle = '#e53935';
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.arc(cx, cy + rimR * 0.27, rimR * 0.13, 0, Math.PI);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

// === CAR IMAGE LOADING ===
const CAR_IMAGES = {};
const _imgCbs = [];

function onCarImageLoaded(cb) { _imgCbs.push(cb); }

function preloadCarImages() {
  (typeof CARS !== 'undefined' ? CARS : []).forEach(c => {
    if (CAR_IMAGES[c.id] !== undefined) return;
    CAR_IMAGES[c.id] = false; // loading
    const img = new Image();
    img.onload = () => {
      CAR_IMAGES[c.id] = img;
      _imgCbs.forEach(fn => fn(c.id));
    };
    img.onerror = () => {
      CAR_IMAGES[c.id] = null; // failed to load
      _imgCbs.forEach(fn => fn(c.id));
    };
    img.src = 'assets/car_' + c.id + '.png';
  });
}

function getCarImage(id) {
  if (CAR_IMAGES[id] && CAR_IMAGES[id] !== false && CAR_IMAGES[id].complete) {
    return CAR_IMAGES[id];
  }
  return null;
}

// === SHIFT LIGHT IMAGES ===
const SHIFT_LIGHT = { on: null, off: null };

function preloadShiftLightImages() {
  ['on','off'].forEach(state => {
    const img = new Image();
    img.onload = () => { SHIFT_LIGHT[state] = img; };
    img.onerror = () => { SHIFT_LIGHT[state] = null; };
    img.src = 'assets/shift_light/' + state + '.png';
  });
}

// === WHEEL IMAGES ===
const WHEEL_IMAGES = {};

function preloadWheelImages() {
  const types = ['alloy', 'forged', 'slicks'];
  types.forEach(t => {
    if (WHEEL_IMAGES[t] !== undefined) return;
    WHEEL_IMAGES[t] = false;
    const img = new Image();
    img.onload = () => { WHEEL_IMAGES[t] = img; };
    img.onerror = () => { WHEEL_IMAGES[t] = null; };
    img.src = 'assets/wheels/' + t + '.png';
  });
  CARS.forEach(c => {
    const key = c.id + '_stock';
    if (WHEEL_IMAGES[key] !== undefined) return;
    WHEEL_IMAGES[key] = false;
    const img = new Image();
    img.onload = () => { WHEEL_IMAGES[key] = img; };
    img.onerror = () => { WHEEL_IMAGES[key] = null; };
    img.src = 'assets/wheels/' + c.id + '_stock.png';
  });
}

function getWheelImage(rimType, carId) {
  const key = rimType === 'stock' && carId ? carId + '_stock' : rimType;
  const t = WHEEL_IMAGES[key];
  return t && t !== false ? t : null;
}

function drawDetailedCar(ctx, x, y, w, h, color, rimType, showParts, carId, frontAngle = 0, rearAngle = 0) {
  const s = { spoiler: false, exhaust: false, nos: false, lowered: false, bodyKit: false, ...showParts };
  const dy = s.lowered ? 2 : 0;
  const bh = h - dy * 2;

  if (carId) {
    const img = getCarImage(carId);
    if (img) {
      ctx.drawImage(img, x, y, w, h);
      // Draw wheel images on top
      const wimg = getWheelImage(rimType, carId);
      if (wimg) {
        const wp = getWheelPos(carId);
        const rw = w * (wp.size || 18) / 100, rh = rw;
        ctx.save();
        ctx.translate(x + w * wp.fx / 100, y + h * wp.fy / 100);
        ctx.rotate(frontAngle);
        ctx.drawImage(wimg, -rw/2, -rh/2, rw, rh);
        ctx.restore();
        ctx.save();
        ctx.translate(x + w * wp.rx / 100, y + h * wp.ry / 100);
        ctx.rotate(rearAngle);
        ctx.drawImage(wimg, -rw/2, -rh/2, rw, rh);
        ctx.restore();
      }
      return;
    }
  }
  ctx.save();
  const p = (px, py) => [x + px * w / 100, y + dy + py * bh / 100];

  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2 + 2, y + h - 2, w / 2 + 3, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(...p(4, 60));
  ctx.lineTo(...p(4, 50));
  ctx.quadraticCurveTo(...p(5, 46), ...p(7, 44));
  ctx.quadraticCurveTo(...p(14, 37), ...p(22, 34));
  ctx.quadraticCurveTo(...p(30, 26), ...p(36, 14));
  ctx.quadraticCurveTo(...p(40, 7), ...p(47, 5));
  ctx.quadraticCurveTo(...p(55, 3), ...p(64, 5));
  ctx.quadraticCurveTo(...p(70, 8), ...p(76, 22));
  ctx.quadraticCurveTo(...p(80, 30), ...p(86, 34));
  ctx.quadraticCurveTo(...p(90, 36), ...p(93, 40));

  if (s.bodyKit) {
    ctx.lineTo(...p(96, 42));
    ctx.lineTo(...p(97, 48));
  } else {
    ctx.lineTo(...p(95, 44));
  }
  ctx.lineTo(...p(97, 54));
  ctx.lineTo(...p(95, 58));

  ctx.quadraticCurveTo(...p(88, 67), ...p(80, 67));
  ctx.quadraticCurveTo(...p(72, 67), ...p(72, 59));

  ctx.lineTo(...p(40, 59));

  ctx.quadraticCurveTo(...p(40, 67), ...p(32, 67));
  ctx.quadraticCurveTo(...p(24, 67), ...p(24, 59));

  ctx.lineTo(...p(14, 58));
  ctx.lineTo(...p(4, 60));
  ctx.closePath();

  const grad = ctx.createLinearGradient(x, y + dy, x, y + dy + bh);
  grad.addColorStop(0, color + 'cc');
  grad.addColorStop(0.35, color);
  grad.addColorStop(1, color + '99');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(...p(8, 46));
  ctx.quadraticCurveTo(...p(18, 38), ...p(24, 36));
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(...p(24, 34));
  ctx.quadraticCurveTo(...p(28, 26), ...p(34, 16));
  ctx.lineTo(...p(48, 8));
  ctx.quadraticCurveTo(...p(56, 7), ...p(62, 10));
  ctx.lineTo(...p(72, 24));
  ctx.quadraticCurveTo(...p(68, 28), ...p(62, 30));
  ctx.lineTo(...p(30, 32));
  ctx.closePath();
  ctx.fillStyle = 'rgba(15,30,60,0.7)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(100,180,255,0.12)';
  ctx.lineWidth = 0.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(...p(62, 12));
  ctx.lineTo(...p(70, 22));
  ctx.lineTo(...p(66, 26));
  ctx.lineTo(...p(58, 16));
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(...p(93, 42));
  ctx.lineTo(...p(96, 44));
  ctx.lineTo(...p(96, 48));
  ctx.lineTo(...p(93, 46));
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,255,230,0.8)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,200,0.3)';
  ctx.lineWidth = 0.5;
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,200,0.05)';
  ctx.beginPath();
  ctx.arc(...p(95, 45), w * 0.04, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(...p(5, 48));
  ctx.lineTo(...p(7, 46));
  ctx.lineTo(...p(7, 50));
  ctx.lineTo(...p(5, 50));
  ctx.closePath();
  ctx.fillStyle = '#ff1744';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,0,0,0.3)';
  ctx.lineWidth = 0.5;
  ctx.stroke();

  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(...p(95, 48), w * 0.025, bh * 0.05);

  ctx.fillStyle = 'rgba(20,20,20,0.7)';
  ctx.beginPath();
  ctx.ellipse(...p(70, 30), w * 0.022, bh * 0.04, -0.3, 0, Math.PI * 2);
  ctx.fill();

  if (s.bodyKit) {
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(...p(15, 56), w * 0.55, bh * 0.025);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 0.5;
    ctx.strokeRect(...p(15, 56), w * 0.55, bh * 0.025);
  }

  if (s.exhaust) {
    ctx.fillStyle = '#555';
    ctx.beginPath();
    ctx.ellipse(...p(6, 57), w * 0.012, bh * 0.022, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#777';
    ctx.lineWidth = 0.5;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,100,0,0.03)';
    ctx.beginPath();
    ctx.arc(...p(6, 57), w * 0.025, 0, Math.PI * 2);
    ctx.fill();
  }

  if (s.nos) {
    ctx.fillStyle = '#00e676';
    ctx.globalAlpha = 0.3;
    ctx.fillRect(...p(16, 34), w * 0.015, bh * 0.05);
    ctx.fillStyle = '#00bcd4';
    ctx.globalAlpha = 0.2;
    ctx.fillRect(...p(17, 35), w * 0.008, bh * 0.03);
    ctx.globalAlpha = 1;
  }

  if (s.spoiler) {
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(...p(18, 28), w * 0.006, bh * 0.07);
    ctx.fillRect(...p(8, 30), w * 0.006, bh * 0.07);
    ctx.fillStyle = 'rgba(15,15,15,0.7)';
    ctx.beginPath();
    ctx.moveTo(...p(7, 26));
    ctx.lineTo(...p(20, 24));
    ctx.lineTo(...p(20, 27));
    ctx.lineTo(...p(7, 29));
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 0.5;
    ctx.stroke();
  }

  const wheelR = bh * 0.15;
  const fwx = x + w * 0.78;
  const fwy = y + dy + bh * 0.70;
  const rwx = x + w * 0.32;
  const rwy = y + dy + bh * 0.70;

  drawWheel(ctx, fwx, fwy, wheelR, rimType, frontAngle);
  drawWheel(ctx, rwx, rwy, wheelR, rimType, rearAngle);

  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  ctx.fillRect(...p(10, 48), w * 0.72, bh * 0.012);

  ctx.restore();
}

function generateCarThumbnail(car, owned) {
  const c = document.createElement('canvas');
  c.width = 770;
  c.height = 440;
  const cx = c.getContext('2d');
  const modVis = getModVisuals(owned);
  drawDetailedCar(cx, 5, 5, 750, 420, car.color, modVis.rimType, modVis, car.id);
  return c.toDataURL();
}
