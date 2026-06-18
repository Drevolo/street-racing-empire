// === RENDER ===
function renderAll() {
  updateHeader();
  renderGarage();
  renderShop();
  renderMods();
  renderRace();
}

function getRank(rep) {
  if (rep >= 500) return 'Lenda';
  if (rep >= 300) return 'Veterano';
  if (rep >= 150) return 'Profissional';
  if (rep >= 50) return 'Amador';
  return 'Novato';
}

function updateHeader() {
  document.getElementById('moneyDisplay').textContent = fmt(game.money);
  document.getElementById('carCount').textContent = game.ownedCars.length;
  document.getElementById('winsDisplay').textContent = game.wins;
  document.getElementById('lossesDisplay').textContent = game.losses;
  document.getElementById('repDisplay').textContent = game.reputation;
  document.getElementById('rankDisplay').textContent = getRank(game.reputation);
}

function setBoostLevel(carId, bar) {
  const owned = getOwnedCar(carId);
  if (!owned) return;
  owned.boostLevel = Math.round(bar * 10) / 10;
  if (owned.turboHealth == null && hasForcedInduction(owned, getCarById(carId))) {
    owned.turboHealth = 100;
  }
  saveGame();
  renderAll();
}

function renderGarage() {
  const el = document.getElementById('garageContent');
  if (game.ownedCars.length === 0) {
    el.innerHTML = '<div class="no-cars">🚗 Sua garagem está vazia! Vá até a LOJA comprar seu primeiro carro.</div>';
    return;
  }

  let html = '<div class="car-grid">';
  for (const owned of game.ownedCars) {
    const car = getCarById(owned.id);
    if (!car) continue;
    const stats = carPower(car);
    const isActive = owned.id === game.activeCarId;
    const sellPrice = calcSellPrice(car, owned);

    const thumb = generateCarThumbnail(car, owned);
    html += `<div class="car-card ${isActive ? 'active' : ''}" onclick="selectCar('${car.id}')">
      <img src="${thumb}" alt="${car.name}" style="width:100%;height:210px;object-fit:contain;border-radius:6px;margin-bottom:8px;background:rgba(0,0,0,0.3)">
      <div class="car-header">
        <div>
          <div class="car-name">${car.name} <span style="font-size:11px;color:#666">${car.year}</span></div>
          ${isActive ? '<span style="color:#ffd700;font-size:11px;font-weight:600">★ CARRO ATIVO</span>' : '<span style="color:#666;font-size:11px">Clique para ativar</span>'}
        </div>
      </div>
      <div class="car-specs">
        <span>Potência <span class="val">${stats.hp}hp</span></span>
        <span>Peso <span class="val">${stats.weight}kg</span></span>
        <span>Drivetrain <span class="val">${car.drivetrain}</span></span>
        <span>Motor <span class="val">${car.engine}</span></span>
        <span>Grip <span class="val">${stats.handling}%</span></span>
        <span>Torque <span class="val">${Math.round(stats.torque * 1.35582)}Nm</span></span>
      </div>
      <div style="margin:6px 0 4px">
        <div style="display:flex;justify-content:space-between;font-size:11px;color:#888;margin-bottom:2px">
          <span>Motor</span>
          <span>${(owned.engineHealth || 100)}%</span>
        </div>
        <div style="background:rgba(0,0,0,0.4);border-radius:4px;height:6px;overflow:hidden">
          <div style="height:100%;width:${owned.engineHealth || 100}%;border-radius:4px;background:${(owned.engineHealth || 100) > 50 ? '#4caf50' : (owned.engineHealth || 100) > 25 ? '#ff9800' : '#f44336'}"></div>
        </div>
      </div>
      ${owned.turboHealth != null ? `
      <div style="margin:2px 0 4px">
        <div style="display:flex;justify-content:space-between;font-size:11px;color:#888;margin-bottom:2px">
          <span>Turbina</span>
          <span>${owned.turboHealth}%</span>
        </div>
        <div style="background:rgba(0,0,0,0.4);border-radius:4px;height:6px;overflow:hidden">
          <div style="height:100%;width:${owned.turboHealth}%;border-radius:4px;background:${owned.turboHealth > 50 ? '#4fc3f7' : owned.turboHealth > 25 ? '#ff9800' : '#f44336'}"></div>
        </div>
      </div>` : ''}
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px">
        <span class="car-value">$${fmt(sellPrice)}</span>
        <div>
          <span style="color:#666;font-size:12px;margin-right:10px">${owned.raceCount || 0} corridas</span>
          <button class="sell-btn" onclick="event.stopPropagation();sellCar('${car.id}')">VENDER</button>
        </div>
      </div>
    </div>`;
  }
  html += '</div>';
  el.innerHTML = html;
}

function renderShop() {
  const el = document.getElementById('shopContent');
  let html = '<div class="shop-grid">';
  for (const car of CARS) {
    const owned = !!getOwnedCar(car.id);
    const canBuy = game.money >= car.price && !owned;
    const defaultMods = { mods: {} };
    for (const cat of MODS_ORDER) defaultMods.mods[cat] = MODS[cat].items[0].id;
    const thumb = generateCarThumbnail(car, defaultMods);
    html += `<div class="shop-card">
      <img src="${thumb}" alt="${car.name}" style="width:100%;height:210px;object-fit:contain;border-radius:6px;margin-bottom:8px;background:rgba(0,0,0,0.3)">
      <h3>${car.name}</h3>
      <span class="year">${car.year}</span>
      <div class="specs">
        <div><span>Motor</span><span>${car.engine}</span></div>
        <div><span>Potência</span><span>${car.hp}hp</span></div>
        <div><span>Torque</span><span>${car.torque}lb-ft / ${Math.round(car.torque * 1.35582)}Nm</span></div>
        <div><span>Peso</span><span>${car.weight}kg</span></div>
        <div><span>Tração</span><span>${car.drivetrain}</span></div>
        <div><span>Top Speed</span><span>${car.topSpeed}km/h</span></div>
        <div><span>Grip</span><span>${car.handling}%</span></div>
        <div><span>Limite</span><span>${car.maxRpm || 8000}RPM</span></div>
        <div><span>Aspiração</span><span>${car.aspiration}</span></div>
      </div>
      <div style="font-size:12px;color:#888;margin-bottom:6px">${car.desc}</div>
      <div class="price">$${fmt(car.price)}</div>
      ${owned ? '<span class="owned-badge">✓ COMPRADO</span>' :
        `<button class="buy-btn" ${canBuy ? '' : 'disabled'} onclick="buyCar('${car.id}')">
          ${canBuy ? 'COMPRAR' : game.money < car.price ? `Falta $${fmt(car.price - game.money)}` : 'INDISPONÍVEL'}
        </button>`}
    </div>`;
  }
  html += '</div>';
  el.innerHTML = html;
}

function renderMods() {
  const el = document.getElementById('modsContent');
  const car = getActiveCar();
  if (!car) {
    el.innerHTML = '<div class="no-car-msg">🚗 Selecione um carro na Garagem para modificá-lo.</div>';
    return;
  }

  const stats = carPower(car);
  const owned = getOwnedCar(car.id);
  if (!owned) return;

  const modVis = getModVisuals(owned);
  const thumb = carPower(car).hp > 0 ? generateCarThumbnail(car, owned) : '';
  const sub = game.modsSubTab || 'mods';

  const pressure = getTurboPressure(owned, car);
  const resistance = getEffectiveResistance(owned, car);

  let html = `<div style="background:linear-gradient(135deg,${car.color}22,${car.color}11);border:1px solid ${car.color}44;border-radius:10px;padding:14px;margin-bottom:16px">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
      <div><strong style="font-size:16px">${car.name}</strong> <span style="color:#888;font-size:13px">${car.year}</span></div>
      <div style="display:flex;gap:16px;font-size:13px">
        <span style="color:#ff5252">${stats.hp}hp</span>
        <span style="color:#4fc3f7">Grip ${stats.handling}%</span>
        <span style="color:#aaa">${stats.weight}kg</span>
        <span style="color:#ffd700">${Math.round(stats.torque * 1.35582)}Nm</span>
        <span style="color:#f9a825">${(()=>{const l=getCarRpmLimits(car);return l.maxRpm+'RPM'})()}</span>
        ${pressure > 0 ? `<span style="color:#4fc3f7">${pressure.toFixed(1)}BAR</span>` : ''}
        <span style="color:${resistance > 0 ? '#81c784' : '#ff5252'}">Resist ${resistance}%</span>
      </div>
    </div>
    <img src="${thumb}" alt="${car.name}" style="width:100%;height:240px;object-fit:contain;margin-top:8px;border-radius:4px;background:rgba(0,0,0,0.2)">
    <div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap;font-size:11px">
      ${modVis.rimType !== 'stock' ? `<span style="background:#2a2a4a;padding:2px 8px;border-radius:4px;color:#4fc3f7">Pneus: upgrade</span>` : ''}
      ${modVis.hasSpoiler ? '<span style="background:#2a2a4a;padding:2px 8px;border-radius:4px;color:#ffd700">Asa traseira</span>' : ''}
      ${modVis.hasExhaust ? '<span style="background:#2a2a4a;padding:2px 8px;border-radius:4px;color:#aaa">Escapamento esportivo</span>' : ''}
      ${modVis.lowered ? '<span style="background:#2a2a4a;padding:2px 8px;border-radius:4px;color:#e040fb">Suspensão rebaixada</span>' : ''}
      ${owned.mods.perifericos_intercooler === 'intercooler' ? '<span style="background:#2a2a4a;padding:2px 8px;border-radius:4px;color:#00e676">Intercooler</span>' : ''}
      ${owned.mods.perifericos_bbg && owned.mods.perifericos_bbg !== 'bbg_stock' ? '<span style="background:#2a2a4a;padding:2px 8px;border-radius:4px;color:#ff1744">BBG</span>' : ''}
    </div>
    ${hasForcedInduction(owned, car) ? `
    <div style="margin-top:8px;padding:8px 12px;background:rgba(255,255,255,0.03);border-radius:8px">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:12px;color:#aaa">Boost:</span>
        <span style="font-size:13px;color:${owned.turboHealth != null && owned.turboHealth <= 0 ? '#f44336' : '#4fc3f7'};font-weight:700">${pressure.toFixed(1)} BAR${owned.turboHealth != null && owned.turboHealth <= 0 ? ' (TURBINA QUEBRADA)' : ''}</span>
      </div>
      ${(()=>{const src=getTurboSource(owned,car);const maxV=src?src.turboBar*2+1:3;const curBoost=owned.boostLevel!=null?owned.boostLevel:(src?src.turboBar:0);const hasECU=owned.mods.perifericos_ecu&&owned.mods.perifericos_ecu!=='ecu_stock';if(hasECU)return`<input type="range" min="0" max="${maxV}" step="0.1" value="${curBoost}"
        oninput="setBoostLevel('${car.id}',parseFloat(this.value))"
        style="width:100%;margin:4px 0;accent-color:#ff6b35">`;return`<div style="font-size:11px;color:#888;margin:4px 0">requer ECU preparada (Flash Tune+) para ajustar boost</div>`})()}
    </div>` : ''}
  </div>`;

  html += `<div style="display:flex;gap:4px;margin-bottom:16px;background:#12121e;border-radius:10px;padding:4px;border:1px solid #1e1e3a">
    <button style="flex:1;padding:10px 8px;border:none;background:transparent;${sub === 'mods' ? 'background:linear-gradient(135deg,#ff6b35,#e65100);color:#fff;box-shadow:0 2px 10px rgba(255,107,53,.3);border-radius:8px;font-weight:600;font-size:13px;cursor:pointer' : 'color:#666;border-radius:8px;font-weight:600;font-size:13px;cursor:pointer;transition:all .2s'}"
      onclick="switchModsSubTab('mods')">MODIFICAÇÕES</button>
    <button style="flex:1;padding:10px 8px;border:none;background:transparent;${sub === 'revisao' ? 'background:linear-gradient(135deg,#ff6b35,#e65100);color:#fff;box-shadow:0 2px 10px rgba(255,107,53,.3);border-radius:8px;font-weight:600;font-size:13px;cursor:pointer' : 'color:#666;border-radius:8px;font-weight:600;font-size:13px;cursor:pointer;transition:all .2s'}"
      onclick="switchModsSubTab('revisao')">REVISÃO</button>
  </div>`;

  if (sub === 'mods') {
    html += '<div class="mods-container">';

    for (const groupKey of Object.keys(MODS_GROUPS)) {
      const group = MODS_GROUPS[groupKey];
      html += `<div class="mods-group"><h2 style="color:#ff6b35;font-size:15px;margin:12px 0 6px;border-bottom:1px solid #2a2a4a;padding-bottom:4px">${group.label}</h2>`;
      let col1 = '', col2 = '';
      const subs = group.subs;
      const half = Math.ceil(subs.length / 2);
      let idx = 0;

      for (const subKey of subs) {
        const prefix = groupKey === 'motor' ? 'motor' : 'perifericos';
        const cats = MODS_ORDER.filter(c => c.startsWith(prefix + '_' + subKey));
        for (const cat of cats) {
          const modGroup = MODS[cat];
          const currentModId = owned.mods[cat];
          if (!modGroup) continue;

          let section = `<div class="mod-category"><h3>${modGroup.label}</h3><div class="mods-list">`;

          for (const mod of modGroup.items) {
            const isEquipped = owned.mods[cat] === mod.id;
            const isOwned = owned.purchasedMods && owned.purchasedMods[mod.id];
            const canAfford = game.money >= mod.cost;
            const hasReq = meetsRequirement(owned, mod.requires);
            const hasAspReq = mod.requiresAspiration ? car.aspiration === mod.requiresAspiration : true;
            const hasECUReq = mod.requiresECU ? hasPiggyback(owned) : true;
            const canInstall = !isEquipped && hasReq && hasAspReq && hasECUReq && (isOwned || canAfford);
            const statsText = [];

            if (mod.hp > 0) statsText.push(`<span class="stat-hp">+${mod.hp}hp</span>`);
            else if (mod.hp < 0) statsText.push(`<span class="stat-hp">${mod.hp}hp</span>`);
            if (mod.handling > 0) statsText.push(`<span class="stat-handling">+${mod.handling}%</span>`);
            else if (mod.handling < 0) statsText.push(`<span class="stat-handling">${mod.handling}%</span>`);
            if (mod.weightReduction) statsText.push(`<span class="stat-weight">-${mod.weightReduction}kg</span>`);
            if (mod.rpmBonus > 0) statsText.push(`<span style="color:#f9a825">+${mod.rpmBonus}RPM</span>`);
            else if (mod.rpmBonus < 0) statsText.push(`<span style="color:#ff5252">${mod.rpmBonus}RPM</span>`);
            if (mod.resistance > 0) statsText.push(`<span style="color:#81c784">+${mod.resistance}%RES</span>`);
            else if (mod.resistance < 0) statsText.push(`<span style="color:#ff5252">${mod.resistance}%RES</span>`);
            if (mod.turboBar > 0) {
              statsText.push(`<span style="color:#4fc3f7">${mod.turboBar}BAR</span>`);
              const mult = getTurboMultiplier(owned);
              const stockBar = car.aspiration === 'Turbo' ? 0.8 : 0;
              const effBar = Math.max(0, mod.turboBar - stockBar);
              const turboHP = Math.round(car.hp * effBar * (mult - 1));
              statsText.push(`<span class="stat-hp">+${turboHP}hp</span>`);
            }
            if (mod.turboStartRPM > 0) statsText.push(`<span style="color:#aaa">${mod.turboStartRPM}RPM</span>`);
            if (mod.isIntercooler) statsText.push(`<span style="color:#00e676">2× Turbo</span>`);
            if (mod.maxBar != null && mod.maxBar > 0) statsText.push(`<span style="color:#4fc3f7">Max ${mod.maxBar}BAR</span>`);
            if (mod.unlocksSpeed) statsText.push(`<span style="color:#ffd700">Libera velocidade</span>`);
            if (mod.turboBoostBonus > 0) statsText.push(`<span style="color:#4fc3f7">+${mod.turboBoostBonus}BAR</span>`);
            if (mod.unlocksTuning) statsText.push(`<span style="color:#ffd700">Libera Tuning</span>`);
            if (mod.bbg && mod.bbgMaxBar > 0) statsText.push(`<span style="color:#ff6b35">Boost by Gear (max ${mod.bbgMaxBar.toFixed(1)}BAR)</span>`);
            if (mod.shiftDelay != null) {
              const save = (mod.shiftSaving ?? (0.5 - mod.shiftDelay)).toFixed(2);
              if (save > 0) statsText.push(`<span style="color:#4caf50">-${save}s</span>`);
            }
            if (mod.gearMult && mod.gearMult < 1) statsText.push(`<span style="color:#f9a825">-${Math.round((1-mod.gearMult)*100)}% marchas</span>`);
            if (mod.aspirationBonus) {
              if (mod.aspirationBonus.NA) statsText.push(`<span style="color:#4fc3f7">NA: ${mod.aspirationBonus.NA > 0 ? '+' : ''}${mod.aspirationBonus.NA}hp</span>`);
              if (mod.aspirationBonus.Turbo) statsText.push(`<span style="color:#ff5252">Turbo: ${mod.aspirationBonus.Turbo > 0 ? '+' : ''}${mod.aspirationBonus.Turbo}hp</span>`);
            }

            let blockReason = '';
            if (!hasReq && mod.requires) {
              const [reqCat, reqId] = mod.requires.split(':');
              const reqMod = MODS[reqCat]?.items.find(m => m.id === reqId);
              blockReason = reqMod ? `⚠ requer ${reqMod.name}` : '⚠ requer upgrade anterior';
            } else if (!hasReq) blockReason = '⚠ requer upgrade anterior';
            else if (!hasAspReq) blockReason = '⚠ requer motor aspirado';
            else if (!hasECUReq) blockReason = '⚠ requer ECU (PiggyBack ou Standalone)';

            section += `<div class="mod-item ${isEquipped ? 'equipped' : ''}">
              <div class="mod-info">
                <div class="mod-name">${mod.name} ${isEquipped ? '✓' : ''}</div>
                ${statsText.length ? `<div class="mod-stats">${statsText.join('')}</div>` : ''}
                ${blockReason && !isEquipped ? `<div style="font-size:10px;color:#ff9800;margin-top:2px">${blockReason}</div>` : ''}
              </div>
              <span class="mod-price">${mod.cost === 0 ? 'Grátis' : '$' + fmt(mod.cost)}</span>
              <button class="mod-btn ${isEquipped ? 'equipped' : ''}" ${!canInstall ? 'disabled' : ''}
                onclick="installMod('${car.id}','${cat}','${mod.id}')">
                ${isEquipped ? 'INSTALADO' : blockReason ? 'BLOQUEADO' : isOwned ? 'INSTALAR' : canAfford ? 'COMPRAR' : `$${fmt(mod.cost - game.money)}`}
              </button>
            </div>`;
          }

          section += '</div></div>';
          if (idx < half) col1 += section;
          else col2 += section;
          idx++;
        }
      }
      html += `<div>${col1}</div><div>${col2}</div>`;
      html += '</div>';
    }
    html += '</div>';
  } else {
    html += renderRevisaoContent(car, owned);
  }

  el.innerHTML = html;
}

function getEngineCostMult(carPrice) {
  return Math.sqrt(carPrice / 14000);
}

function renderRevisaoContent(car, owned) {
  const health = owned.engineHealth || 100;
  const damaged = 100 - health;
  const mult = getEngineCostMult(car.price);
  const costPerPoint = Math.round(80 * mult);
  const repairCost = damaged * costPerPoint;
  const canRepair = damaged > 0 && game.money >= repairCost;
  const newEngineCost = Math.round(car.price * 0.35 * mult);
  const canNewEngine = health < 100 && game.money >= newEngineCost;

  const barColor = health > 50 ? '#4caf50' : health > 25 ? '#ff9800' : '#f44336';
  const statusText = health > 50 ? 'Bom estado' : health > 25 ? 'Danificado' : health <= 0 ? 'QUEBRADO' : 'Crítico';

  const turboHealth = owned.turboHealth;
  const hasTurbo = turboHealth != null && hasForcedInduction(owned, car);
  const turboDamaged = hasTurbo ? 100 - turboHealth : 0;

  let html = `<div style="background:rgba(255,255,255,.02);border:1px solid #2a2a4a;border-radius:10px;padding:16px;margin-bottom:16px">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
      <strong style="color:#4fc3f7;font-size:14px">🔧 Saúde do Motor</strong>
      <span style="color:${barColor};font-weight:bold;font-size:14px">${health}%</span>
    </div>
    <div style="height:16px;background:#0a0a12;border-radius:8px;overflow:hidden;margin-bottom:4px">
      <div style="height:100%;width:${health}%;background:${barColor};border-radius:8px;transition:width 0.3s"></div>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:11px;color:#888">
      <span>Status: <strong style="color:${barColor}">${statusText}</strong></span>
      <span>Taxa: <strong style="color:#aaa">R$${costPerPoint}/ponto</strong></span>
    </div>
  </div>`;

  if (damaged <= 0) {
    html += `<div style="background:rgba(76,175,80,.08);border:1px solid #4caf50;border-radius:8px;padding:12px;text-align:center;font-size:13px;color:#4caf50">✓ Motor em perfeito estado! Nenhum reparo necessário.</div>`;
  } else {
    html += `<div class="mods-container">
    <div>
      <div class="mod-category"><h3>🔧 Reparo</h3><div class="mods-list">
        <div class="mod-item">
          <div class="mod-info">
            <div class="mod-name">Reparar motor (${damaged} pontos)</div>
            <div class="mod-stats">Recupera toda a saúde do motor</div>
          </div>
          <span class="mod-price">R$${fmt(repairCost)}</span>
          <button class="mod-btn" ${!canRepair ? 'disabled' : ''} onclick="repairEngine('${car.id}')">
            ${canRepair ? 'REPARAR' : game.money < repairCost ? 'FALTAM R$' + fmt(repairCost - game.money) : 'OK'}
          </button>
        </div>
      </div></div>
    </div>
    <div>
      <div class="mod-category"><h3>🆕 Motor Novo</h3><div class="mods-list">
        <div class="mod-item">
          <div class="mod-info">
            <div class="mod-name">Motor zero km</div>
            <div class="mod-stats">Substitui o motor por um novo</div>
          </div>
          <span class="mod-price">R$${fmt(newEngineCost)}</span>
          <button class="mod-btn" ${!canNewEngine ? 'disabled' : ''} onclick="newEngine('${car.id}')">
            ${canNewEngine ? 'MOTOR NOVO' : game.money < newEngineCost ? 'FALTAM R$' + fmt(newEngineCost - game.money) : 'OK'}
          </button>
        </div>
      </div></div>
    </div>
  </div>`;
  }

  // Turbo health section
  if (hasTurbo) {
    const turboMod = getTurboMod(owned) || getTurboSource(owned, car);
    const tBarColor = turboHealth > 50 ? '#4caf50' : turboHealth > 25 ? '#ff9800' : '#f44336';
    const tStatusText = turboHealth > 50 ? 'Bom estado' : turboHealth > 25 ? 'Danificada' : 'CRÍTICA';
    const tCostPerPoint = Math.round(turboMod.cost / 250);
    const tRepairCost = turboDamaged * tCostPerPoint;
    const canTRepair = turboDamaged > 0 && game.money >= tRepairCost;
    const tNewCost = turboMod.cost;
    const canTNew = turboHealth < 100 && game.money >= tNewCost;

    html += `<div style="background:rgba(255,255,255,.02);border:1px solid #2a2a4a;border-radius:10px;padding:16px;margin:16px 0">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
        <strong style="color:#ff6b35;font-size:14px">⚙️ Saúde da Turbina</strong>
        <span style="color:${tBarColor};font-weight:bold;font-size:14px">${turboHealth}%</span>
      </div>
      <div style="height:16px;background:#0a0a12;border-radius:8px;overflow:hidden;margin-bottom:4px">
        <div style="height:100%;width:${turboHealth}%;background:${tBarColor};border-radius:8px;transition:width 0.3s"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:11px;color:#888;margin-bottom:12px">
        <span>Status: <strong style="color:${tBarColor}">${tStatusText}</strong></span>
        <span>Taxa: <strong style="color:#aaa">R$${tCostPerPoint}/ponto</strong></span>
      </div>`;

    if (turboDamaged > 0 || turboHealth < 100) {
      html += `<div class="mods-container" style="margin-top:8px">
        <div>
          <div class="mod-category"><h3>🔧 Reparo</h3><div class="mods-list">
            <div class="mod-item">
              <div class="mod-info">
                <div class="mod-name">Reparar turbina (${turboDamaged} pontos)</div>
                <div class="mod-stats">Recupera toda a saúde da turbina</div>
              </div>
              <span class="mod-price">R$${fmt(tRepairCost)}</span>
              <button class="mod-btn" ${!canTRepair ? 'disabled' : ''} onclick="repairTurbo('${car.id}')">
                ${canTRepair ? 'REPARAR' : game.money < tRepairCost ? 'FALTAM R$' + fmt(tRepairCost - game.money) : 'OK'}
              </button>
            </div>
          </div></div>
        </div>
        <div>
          <div class="mod-category"><h3>🆕 Turbina Nova</h3><div class="mods-list">
            <div class="mod-item">
              <div class="mod-info">
                <div class="mod-name">Turbina nova</div>
                <div class="mod-stats">Substitui a turbina por uma nova</div>
              </div>
              <span class="mod-price">R$${fmt(tNewCost)}</span>
              <button class="mod-btn" ${!canTNew ? 'disabled' : ''} onclick="newTurbo('${car.id}')">
                ${canTNew ? 'TURBINA NOVA' : game.money < tNewCost ? 'FALTAM R$' + fmt(tNewCost - game.money) : 'OK'}
              </button>
            </div>
          </div></div>
        </div>
      </div>`;
    } else {
      html += `<div style="background:rgba(76,175,80,.08);border:1px solid #4caf50;border-radius:8px;padding:12px;text-align:center;font-size:13px;color:#4caf50">✓ Turbina em perfeito estado!</div>`;
    }
    html += '</div>';
  }

  return html;
}

function switchModsSubTab(tab) {
  game.modsSubTab = tab;
  renderMods();
}

function repairEngine(carId) {
  const car = CARS.find(c => c.id === carId);
  const owned = getOwnedCar(carId);
  if (!car || !owned) return;
  const health = owned.engineHealth || 100;
  const damaged = 100 - health;
  if (damaged <= 0) return;
  const mult = getEngineCostMult(car.price);
  const costPerPoint = Math.round(80 * mult);
  const cost = damaged * costPerPoint;
  if (game.money < cost) return;
  game.money -= cost;
  owned.engineHealth = 100;
  saveGame();
  renderMods();
  updateHeader();
}

function newEngine(carId) {
  const car = CARS.find(c => c.id === carId);
  const owned = getOwnedCar(carId);
  if (!car || !owned) return;
  if (owned.engineHealth >= 100) return;
  const mult = getEngineCostMult(car.price);
  const cost = Math.round(car.price * 0.35 * mult);
  if (game.money < cost) return;
  game.money -= cost;
  owned.engineHealth = 100;
  saveGame();
  renderMods();
  updateHeader();
}

function repairTurbo(carId) {
  const car = CARS.find(c => c.id === carId);
  const owned = getOwnedCar(carId);
  if (!car || !owned || owned.turboHealth == null) return;
  const damaged = 100 - owned.turboHealth;
  if (damaged <= 0) return;
  const turboMod = getTurboMod(owned) || getTurboSource(owned, car);
  if (!turboMod) return;
  const costPerPoint = Math.round(turboMod.cost / 250);
  const cost = damaged * costPerPoint;
  if (game.money < cost) return;
  game.money -= cost;
  owned.turboHealth = 100;
  saveGame();
  renderMods();
  updateHeader();
}

function newTurbo(carId) {
  const car = CARS.find(c => c.id === carId);
  const owned = getOwnedCar(carId);
  if (!car || !owned || owned.turboHealth == null) return;
  if (owned.turboHealth >= 100) return;
  const turboMod = getTurboMod(owned) || getTurboSource(owned, car);
  if (!turboMod) return;
  const cost = turboMod.cost;
  if (game.money < cost) return;
  game.money -= cost;
  owned.turboHealth = 100;
  saveGame();
  renderMods();
  updateHeader();
}

function renderRace() {
  const el = document.getElementById('raceContent');
  const car = getActiveCar();

  if (!car) {
    el.innerHTML = '<div class="alert">⚠️ Você precisa de um carro ativo na Garagem para correr!</div>';
    return;
  }

  if (raceState.active) return;

  const stats = carPower(car);
  const owned = getOwnedCar(car.id);
  const thumb = generateCarThumbnail(car, owned);
  let html = `<div class="race-setup">
    <h2>🏁 Escolha sua Corrida</h2>
    <div style="background:rgba(255,255,255,.03);border-radius:8px;padding:12px;margin-bottom:16px;display:flex;align-items:center;gap:16px;font-size:13px;color:#aaa;flex-wrap:wrap">
      <img src="${thumb}" alt="${car.name}" style="height:55px;border-radius:4px;background:rgba(0,0,0,0.3)">
      <span>Carro: <strong style="color:#fff">${car.name}</strong></span>
      <span>${stats.hp}hp</span>
      <span>${stats.weight}kg</span>
      <span>P/W: ${(stats.hp / stats.weight * 100).toFixed(1)}</span>
    </div>
    <div class="race-types">`;

  for (const race of RACES) {
    const canEnter = game.money >= race.entry;
    const pwRatio = stats.hp / stats.weight * 100;
    const rec = pwRatio > 4.5 ? ' (Recomendada)' : pwRatio > 3 ? '' : ' (Difícil)';

    html += `<div class="race-card" style="${canEnter ? '' : 'opacity:.6'}">
      <h3>${race.name}</h3>
      <div class="race-detail">${race.distance}m</div>
      <div class="race-detail">Dificuldade: ${['Fácil','Média','Difícil','Expert'][RACES.indexOf(race)]}${rec}</div>
      <div class="entry-fee">Taxa: $${fmt(race.entry)}</div>
      <div class="prize">Prêmio: $${fmt(race.prize)}</div>
      <button class="buy-btn" style="margin-top:8px;width:100%" ${canEnter && !raceState.active ? '' : 'disabled'}
        onclick="startRace('${race.id}')">
        ${canEnter ? 'CORRER' : `Precisa de $${fmt(race.entry - game.money)}`}
      </button>
    </div>`;
  }

  html += '</div></div>';
  el.innerHTML = html;
}

// === NAVIGATION ===
document.querySelectorAll('nav button').forEach(btn => {
  btn.addEventListener('click', () => {
    if (raceState.active && !raceState.finished && btn.dataset.tab !== 'race') {
      alert('Corrida em andamento! Aguarde o término.');
      return;
    }
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    game.currentTab = btn.dataset.tab;
    renderAll();
  });
});

// Keyboard shortcut for racing
document.addEventListener('keydown', (e) => {
  if (isTyping(e)) return;
  if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
    e.preventDefault();
    if (raceState.active && raceState.started && raceState.countdown >= 0) {
      queimouLargada();
    } else if (raceState.active && raceState.countdown === -1 && !raceState.reactionHit) {
      doLaunch();
    } else if (raceState.active && raceState.started && raceState.launchApplied && raceState.shiftCooldown === 0) {
      const car = getActiveCar();
      const maxGear = (car && car.gears ? car.gears.length : GEAR_RATIOS.length) - 1;
      if (raceState.playerGear < maxGear) {
        const shiftRPM = raceState.playerRPM;
        raceState.playerGear++;
        raceState.shiftStartRPM = shiftRPM;
        raceState.shiftTargetRPM = calcRPM(raceState.playerSpeed, raceState.playerGear, car);
        raceState.shiftCooldown = 10;
        raceState.shiftPenalty = Math.round(raceState.shiftDelay);
        const limits = getCarRpmLimits(car);
        if (shiftRPM >= limits.shiftOptimal - 300 && shiftRPM <= limits.redline + 200) {
          raceState.reactBonus = Math.min(1.0, raceState.reactBonus + 0.02);
        }
      }
    }
  }
  if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') {
    if (raceState.active && raceState.started && raceState.countdown >= 0) {
      e.preventDefault();
      queimouLargada();
    } else if (raceState.active && raceState.countdown === -1 && !raceState.reactionHit) {
      e.preventDefault();
      doLaunch();
    } else if (raceState.active && raceState.started && raceState.launchApplied && raceState.shiftCooldown === 0) {
      e.preventDefault();
      const car = getActiveCar();
      if (raceState.playerGear > 0) {
        const gd = getGearData(car);
        const rawRPM = raceState.playerSpeed * gd.ratios[raceState.playerGear - 1] * gd.finalDrive * 1200;
        const limits = getCarRpmLimits(car);
        if (rawRPM > limits.maxRpm) {
          const dmg = Math.round((rawRPM - limits.maxRpm) / limits.maxRpm * 40) + 10;
          raceState.engineHealth = Math.max(0, raceState.engineHealth - dmg);
          document.getElementById('raceStatus').textContent = '💥 EXCEDEU ROTAÇÃO! Motor danificado!';
          document.getElementById('raceStatus').className = 'race-status';
          if (raceState.engineHealth <= 0) {
            document.getElementById('raceStatus').textContent = '🔧 MOTOR QUEBRADO!';
          }
        }
        const shiftRPM = raceState.playerRPM;
        raceState.playerGear--;
        raceState.shiftStartRPM = shiftRPM;
        raceState.shiftTargetRPM = calcRPM(raceState.playerSpeed, raceState.playerGear, car);
        raceState.shiftCooldown = 10;
        raceState.shiftPenalty = Math.round(raceState.shiftDelay);
      }
    }
  }
});

function queimouLargada() {
  if (!raceState.active) return;
  if (raceState.countdownTimer) {
    clearTimeout(raceState.countdownTimer);
    raceState.countdownTimer = null;
  }
  document.getElementById('raceStatus').textContent = '🚦 QUEIMOU A LARGADA! CORRIDA REINICIADA!';
  document.getElementById('raceStatus').className = 'race-status';
  raceState.countdown = 3;
  setTimeout(() => {
    if (raceState.active) runCountdown();
  }, 1000);
}

function isTyping(e) {
  return e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable;
}

// Keyboard for tab switching
document.addEventListener('keydown', (e) => {
  if (isTyping(e)) return;
  if (e.key >= '1' && e.key <= '4') {
    const tabs = ['garage','shop','mods','race'];
    const idx = parseInt(e.key) - 1;
    if (idx < tabs.length) {
      if (raceState.active && !raceState.finished && tabs[idx] !== 'race') {
        alert('Corrida em andamento! Aguarde o término.');
        return;
      }
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      document.querySelector(`nav button[data-tab="${tabs[idx]}"]`).classList.add('active');
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.getElementById('tab-' + tabs[idx]).classList.add('active');
      game.currentTab = tabs[idx];
      renderAll();
    }
  }
});

// === DEV MODAL ===
document.getElementById('devBtn').addEventListener('click', () => {
  const s = devSettings;
  document.getElementById('devTachX').value = s.pos.tachX || 0;
  document.getElementById('devTachY').value = s.pos.tachY || 0;
  document.getElementById('devSpeedoX').value = s.pos.speedoX || 0;
  document.getElementById('devSpeedoY').value = s.pos.speedoY || 0;
  document.getElementById('devShiftX').value = s.pos.shiftLightX || 0;
  document.getElementById('devShiftY').value = s.pos.shiftLightY || 0;
  document.getElementById('devBoostX').value = s.pos.boostX || 0;
  document.getElementById('devBoostY').value = s.pos.boostY || 0;
  document.getElementById('devGearX').value = s.pos.gearX || 0;
  document.getElementById('devGearY').value = s.pos.gearY || 0;
  document.getElementById('devPsiX').value = s.pos.psiX || 0;
  document.getElementById('devPsiY').value = s.pos.psiY || 0;
  const activeCar = getActiveCar();
  const carId = activeCar ? activeCar.id : 'chevette_sl';
  const wp = getWheelPos(carId);
  document.getElementById('devWheelFx').value = wp.fx;
  document.getElementById('devWheelFy').value = wp.fy;
  document.getElementById('devWheelRx').value = wp.rx;
  document.getElementById('devWheelRy').value = wp.ry;
  document.getElementById('devWheelCarLabel').textContent = 'Carro ativo: ' + (activeCar ? activeCar.name : 'Nenhum');
  document.getElementById('devModal').classList.add('active');
});

document.getElementById('devClose').addEventListener('click', () => {
  document.getElementById('devModal').classList.remove('active');
});

document.getElementById('devSave').addEventListener('click', () => {
  devSettings.pos.tachX = Number(document.getElementById('devTachX').value) || 0;
  devSettings.pos.tachY = Number(document.getElementById('devTachY').value) || 0;
  devSettings.pos.speedoX = Number(document.getElementById('devSpeedoX').value) || 0;
  devSettings.pos.speedoY = Number(document.getElementById('devSpeedoY').value) || 0;
  devSettings.pos.shiftLightX = Number(document.getElementById('devShiftX').value) || 0;
  devSettings.pos.shiftLightY = Number(document.getElementById('devShiftY').value) || 0;
  devSettings.pos.boostX = Number(document.getElementById('devBoostX').value) || 0;
  devSettings.pos.boostY = Number(document.getElementById('devBoostY').value) || 0;
  devSettings.pos.gearX = Number(document.getElementById('devGearX').value) || 0;
  devSettings.pos.gearY = Number(document.getElementById('devGearY').value) || 0;
  devSettings.pos.psiX = Number(document.getElementById('devPsiX').value) || 0;
  devSettings.pos.psiY = Number(document.getElementById('devPsiY').value) || 0;
  const carId = getActiveCar() ? getActiveCar().id : 'chevette_sl';
  if (!devSettings.wheels) devSettings.wheels = {};
  const existing = devSettings.wheels[carId] || {};
  devSettings.wheels[carId] = {
    fx: Number(document.getElementById('devWheelFx').value) || 78,
    fy: Number(document.getElementById('devWheelFy').value) || 70,
    rx: Number(document.getElementById('devWheelRx').value) || 32,
    ry: Number(document.getElementById('devWheelRy').value) || 70,
    size: existing.size || 18
  };
  saveDevSettings();
  document.getElementById('devModal').classList.remove('active');
});

// === WHEEL EDITOR ===
const _wheelCtx = document.getElementById('wheelCanvas')?.getContext('2d');
let _wheelCarId = null;
let _wheelDragging = null;
let _wheelAngle = 0;
let _wheelAnimId = null;

function drawWheelEditor() {
  const canvas = document.getElementById('wheelCanvas');
  const ctx = _wheelCtx;
  if (!ctx || !_wheelCarId) return;
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const car = getCarById(_wheelCarId);
  if (!car) return;

  const baseW = 420, baseH = 235;
  const cx = (W - baseW) / 2, cy = (H - baseH) / 2;

  // background
  ctx.fillStyle = '#0a0a12';
  ctx.fillRect(0, 0, W, H);

  // car image
  const img = getCarImage(_wheelCarId);
  if (img) {
    ctx.drawImage(img, cx, cy, baseW, baseH);
  } else {
    ctx.fillStyle = '#1a1a2e';
    ctx.beginPath(); roundRect(ctx, cx, cy, baseW, baseH, 4); ctx.fill();
    ctx.fillStyle = '#555';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Sem imagem do carro', W / 2, cy + baseH / 2 + 4);
    ctx.textAlign = 'left';
  }

  // wheel positions
  const fx = Number(document.getElementById('wheelFx').value);
  const fy = Number(document.getElementById('wheelFy').value);
  const rx = Number(document.getElementById('wheelRx').value);
  const ry = Number(document.getElementById('wheelRy').value);
  const sizePct = Number(document.getElementById('wheelSize').value) || 18;

  const rw = baseW * sizePct / 100;
  const fpx = cx + baseW * fx / 100;
  const fpy = cy + baseH * fy / 100;
  const rpx = cx + baseW * rx / 100;
  const rpy = cy + baseH * ry / 100;

  // wheel images
  const owned = getOwnedCar(_wheelCarId);
  const rimType = owned && owned.mods ? (getModVisuals(owned).rimType) : 'stock';
  const wimg = getWheelImage(rimType, _wheelCarId);

  if (wimg) {
    ctx.save();
    ctx.translate(fpx, fpy);
    ctx.rotate(_wheelAngle);
    ctx.drawImage(wimg, -rw/2, -rw/2, rw, rw);
    ctx.restore();
    ctx.save();
    ctx.translate(rpx, rpy);
    ctx.rotate(_wheelAngle);
    ctx.drawImage(wimg, -rw/2, -rw/2, rw, rw);
    ctx.restore();
  } else {
    // draw circles as fallback
    ctx.fillStyle = 'rgba(255,107,53,0.7)';
    ctx.beginPath(); ctx.arc(fpx, fpy, rw/2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(79,195,247,0.7)';
    ctx.beginPath(); ctx.arc(rpx, rpy, rw/2, 0, Math.PI * 2); ctx.fill();
  }

  // crosshair markers
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 1;
  [ {x:fpx,y:fpy}, {x:rpx,y:rpy} ].forEach(p => {
    ctx.beginPath(); ctx.moveTo(p.x - 6, p.y); ctx.lineTo(p.x + 6, p.y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(p.x, p.y - 6); ctx.lineTo(p.x, p.y + 6); ctx.stroke();
  });

  // labels
  ctx.fillStyle = '#ff6b35';
  ctx.font = 'bold 10px sans-serif';
  ctx.fillText('D', fpx + rw/2 + 4, fpy + 3);
  ctx.fillStyle = '#4fc3f7';
  ctx.fillText('T', rpx + rw/2 + 4, rpy + 3);

  // distance label
  const dist = Math.abs(fx - rx).toFixed(1);
  document.getElementById('wheelDistLabel').textContent = dist + '%';
}

function updateWheelEditor() {
  ['wheelFx','wheelFy','wheelRx','wheelRy','wheelSize'].forEach(id => {
    document.getElementById(id + 'Val').textContent = document.getElementById(id).value;
  });
  drawWheelEditor();
}

function loadWheelEditorFor(carId) {
  _wheelCarId = carId;
  const wp = getWheelPos(carId);
  document.getElementById('wheelFx').value = wp.fx;
  document.getElementById('wheelFy').value = wp.fy;
  document.getElementById('wheelRx').value = wp.rx;
  document.getElementById('wheelRy').value = wp.ry;
  document.getElementById('wheelSize').value = wp.size || 18;
  updateWheelEditor();
}

document.getElementById('wheelBtn')?.addEventListener('click', () => {
  const sel = document.getElementById('wheelCarSelect');
  sel.innerHTML = '';
  CARS.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.name;
    sel.appendChild(opt);
  });
  const activeId = getActiveCar() ? getActiveCar().id : 'chevette_sl';
  sel.value = activeId;
  loadWheelEditorFor(activeId);
  document.getElementById('wheelModal').classList.add('active');
  _wheelAngle = 0;
  function animate() { _wheelAngle += 0.04; drawWheelEditor(); _wheelAnimId = requestAnimationFrame(animate); }
  _wheelAnimId = requestAnimationFrame(animate);
  setTimeout(updateWheelEditor, 50);
});

document.getElementById('wheelCarSelect')?.addEventListener('change', (e) => {
  loadWheelEditorFor(e.target.value);
});

document.getElementById('wheelClose')?.addEventListener('click', () => {
  if (_wheelAnimId) { cancelAnimationFrame(_wheelAnimId); _wheelAnimId = null; }
  document.getElementById('wheelModal').classList.remove('active');
  _wheelDragging = null;
});

document.getElementById('wheelSave')?.addEventListener('click', () => {
  if (!_wheelCarId) return;
  if (!devSettings.wheels) devSettings.wheels = {};
  devSettings.wheels[_wheelCarId] = {
    fx: Number(document.getElementById('wheelFx').value),
    fy: Number(document.getElementById('wheelFy').value),
    rx: Number(document.getElementById('wheelRx').value),
    ry: Number(document.getElementById('wheelRy').value),
    size: Number(document.getElementById('wheelSize').value) || 18
  };
  saveDevSettings();
  document.getElementById('wheelModal').classList.remove('active');
  if (_wheelAnimId) { cancelAnimationFrame(_wheelAnimId); _wheelAnimId = null; }
  _wheelDragging = null;
});

['wheelFx','wheelFy','wheelRx','wheelRy','wheelSize'].forEach(id => {
  document.getElementById(id)?.addEventListener('input', updateWheelEditor);
});

// Canvas drag support
const wheelCanvas = document.getElementById('wheelCanvas');
if (wheelCanvas) {
  function wheelCanvasPos(e) {
    const rect = wheelCanvas.getBoundingClientRect();
    const scaleX = wheelCanvas.width / rect.width;
    const scaleY = wheelCanvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
  }

  function whichWheel(cx, cy) {
    const W = wheelCanvas.width, H = wheelCanvas.height;
    const baseW = 420, baseH = 235;
    const x0 = (W - baseW) / 2, y0 = (H - baseH) / 2;
    const fx = Number(document.getElementById('wheelFx').value);
    const fy = Number(document.getElementById('wheelFy').value);
    const rx = Number(document.getElementById('wheelRx').value);
    const ry = Number(document.getElementById('wheelRy').value);
    const sizePct = Number(document.getElementById('wheelSize').value) || 18;
    const fpx = x0 + baseW * fx / 100, fpy = y0 + baseH * fy / 100;
    const rpx = x0 + baseW * rx / 100, rpy = y0 + baseH * ry / 100;
    const r = baseW * sizePct / 100 / 2 + 8;
    if (Math.abs(cx - fpx) < r && Math.abs(cy - fpy) < r) return 'f';
    if (Math.abs(cx - rpx) < r && Math.abs(cy - rpy) < r) return 'r';
    return null;
  }

  wheelCanvas.addEventListener('mousedown', (e) => {
    const p = wheelCanvasPos(e);
    _wheelDragging = whichWheel(p.x, p.y);
    if (_wheelDragging) wheelCanvas.style.cursor = 'grabbing';
  });

  wheelCanvas.addEventListener('mousemove', (e) => {
    const p = wheelCanvasPos(e);
    if (_wheelDragging) {
      const W = wheelCanvas.width, H = wheelCanvas.height;
      const baseW = 420, baseH = 235;
      const x0 = (W - baseW) / 2, y0 = (H - baseH) / 2;
      const pctX = Math.max(0, Math.min(100, (p.x - x0) / baseW * 100));
      const pctY = Math.max(0, Math.min(100, (p.y - y0) / baseH * 100));
      if (_wheelDragging === 'f') {
        document.getElementById('wheelFx').value = pctX.toFixed(1);
        document.getElementById('wheelFy').value = pctY.toFixed(1);
      } else {
        document.getElementById('wheelRx').value = pctX.toFixed(1);
        document.getElementById('wheelRy').value = pctY.toFixed(1);
      }
      updateWheelEditor();
    } else {
      wheelCanvas.style.cursor = whichWheel(p.x, p.y) ? 'grab' : 'default';
    }
  });

  wheelCanvas.addEventListener('mouseup', () => {
    _wheelDragging = null;
    wheelCanvas.style.cursor = 'grab';
  });

  wheelCanvas.addEventListener('mouseleave', () => {
    _wheelDragging = null;
    wheelCanvas.style.cursor = 'grab';
  });

  wheelCanvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const p = wheelCanvasPos(e);
    _wheelDragging = whichWheel(p.x, p.y);
  });

  wheelCanvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (!_wheelDragging) return;
    const p = wheelCanvasPos(e);
    const W = wheelCanvas.width, H = wheelCanvas.height;
    const baseW = 420, baseH = 235;
    const x0 = (W - baseW) / 2, y0 = (H - baseH) / 2;
    const pctX = Math.max(0, Math.min(100, (p.x - x0) / baseW * 100));
    const pctY = Math.max(0, Math.min(100, (p.y - y0) / baseH * 100));
    if (_wheelDragging === 'f') {
      document.getElementById('wheelFx').value = pctX.toFixed(1);
      document.getElementById('wheelFy').value = pctY.toFixed(1);
    } else {
      document.getElementById('wheelRx').value = pctX.toFixed(1);
      document.getElementById('wheelRy').value = pctY.toFixed(1);
    }
    updateWheelEditor();
  });

  wheelCanvas.addEventListener('touchend', () => { _wheelDragging = null; });
}

// === INITIALIZE ===
(function init() {
  const meta = getCareerMeta();

  if (!meta.activeSlot && !Object.keys(meta.slots).length) {
    const legacyData = localStorage.getItem('streetRacingEmpire');
    if (legacyData) {
      try {
        const parsed = JSON.parse(legacyData);
        if (parsed.ownedCars && parsed.ownedCars.length > 0) {
          const data = {
            money: parsed.money ?? 10000,
            ownedCars: parsed.ownedCars || [],
            activeCarId: parsed.activeCarId || null,
            wins: parsed.wins ?? 0,
            losses: parsed.losses ?? 0
          };
          saveCareerData(0, data);
          meta.slots[0] = 'Jogador';
          meta.activeSlot = 0;
          saveCareerMeta(meta);
          localStorage.removeItem('streetRacingEmpire');
        }
      } catch(e) {}
    }
  }

  if (meta.activeSlot != null && meta.slots[meta.activeSlot]) {
    loadGame();
    renderAll();
    updateCareerHeader();
    hideCareerScreen();
  } else {
    showCareerScreen();
  }

  // Expose for inline onclick
  window.switchModsSubTab = switchModsSubTab;
  window.repairEngine = repairEngine;
  window.newEngine = newEngine;
  window.repairTurbo = repairTurbo;
  window.newTurbo = newTurbo;
  window.setBoostLevel = setBoostLevel;

  // Preload car images and shift light images
  preloadCarImages();
  preloadShiftLightImages();
  preloadWheelImages();
  let refreshTimer = null;
  onCarImageLoaded(() => {
    if (refreshTimer) clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      if (game) {
        const tab = document.querySelector('nav .active');
        if (tab) {
          const t = tab.dataset.tab;
          if (t === 'garage') renderGarage();
          else if (t === 'shop') renderShop();
          else if (t === 'mods') renderMods();
        }
      }
    }, 200);
  });
})();
