// === RACE ===
function startRace(raceId) {
  const car = getActiveCar();
  if (!car) return;
  const race = RACES.find(r => r.id === raceId);
  if (!race) return;
  if (game.money < race.entry) return;

  game.money -= race.entry;
  const stats = carPower(car);
  const opponent = opponentForRace(race, stats.hp);

  const canvas = document.getElementById('raceCanvas');
  canvas.classList.add('active');
  document.getElementById('raceContent').innerHTML = '';

  raceState.active = true;
  raceState.started = false;
  raceState.finished = false;
  raceState.playerPos = 0;
  raceState.opponentPos = 0;
  raceState.playerSpeed = 0;
  raceState.opponentSpeed = 0;
  raceState.distance = race.distance;
  raceState.countdown = 3;
  raceState.currentRace = race;
  raceState.opponentCar = opponent;
  raceState.reactionHit = false;
  raceState.reactBonus = 1.0;
  raceState.result = null;
  raceState.playerGear = 0;
  raceState.playerRPM = IDLE_RPM;
  raceState.opponentGear = 0;
  raceState.opponentRPM = IDLE_RPM;
  raceState.oppShiftTimer = 0;
  raceState.oppGearStartRPM = IDLE_RPM;
  raceState.oppGearTargetRPM = IDLE_RPM;
  raceState.shiftCooldown = 0;
  raceState.shiftPenalty = 0;
  raceState.oppShiftPenalty = 0;
  raceState.shiftDelay = getShiftDelay(car) * 60;
  raceState.missedShift = false;
  raceState.wheelAngle = 0;
  raceState.wheelAnglePowered = 0;
  raceState.oppWheelAngle = 0;
  raceState.oppWheelAnglePowered = 0;
  raceState.playerWheelspin = 0;
  raceState.oppWheelspin = 0;
  raceState.playerFinishSpeed = 0;
  raceState.opponentFinishSpeed = 0;
  raceState.engineHealth = 100;
  raceState.turboHealth = null;
  raceState.smokeParticles = [];
  raceState.turboSmokeTimer = 0;
  raceState.tireMarks = [];
  raceState.finishTimer = null;
  raceState.engineDmgTimer = 0;
  raceState.launchApplied = false;
  raceState.countdownTimer = null;
  raceState.raceStartTime = 0;
  raceState.playerTime = null;
  raceState.opponentTime = null;

  const owned = getOwnedCar(car.id);
  raceState.engineHealth = (owned && owned.engineHealth) || 100;
  raceState.turboHealth = owned && owned.turboHealth != null ? owned.turboHealth : null;
  const ecuModId = owned && owned.mods && owned.mods.perifericos_ecu;
  const ecuMod = ecuModId ? MODS.perifericos_ecu.items.find(m => m.id === ecuModId) : null;
  const ecuUnlocked = ecuMod && ecuMod.unlocksSpeed;
  raceState.playerMaxSpeed = calcMaxSpeed(stats.hp, ecuUnlocked);
  raceState.opponentMaxSpeed = calcMaxSpeed(opponent.hp, false);
  raceState.playerMaxSpeed = Math.max(0.4, Math.min(raceState.playerMaxSpeed, 2.50));
  raceState.opponentMaxSpeed = Math.max(0.4, Math.min(raceState.opponentMaxSpeed, 2.50));

  document.getElementById('raceStatus').textContent = 'Prepare-se...';
  document.getElementById('raceStatus').className = 'race-status flash';

  setTimeout(() => {
    raceState.started = true;
    raceState.countdown = 3;
    runCountdown();
  }, 500);

  saveGame();
}

function runCountdown() {
  if (raceState.countdown > 0) {
    const el = document.getElementById('raceStatus');
    el.textContent = '';
    el.className = 'race-status flash';
    raceState.countdown--;
    drawRace();
    raceState.countdownTimer = setTimeout(runCountdown, 800);
  } else {
    const car = getActiveCar();
    const limits = car ? getCarRpmLimits(car) : { redline: 6800, maxRpm: 8000 };
    raceState.started = true;
    raceState.countdown = -1;
    raceState.reactionHit = false;
    raceState.reactBonus = 1.0;
    raceState.playerGear = 0;
    raceState.playerRPM = limits.redline;
    const gd0 = getGearData(car);
    raceState.playerSpeed = limits.redline / (gd0.ratios[0] * gd0.finalDrive * 1200);
    drawRace();
    document.getElementById('raceStatus').textContent = '⚡ PRESSIONE ESPAÇO / ↑ / W PARA LARGAR!';
    document.getElementById('raceStatus').className = 'race-status flash';
    document.getElementById('raceCanvas').classList.add('active');
    raceState.countdownTimer = setTimeout(() => {
      if (!raceState.reactionHit && raceState.active) {
        raceState.reactionHit = true;
        raceState.reactBonus = 0.8;
        raceState.launchApplied = false;
        document.getElementById('raceStatus').textContent = 'LARGADA ATRASADA! -20% potência!';
        document.getElementById('raceStatus').className = 'race-status';
        setTimeout(() => {
          if (raceState.active) {
            document.getElementById('raceStatus').textContent = '🏁 CORRENDO... TROQUE AS MARCHAS!';
            document.getElementById('raceStatus').className = 'race-status';
            runRace();
          }
        }, 400);
      }
    }, 1200);
  }
}

function doLaunch() {
  if (raceState.reactionHit || !raceState.active) return;
  const car = getActiveCar();
  if (!car) return;
  const limits = getCarRpmLimits(car);
  raceState.reactionHit = true;
  raceState.reactBonus = 1.0;
  raceState.launchApplied = false;
  raceState.playerGear = 0;
  raceState.playerRPM = limits.redline;
  const gd = getGearData(car);
  raceState.playerSpeed = limits.redline / (gd.ratios[0] * gd.finalDrive * 1200);
  if (raceState.countdownTimer) {
    clearTimeout(raceState.countdownTimer);
    raceState.countdownTimer = null;
  }
  document.getElementById('raceStatus').textContent = '⚡ LARGOU!';
  document.getElementById('raceStatus').className = 'race-status';
  setTimeout(() => {
    if (raceState.active) {
      document.getElementById('raceStatus').textContent = '🏁 CORRENDO... TROQUE AS MARCHAS!';
      document.getElementById('raceStatus').className = 'race-status';
      runRace();
    }
  }, 200);
}

function runRace() {
  if (raceState.finished || !raceState.active) return;
  if (raceState.raceStartTime === 0) raceState.raceStartTime = performance.now();

  const car = getActiveCar();
  if (!car) return;
  const stats = carPower(car);

  if (raceState.shiftCooldown > 0) raceState.shiftCooldown--;
  if (raceState.shiftPenalty > 0) raceState.shiftPenalty--;
  if (raceState.oppShiftPenalty > 0) raceState.oppShiftPenalty--;
  if (!raceState.launchApplied) {
    raceState.launchApplied = true;
  } else if (raceState.shiftPenalty > 0 && raceState.shiftTargetRPM !== undefined) {
    const progress = 1 - raceState.shiftPenalty / raceState.shiftDelay;
    raceState.playerRPM = raceState.shiftStartRPM + (raceState.shiftTargetRPM - raceState.shiftStartRPM) * progress;
  } else {
    raceState.playerRPM = calcRPM(raceState.playerSpeed, raceState.playerGear, car);
  }

  const owned = getOwnedCar(car.id);
  let playerGrip = owned ? getTraction(car, owned) : 0.5;

  // BBG: per-gear grip boost elimina patinação
  if (owned && owned.mods && owned.mods.perifericos_bbg && owned.mods.perifericos_bbg !== 'bbg_stock') {
    const maxGear = (car.gears || GEAR_RATIOS).length - 1;
    const bbgGrip = 0.6 + 0.4 * (1 - raceState.playerGear / Math.max(1, maxGear));
    playerGrip *= (1 + bbgGrip);
  }

  const oppGrip = getTraction(raceState.opponentCar, null);

  const limits = getCarRpmLimits(car);
  const accelRPM = Math.min(raceState.playerRPM, limits.maxRpm);
  const playerResult = calcAccel(accelRPM, raceState.playerGear, stats.torque, stats.weight, car, playerGrip, owned);
  let playerAccel = playerResult.accel * raceState.reactBonus;
  raceState.playerWheelspin = playerResult.wheelspin;

  if (raceState.shiftPenalty > 0) {
    const delay = raceState.shiftDelay;
    const progress = 1 - raceState.shiftPenalty / delay;
    playerAccel *= (0.3 + 0.7 * progress);
  }

  if (accelRPM >= limits.redline && raceState.playerGear < (car.gears || GEAR_RATIOS).length - 1) {
    playerAccel *= 0.6;
  }

  const healthFactor = raceState.engineHealth / 100;
  playerAccel *= (0.2 + 0.8 * healthFactor);
  if (raceState.engineHealth <= 0) {
    raceState.playerSpeed *= 0.98;
    playerAccel = 0;
  }

  // Engine cut + gradual deceleration after crossing the finish line
  if (raceState.playerTime !== null) {
    raceState.playerRPM = Math.max(0, raceState.playerRPM - 200);
    if (raceState.playerSpeed > 0) playerAccel = -0.003;
    else playerAccel = 0;
  }

  const oppCar = raceState.opponentCar;
  const oppLimits = getCarRpmLimits(oppCar);
  raceState.opponentRPM = calcRPM(raceState.opponentSpeed, raceState.opponentGear, oppCar);
  const oppGd = getGearData(oppCar);
  if (raceState.opponentRPM >= oppLimits.shiftOptimal && raceState.opponentGear < oppGd.ratios.length - 1) {
    raceState.opponentRPM = IDLE_RPM;
    raceState.opponentGear++;
    raceState.oppShiftPenalty = 20;
  }
  const oppResult = calcAccel(raceState.opponentRPM, raceState.opponentGear, oppCar.torque, oppCar.weight, oppCar, oppGrip);
  let oppAccel = oppResult.accel * (0.92 + Math.random() * 0.08);
  raceState.oppWheelspin = oppResult.wheelspin;
  if (raceState.oppShiftPenalty > 0) {
    const progress = 1 - raceState.oppShiftPenalty / 20;
    oppAccel *= (0.3 + 0.7 * progress);
  }

  raceState.playerSpeed = Math.min(raceState.playerSpeed + playerAccel, raceState.playerMaxSpeed);
  const gd = getGearData(car);
  if (raceState.playerGear < gd.ratios.length) {
    const maxRpmSpeed = limits.maxRpm / (gd.ratios[raceState.playerGear] * gd.finalDrive * 1200);
    raceState.playerSpeed = Math.min(raceState.playerSpeed, maxRpmSpeed);
  }
  raceState.opponentSpeed = Math.min(raceState.opponentSpeed + oppAccel, raceState.opponentMaxSpeed);
  if (raceState.opponentGear < oppGd.ratios.length) {
    const oppMaxRpmSpeed = oppLimits.maxRpm / (oppGd.ratios[raceState.opponentGear] * oppGd.finalDrive * 1200);
    raceState.opponentSpeed = Math.min(raceState.opponentSpeed, oppMaxRpmSpeed);
  }

  raceState.playerPos += raceState.playerSpeed;
  raceState.opponentPos += raceState.opponentSpeed * (0.94 + Math.random() * 0.06);

  // Continuous engine damage from boost during race
  if (owned && raceState.engineHealth > 0) {
    const pressure = getTurboPressure(owned, car);
    if (pressure > 0) {
      raceState.engineDmgTimer++;
      if (raceState.engineDmgTimer >= 30) {
        raceState.engineDmgTimer = 0;
        const resistance = getEffectiveResistance(owned, car);
        const damage = calcEngineDamage(pressure, resistance, owned, raceState.engineHealth, car);
        if (damage > 0) {
          raceState.engineHealth = Math.max(0, raceState.engineHealth - damage);
        }
      }
    }
  }

  // Turbo damage from overboost during race
  if (owned && raceState.turboHealth != null) {
    const turboMod = getTurboMod(owned) || getTurboSource(owned, car);
    if (turboMod) {
      const pressure = getTurboPressure(owned, car);
      if (pressure > turboMod.turboBar) {
        raceState.turboDmgTimer = (raceState.turboDmgTimer || 0) + 1;
        if (raceState.turboDmgTimer >= 30) {
          raceState.turboDmgTimer = 0;
          const tDmg = calcTurboDamage(pressure, turboMod);
          if (tDmg > 0) {
            raceState.turboHealth = Math.max(0, (raceState.turboHealth || 100) - tDmg);
          }
        }
      }
    }
  }

  const playerSpinFactor = 1 + raceState.playerWheelspin * 3;
  const oppSpinFactor = 1 + raceState.oppWheelspin * 3;
  raceState.wheelAngle += raceState.playerSpeed * 0.5;
  raceState.wheelAnglePowered += raceState.playerSpeed * 0.5 * playerSpinFactor;
  raceState.oppWheelAngle += raceState.opponentSpeed * 0.5;
  raceState.oppWheelAnglePowered += raceState.opponentSpeed * 0.5 * oppSpinFactor;

  // Post-finish timer: 10s WO after first finisher, 2s grace after both
  const now = performance.now();
  if (raceState.playerPos >= raceState.distance && raceState.playerTime === null) {
    raceState.playerTime = (now - raceState.raceStartTime) / 1000;
    raceState.playerFinishSpeed = raceState.playerSpeed;
    if (raceState.finishTimer === null) raceState.finishTimer = 600;
  }
  if (raceState.opponentPos >= raceState.distance && raceState.opponentTime === null) {
    raceState.opponentTime = (now - raceState.raceStartTime) / 1000;
    raceState.opponentFinishSpeed = raceState.opponentSpeed;
    if (raceState.finishTimer === null) raceState.finishTimer = 600;
  }
  if (raceState.playerTime !== null && raceState.opponentTime !== null && raceState.finishTimer !== null) {
    raceState.finishTimer = Math.min(raceState.finishTimer, 120);
  }

  if (raceState.finishTimer !== null) {
    raceState.finishTimer--;
    if (raceState.finishTimer <= 0) {
      finishRace();
      return;
    }
  }

  drawRace();

  raceState.frameId = requestAnimationFrame(runRace);
}

function finishRace() {
  raceState.finished = true;
  raceState.active = false;
  if (raceState.frameId) cancelAnimationFrame(raceState.frameId);

  const car = getActiveCar();
  let won;
  if (raceState.playerTime !== null && raceState.opponentTime !== null) {
    won = raceState.playerTime < raceState.opponentTime;
  } else {
    won = raceState.playerTime !== null;
  }
  const race = raceState.currentRace;

  const diffRep = race.diff + 0.3;
  const repGain = Math.round(15 * diffRep);
  const repLoss = Math.round(10 * diffRep);

  if (won) {
    const prize = race.prize;
    game.money += prize;
    game.wins++;
    game.reputation += repGain;
    if (car) {
      const owned = getOwnedCar(car.id);
      if (owned) owned.raceCount = (owned.raceCount || 0) + 1;
    }
    const wo = raceState.opponentTime === null;
    document.getElementById('modalTitle').textContent = wo ? 'VITÓRIA POR W.O.!' : 'VITÓRIA!';
    document.getElementById('modalTitle').style.color = '#ffd700';
    const pTime = raceState.playerTime !== null ? raceState.playerTime.toFixed(3) : '---';
    const oTime = raceState.opponentTime !== null ? raceState.opponentTime.toFixed(3) : '---';
    const pSpeed = Math.round(raceState.playerFinishSpeed * SPEED_TO_KMH);
    const oSpeed = Math.round(raceState.opponentFinishSpeed * SPEED_TO_KMH);
    document.getElementById('modalText').innerHTML =
      (wo ? `Oponente não completou a prova!<br>` : `Você venceu!<br>`) +
      `<span style="color:#4fc3f7">Seu tempo:</span> <strong>${pTime}s</strong>  |  Vel: <strong>${pSpeed} km/h</strong><br>` +
      `<span style="color:#ff5252">Oponente:</span> <strong>${oTime}s</strong>  |  Vel: <strong>${oSpeed} km/h</strong><br>` +
      `Prêmio: <strong style="color:#ffd700">$${fmt(prize)}</strong><br>` +
      `<span style="color:#4fc3f7">Reputação <strong style="color:#fff">+${repGain}</strong></span>`;
  } else {
    game.losses++;
    game.reputation = Math.max(0, game.reputation - repLoss);
    const wo = raceState.playerTime === null;
    document.getElementById('modalTitle').textContent = wo ? 'DERROTA POR W.O.!' : 'DERROTA!';
    document.getElementById('modalTitle').style.color = '#ff5252';
    const pTime = raceState.playerTime !== null ? raceState.playerTime.toFixed(3) : '---';
    const oTime = raceState.opponentTime !== null ? raceState.opponentTime.toFixed(3) : '---';
    const pSpeed = Math.round(raceState.playerFinishSpeed * SPEED_TO_KMH);
    const oSpeed = Math.round(raceState.opponentFinishSpeed * SPEED_TO_KMH);
    document.getElementById('modalText').innerHTML =
      (wo ? `Você não completou a prova!<br>` : `Você perdeu por pouco!<br>`) +
      `<span style="color:#4fc3f7">Seu tempo:</span> <strong>${pTime}s</strong>  |  Vel: <strong>${pSpeed} km/h</strong><br>` +
      `<span style="color:#ff5252">Oponente:</span> <strong>${oTime}s</strong>  |  Vel: <strong>${oSpeed} km/h</strong><br>` +
      `Taxa de entrada perdida: <strong style="color:#ff5252">$${fmt(race.entry)}</strong><br>` +
      `<span style="color:#ff5252">Reputação <strong style="color:#fff">-${repLoss}</strong></span>`;
  }

  document.getElementById('modalBtn').onclick = () => {
    document.getElementById('resultModal').classList.remove('active');
    document.getElementById('raceCanvas').classList.remove('active');
    document.getElementById('raceCanvas').style.display = '';
    raceState.active = false;
    raceState.finished = false;
    raceState.started = false;
    raceState.countdown = -2;
    raceState.reactionHit = true;
    raceState.playerPos = 0;
    raceState.opponentPos = 0;
    raceState.playerSpeed = 0;
    raceState.opponentSpeed = 0;
    renderAll();
  };
  document.getElementById('resultModal').classList.add('active');

  document.getElementById('raceStatus').textContent = won ? 'VOCÊ VENCEU!' : 'VOCÊ PERDEU!';
  drawRace();
  if (car) {
    const ownedCar = getOwnedCar(car.id);
    if (ownedCar) ownedCar.engineHealth = raceState.engineHealth;
    if (ownedCar && raceState.turboHealth != null) ownedCar.turboHealth = raceState.turboHealth;
  }
  saveGame();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCheckeredLine(ctx, x, y, stripW, h) {
  const size = 10;
  for (let row = 0; row < Math.ceil(h / size); row++) {
    for (let col = 0; col < Math.ceil(stripW / size); col++) {
      ctx.fillStyle = (row + col) % 2 === 0 ? '#fff' : '#111';
      ctx.fillRect(x + col * size, y + row * size, size, size);
    }
  }
}

function spawnSmoke(worldX, worldY, speed, intensity, type) {
  if (raceState.smokeParticles.length > 200) return;
  const count = 1 + Math.floor(Math.random() * 3);
  for (let i = 0; i < count; i++) {
    raceState.smokeParticles.push({
      x: worldX + (Math.random() - 0.5) * 14,
      y: worldY + (Math.random() - 0.5) * 8,
      vx: -2 - speed * 12 + (Math.random() - 0.5) * 3,
      vy: -(1 + Math.random() * 1.5),
      life: 40 + Math.floor(Math.random() * 25),
      maxLife: 65,
      size: 2 + Math.random() * 3,
      maxSize: 5 + intensity * 6 + Math.random() * 4,
      opacity: 0.25 + intensity * 0.3 + Math.random() * 0.15,
      type: type || 'tire'
    });
  }
}

function drawTireMarks(ctx) {
  const car = getActiveCar();
  if (!car) return;
  const marks = raceState.tireMarks;
  for (let i = marks.length - 1; i >= 0; i--) {
    const m = marks[i];
    m.life--;
    if (m.life <= 0) { marks.splice(i, 1); continue; }
    const screenX = carScreenX + (m.worldX - raceState.playerPos) * PPM;
    if (screenX > -20 && screenX < 960 + 20) {
      const opacity = (m.life / m.maxLife) * 0.5;
      ctx.fillStyle = `rgba(20,20,20,${opacity})`;
      ctx.fillRect(screenX, m.roadY - 1, m.width, 3);
    }
  }
}

function drawSmoke(ctx) {
  const particles = raceState.smokeParticles;
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life--;
    if (p.life <= 0) { particles.splice(i, 1); continue; }

    const age = 1 - p.life / p.maxLife;
    p.x += p.vx;
    p.y += p.vy;
    p.vy *= 0.985;
    p.vy += (Math.random() - 0.5) * 0.04;
    p.vx += (Math.random() - 0.5) * 0.06;
    const size = Math.min(p.maxSize, p.size + age * 7);
    const opacity = Math.max(0, p.opacity * (1 - age * 0.65));

    ctx.fillStyle = p.type === 'turbo' ? `rgba(255,255,255,${opacity})` : `rgba(180,180,180,${opacity})`;
    ctx.beginPath(); ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
    ctx.fill();
  }
}

const PPM = 8;
const carW = 320, carH = 178;
const carScreenX = 250;

function drawChristmasTree(ctx, roadTop, roadH) {
  const cd = raceState.countdown;
  const showAfterGo = cd === -1 && !raceState.reactionHit;
  if (cd < 0 && !showAfterGo) return;

  const cx = 960 / 2, cy = roadTop + roadH / 2;
  const r = 7, gap = 16, w = 18;

  let phase = 0;
  if (cd === 2) phase = 1;
  else if (cd === 1) phase = 2;
  else if (cd === 0) phase = 3;
  else if (showAfterGo) phase = 4;

  const colors = ['#ff8c00','#ff8c00','#ff8c00','#00cc00'];
  const ys = [-1.5, -0.5, 0.5, 1.5];

  // Pole
  ctx.fillStyle = '#111';
  ctx.fillRect(cx - w / 2, cy - 2 * gap - r - 2, w, 4 * gap + 4);
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 1;
  ctx.strokeRect(cx - w / 2, cy - 2 * gap - r - 2, w, 4 * gap + 4);

  for (let i = 0; i < 4; i++) {
    const ly = cy + ys[i] * gap;
    const on = phase >= i + 1;
    if (on) {
      const g = ctx.createRadialGradient(cx, ly, 0, cx, ly, r * 3);
      g.addColorStop(0, colors[i]);
      g.addColorStop(0.4, colors[i] + '88');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, ly, r * 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = colors[i];
      ctx.beginPath(); ctx.arc(cx, ly, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1;
      ctx.stroke();
    } else {
      ctx.fillStyle = '#222';
      ctx.beginPath(); ctx.arc(cx, ly, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
}

function drawRace() {
  const canvas = document.getElementById('raceCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  ctx.clearRect(0, 0, W, H);

  const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
  skyGrad.addColorStop(0, '#0a0f1a');
  skyGrad.addColorStop(0.5, '#141e30');
  skyGrad.addColorStop(1, '#1a1a2e');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#fff';
  for (let i = 0; i < 30; i++) {
    ctx.globalAlpha = 0.2 + (i % 5) * 0.15;
    ctx.beginPath();
    ctx.arc((i * 97 + 31) % W, (i * 53 + 17) % (H * 0.35), 0.5 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const roadTop = 30;
  const roadH = H - roadTop - 155;

  // Side-scrolling camera
  const cameraX = raceState.playerPos * PPM;

  ctx.fillStyle = '#1e1e1e';
  ctx.fillRect(0, roadTop, W, roadH);

  // Road surface markings (scrolling)
  ctx.strokeStyle = 'rgba(255,255,255,0.07)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 20; i++) {
    let x = (i * 70 - cameraX * 2) % (W + 100);
    if (x < 0) x += W + 100;
    ctx.beginPath();
    ctx.moveTo(x - 50, roadTop + 8);
    ctx.lineTo(x - 50, roadTop + roadH - 8);
    ctx.stroke();
  }

  // Scrolling center line
  ctx.strokeStyle = '#ffd700';
  ctx.lineWidth = 2;
  ctx.setLineDash([15, 12]);
  ctx.lineDashOffset = cameraX;
  ctx.beginPath();
  ctx.moveTo(0, roadTop + roadH / 2);
  ctx.lineTo(W, roadTop + roadH / 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.lineDashOffset = 0;

  ctx.strokeStyle = '#555';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, roadTop); ctx.lineTo(W, roadTop); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, roadTop + roadH); ctx.lineTo(W, roadTop + roadH); ctx.stroke();

  // Scrolling speed lines
  if (raceState.playerSpeed > 0.15) {
    const speedFactor = Math.min(8, 2 + raceState.playerSpeed * 4);
    const count = Math.min(20, 6 + Math.floor(raceState.playerSpeed * 8));
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let i = 0; i < count; i++) {
      const ly = roadTop + 10 + i * (roadH - 20) / count;
      const offset = (cameraX * speedFactor + i * 40) % 300;
      ctx.beginPath();
      ctx.moveTo(offset - 300, ly);
      ctx.lineTo(offset, ly);
      ctx.stroke();
    }
  }

  // Finish line (checkered)
  const finishX = carScreenX + carW + (raceState.distance * PPM - cameraX);
  if (finishX > -30 && finishX < W + 10) {
    drawCheckeredLine(ctx, finishX, roadTop, 30, roadH);
  }

  const progX = 60, progY = 14, progW = W - 120, progH = 16;
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.beginPath(); roundRect(ctx, progX, progY, progW, progH, 7); ctx.fill();
  ctx.fillStyle = '#333';
  ctx.beginPath(); roundRect(ctx, progX, progY, progW, progH, 7); ctx.fill();

  if (raceState.distance > 0) {
    const pPct = Math.min(raceState.playerPos / raceState.distance, 1);
    const oPct = Math.min(raceState.opponentPos / raceState.distance, 1);

    ctx.fillStyle = '#ff6b35';
    ctx.beginPath(); roundRect(ctx, progX + 2, progY + 2, (progW - 4) * pPct, progH - 4, 5); ctx.fill();
    ctx.fillStyle = '#4fc3f7';
    ctx.fillRect(progX + 2, progY + 2, (progW - 4) * oPct, progH - 4);

    ctx.fillStyle = '#ff6b35';
    ctx.font = 'bold 10px sans-serif';
    const voceLabelX = progX + 2 + (progW - 4) * pPct;
    ctx.fillText(`VOCÊ`, Math.max(progX + 2, voceLabelX - 20), progY - 2);
    ctx.fillStyle = '#4fc3f7';
    const advLabelX = progX + 2 + (progW - 4) * oPct;
    ctx.fillText(`ADV`, Math.min(Math.max(progX + 2, advLabelX - 18), W - progX - 55), progY - 2);
  }

  drawTireMarks(ctx);

  // Opponent car
  if (raceState.opponentCar) {
    const relPos = (raceState.opponentPos - raceState.playerPos) * PPM;
    const oppScreenX = carScreenX + relPos;
    const oy = roadTop + roadH * 0.25 - carH / 2;
    if (oppScreenX > -carW && oppScreenX < W + carW) {
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath(); ctx.ellipse(oppScreenX + carW * 0.5, oy + carH * 0.80, carW * 0.45, 10, 0, 0, Math.PI * 2); ctx.fill();
      const odt = raceState.opponentCar.drivetrain || 'RWD';
      const owBase = raceState.oppWheelAngle;
      const owPower = raceState.oppWheelAnglePowered;
      const oFrontAngle = odt === 'FWD' || odt === 'AWD' ? owPower : owBase;
      const oRearAngle = odt === 'RWD' || odt === 'AWD' ? owPower : owBase;
      drawDetailedCar(ctx, oppScreenX, oy, carW, carH, raceState.opponentCar.color || '#4fc3f7', 'stock', {}, raceState.opponentCar.id, oFrontAngle, oRearAngle);
      if (raceState.oppWheelspin > 0.02) {
        const owp = getWheelPos(raceState.opponentCar.id);
        const axles = odt === 'AWD' ? [owp.rx / 100, owp.fx / 100] : odt === 'FWD' ? [owp.fx / 100] : [owp.rx / 100];
        const intensity = Math.min(1, raceState.oppWheelspin);
        for (const axle of axles) {
          const sx = oppScreenX + carW * axle;
          const sy = oy + carH * 0.72;
          spawnSmoke(sx, sy, raceState.opponentSpeed, intensity);
          raceState.tireMarks.push({
            worldX: raceState.opponentPos + (axle > 0.6 ? 0.4 : -0.4),
            roadY: oy + carH * 0.80,
            width: Math.max(6, raceState.opponentSpeed * 12),
            life: 90,
            maxLife: 90
          });
        }
      }
      ctx.fillStyle = 'rgba(79,195,247,0.6)';
      ctx.font = 'bold 11px sans-serif';
      const labelX = Math.min(Math.max(oppScreenX + 10, 5), W - 100);
      ctx.fillText('ADVERSÁRIO', labelX, oy + 4);
    }
  }

  // Player car (fixed)
  if (getActiveCar()) {
    const car = getActiveCar();
    const owned = getOwnedCar(car.id);
    const modVis = getModVisuals(owned);
    const py = roadTop + roadH * 0.75 - carH / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath(); ctx.ellipse(carScreenX + carW * 0.5, py + carH * 0.80, carW * 0.45, 10, 0, 0, Math.PI * 2); ctx.fill();
    const dt = car.drivetrain || 'RWD';
    const pwBase = raceState.wheelAngle;
    const pwPower = raceState.wheelAnglePowered;
    const pFrontAngle = dt === 'FWD' || dt === 'AWD' ? pwPower : pwBase;
    const pRearAngle = dt === 'RWD' || dt === 'AWD' ? pwPower : pwBase;
    drawDetailedCar(ctx, carScreenX, py, carW, carH, car.color, modVis.rimType, modVis, car.id, pFrontAngle, pRearAngle);
    // White smoke from broken turbo
    if (owned && raceState.turboHealth != null && raceState.turboHealth <= 0) {
      raceState.turboSmokeTimer++;
      if (raceState.turboSmokeTimer % 3 === 0) {
        const speed = raceState.playerSpeed;
        const sx = carScreenX - 10;
        const sy = py + carH * 0.55 + (Math.random() - 0.5) * 10;
        spawnSmoke(sx, sy, speed, 0.8, 'turbo');
      }
    }
    if (raceState.playerWheelspin > 0.02) {
      const wp = getWheelPos(car.id);
      const axles = dt === 'AWD' ? [wp.rx / 100, wp.fx / 100] : dt === 'FWD' ? [wp.fx / 100] : [wp.rx / 100];
      const intensity = Math.min(1, raceState.playerWheelspin);
      for (const axle of axles) {
        const sx = carScreenX + carW * axle;
        const sy = py + carH * 0.72;
        spawnSmoke(sx, sy, raceState.playerSpeed, intensity);
        raceState.tireMarks.push({
          worldX: raceState.playerPos + (axle > 0.6 ? 0.4 : -0.4),
          roadY: py + carH * 0.80,
          width: Math.max(6, raceState.playerSpeed * 12),
          life: 90,
          maxLife: 90
        });
      }
    }
    ctx.fillStyle = 'rgba(255,107,53,0.6)';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('VOCÊ', carScreenX + 10, py + 4);

    // === CONTA-GIROS (Tachometer Circular) ===
    const dp = devSettings.pos;
    const cx = W / 2 + (dp.tachX || 0), cy = H - 80 + (dp.tachY || 0);
    const tachR = 65;
    const startAngle = Math.PI * 0.75;
    const endAngle = Math.PI * 2.25;
    const sweep = endAngle - startAngle;
    const limits = getCarRpmLimits(car);
    const rpmPct = Math.min(1, raceState.playerRPM / limits.displayMax);
    const needleAngle = startAngle + rpmPct * sweep;

    // Tach outer circle
    ctx.beginPath();
    ctx.arc(cx, cy, tachR, 0, Math.PI * 2);
    ctx.fillStyle = '#0a0a14';
    ctx.fill();
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Colored arc: green (idle→redline), yellow (redline→maxRpm), red (maxRpm+)
    const greenEnd = startAngle + (limits.redline / limits.displayMax) * sweep;
    const yellowEnd = startAngle + (limits.maxRpm / limits.displayMax) * sweep;

    ctx.lineWidth = 8;
    ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.arc(cx, cy, tachR - 10, startAngle, greenEnd, false);
    ctx.strokeStyle = '#2e7d32'; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, tachR - 10, greenEnd, yellowEnd, false);
    ctx.strokeStyle = '#f9a825'; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, tachR - 10, yellowEnd, endAngle, false);
    ctx.strokeStyle = '#c62828'; ctx.stroke();

    // Tick marks + RPM labels (×1000)
    const maxTick = Math.floor(limits.displayMax / 1000);
    for (let i = 0; i <= maxTick; i++) {
      const pct = i * 1000 / limits.displayMax;
      const angle = startAngle + pct * sweep;
      const inner = tachR - 18;
      const outer = tachR - 4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
      ctx.lineTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
      ctx.strokeStyle = '#888';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      if (i > 0) {
        const lr = tachR - 25;
        ctx.fillStyle = '#999';
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(i, cx + Math.cos(angle) * lr, cy + Math.sin(angle) * lr);
      }
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    // Needle
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(needleAngle);
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(tachR - 14, 0);
    ctx.lineWidth = 2.5;
    const nColor = rpmPct > 0.80 ? '#ff1744' : rpmPct > 0.68 ? '#f9a825' : '#4caf50';
    ctx.strokeStyle = nColor;
    ctx.stroke();
    ctx.restore();

    // Center cap
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#222';
    ctx.fill();
    ctx.strokeStyle = '#555';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Gear inside center
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${raceState.playerGear + 1}ª`, cx + (dp.gearX || 0), cy + 1 + (dp.gearY || 0));
    if (owned && owned.mods && owned.mods.perifericos_bbg && owned.mods.perifericos_bbg !== 'bbg_stock') {
      ctx.fillStyle = '#ff6b35';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('BBG', cx + (dp.gearX || 0), cy + 22 + (dp.gearY || 0));
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    // RPM digital readout below tach
    ctx.fillStyle = '#666';
    ctx.font = '11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('RPM', cx, cy + tachR + 16);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 16px monospace';
    ctx.fillText(Math.floor(raceState.playerRPM), cx, cy + tachR + 36);
    ctx.textAlign = 'left';

    // === BOOST GAUGE (Circular, estilo competição) ===
    const inductionModId = owned && owned.mods ? owned.mods['perifericos_inducao'] : 'ind_stock';
    const inductionMod = MODS.perifericos_inducao.items.find(m => m.id === inductionModId);
    const hasForcedInduction = car.aspiration === 'Turbo' || (inductionMod && inductionMod.isTurbo);
    if (hasForcedInduction) {
      const rpm = raceState.playerRPM;
      const maxBoostBar = getTurboPressure(owned, car) || (car.aspiration === 'Turbo' ? 0.8 : 0.5);
      let boostBar = maxBoostBar * getTurboSpoolFactor(rpm, owned, car);
      // Drop at very high RPM
      const drop = Math.max(0.75, 1 - Math.max(0, rpm - 6500) / 1500 * 0.25);
      boostBar *= drop;
      // BBG: boost aumenta por marcha (visível no gauge)
      const bbgModId = owned && owned.mods ? owned.mods.perifericos_bbg : null;
      const bbgMod = bbgModId ? MODS.perifericos_bbg.items.find(m => m.id === bbgModId) : null;
      if (bbgMod && bbgMod.bbgMaxBar > 0) {
        const maxGearBBG = (car.gears || GEAR_RATIOS).length - 1;
        const bbgBoostFactor = 0.3 + 0.7 * (raceState.playerGear / Math.max(1, maxGearBBG));
        const maxAllowed = bbgMod.bbgMaxBar * bbgBoostFactor;
        boostBar = Math.min(boostBar, maxAllowed);
      }
      const bCx = cx + tachR + 50 + (dp.boostX || 0);
      const bCy = cy + (dp.boostY || 0);
      const bR = 42;
      const step = 0.5;
      const maxGauge = Math.max(1.0, Math.ceil(maxBoostBar / step) * step + step);
      const bStart = Math.PI * 0.75;
      const bSweep = Math.PI * 1.5;
      const boostPct = Math.min(1, boostBar / maxGauge);
      const needleAngle = bStart + boostPct * bSweep;

      ctx.save();
      ctx.beginPath();
      ctx.arc(bCx, bCy, bR + 3, 0, Math.PI * 2);
      ctx.fillStyle = '#2a2a2a';
      ctx.fill();
      ctx.strokeStyle = '#666';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(bCx, bCy, bR, 0, Math.PI * 2);
      ctx.fillStyle = '#080810';
      ctx.fill();
      ctx.strokeStyle = '#222';
      ctx.lineWidth = 1;
      ctx.stroke();
      const numTicks = Math.floor(maxGauge / step);
      for (let i = 0; i <= numTicks; i++) {
        const val = i * step;
        const pct = val / maxGauge;
        const angle = bStart + pct * bSweep;
        const isMajor = i % 2 === 0;
        const inner = bR - (isMajor ? 14 : 10);
        const outer = bR - 4;
        ctx.beginPath();
        ctx.moveTo(bCx + Math.cos(angle) * outer, bCy + Math.sin(angle) * outer);
        ctx.lineTo(bCx + Math.cos(angle) * inner, bCy + Math.sin(angle) * inner);
        ctx.strokeStyle = isMajor ? '#aaa' : '#555';
        ctx.lineWidth = isMajor ? 1.5 : 1;
        ctx.stroke();
        if (isMajor) {
          ctx.fillStyle = '#888';
          ctx.font = '7px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const lr = bR - 20;
          ctx.fillText(val.toFixed(1), bCx + Math.cos(angle) * lr, bCy + Math.sin(angle) * lr);
        }
      }
      ctx.textBaseline = 'alphabetic';
      const greenEnd = bStart + 0.60 * bSweep;
      const yellowEnd = bStart + 0.85 * bSweep;
      ctx.lineWidth = 5;
      ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.arc(bCx, bCy, bR - 10, bStart, greenEnd, false);
      ctx.strokeStyle = '#2e7d32'; ctx.stroke();
      ctx.beginPath(); ctx.arc(bCx, bCy, bR - 10, greenEnd, yellowEnd, false);
      ctx.strokeStyle = '#f9a825'; ctx.stroke();
      ctx.beginPath(); ctx.arc(bCx, bCy, bR - 10, yellowEnd, bStart + bSweep, false);
      ctx.strokeStyle = '#c62828'; ctx.stroke();
      const nLen = bR - 10;
      ctx.beginPath();
      ctx.moveTo(bCx, bCy);
      ctx.lineTo(bCx + Math.cos(needleAngle) * nLen, bCy + Math.sin(needleAngle) * nLen);
      ctx.strokeStyle = boostPct > 0.85 ? '#ff1744' : '#4fc3f7';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(bCx, bCy, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#4fc3f7';
      ctx.fill();
      ctx.fillStyle = '#4fc3f7';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(boostBar.toFixed(1), bCx + (dp.psiX || 0), bCy - bR + 24 + (dp.psiY || 0));
      ctx.fillStyle = '#888';
      ctx.font = '7px monospace';
      ctx.fillText('BAR', bCx + (dp.psiX || 0), bCy - bR + 36 + (dp.psiY || 0));
    if (owned && owned.mods && owned.mods.perifericos_bbg && owned.mods.perifericos_bbg !== 'bbg_stock') {
        ctx.fillStyle = '#ff6b35';
        ctx.font = 'bold 7px monospace';
        ctx.fillText('BBG ' + (raceState.playerGear + 1) + 'ª', bCx + (dp.psiX || 0), bCy - bR + 50 + (dp.psiY || 0));
      }
      ctx.textAlign = 'left';
      ctx.restore();
    }

    // Speed display (position from dev settings)
    const soX = dp.speedoX || 0, soY = dp.speedoY || 0;
    const speedX = Math.max(10, cx - tachR - 100) + soX;
    const cyOff = cy + soY;
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 28px monospace';
    ctx.fillText(Math.floor(raceState.playerSpeed * 216), speedX + 85, cyOff + 14);
    ctx.fillStyle = '#666';
    ctx.font = '13px sans-serif';
    ctx.fillText('km/h', speedX + 88, cyOff + 40);
    if (raceState.playerWheelspin > 0.05) {
      ctx.fillStyle = '#ff6b35';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'right';
      ctx.fillText('🔥 PATINANDO', speedX + 85, cyOff - 18);
      ctx.textAlign = 'left';
    }

    // Shift light image (between tach and boost gauge)
    const slOn = raceState.playerRPM >= limits.shiftOptimal;
    const slImg = slOn ? SHIFT_LIGHT.on : SHIFT_LIGHT.off;
    if (slImg) {
      const slW = 32, slH = 32;
      ctx.drawImage(slImg, cx + tachR + 12 + (dp.shiftLightX || 0), cy - slH / 2 + (dp.shiftLightY || 0), slW, slH);
    }

    ctx.textAlign = 'left';
  }

  drawChristmasTree(ctx, roadTop, roadH);
  drawSmoke(ctx);
}
