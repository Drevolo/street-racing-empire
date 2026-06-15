// === DADOS DOS CARROS (Brasil) — Fontes: Carros na Web, Ficha Completa, Revistas Auto Esporte, heycar, shopcar ===
const CARS = [
  {
    id: 'chevette_sl', name: 'Chevrolet Chevette SL 1.6', year: 1994, price: 14000,
    hp: 73, torque: 124, weight: 932, engine: '1.6L I4', aspiration: 'NA',
    drivetrain: 'RWD', topSpeed: 151, handling: 45, color: '#ffeb3b',
    gears: [3.89, 2.21, 1.44, 1.00, 0.83], finalDrive: 6.945,
    redline: 5200, maxRpm: 5700,
    tireWidth: 175,
    desc: 'Clássico brasileiro de tração traseira. Barato e divertido.'
  },
  {
    id: 'escort_xr3', name: 'Ford Escort XR3 2.0', year: 1994, price: 20000,
    hp: 120, torque: 174, weight: 1120, engine: '2.0L I4 AP-2000', aspiration: 'NA',
    drivetrain: 'FWD', topSpeed: 187, handling: 58, color: '#e65100',
    gears: [3.45, 1.94, 1.29, 0.97, 0.80], finalDrive: 6.645,
    redline: 6000, maxRpm: 6500,
    tireWidth: 185,
    desc: 'Esportivo dos anos 90. Som inconfundível do AP.'
  },
  {
    id: 'gol_g2', name: 'VW Gol G2 2.0 Mi', year: 1997, price: 23000,
    hp: 109, torque: 167, weight: 1082, engine: '2.0L I4 AP-2000', aspiration: 'NA',
    drivetrain: 'FWD', topSpeed: 189, handling: 55, color: '#1565c0',
    gears: [3.45, 1.94, 1.29, 0.91, 0.73], finalDrive: 6.514,
    redline: 6000, maxRpm: 6500,
    tireWidth: 175,
    desc: 'O popular nacional. Motor AP indestrutível.'
  },
  {
    id: 'parati_g2', name: 'VW Parati GLSi 2.0', year: 1996, price: 24000,
    hp: 109, torque: 167, weight: 1060, engine: '2.0L I4 AP-2000', aspiration: 'NA',
    drivetrain: 'FWD', topSpeed: 189, handling: 50, color: '#6d4c41',
    gears: [3.45, 1.94, 1.29, 0.91, 0.73], finalDrive: 6.596,
    redline: 6000, maxRpm: 6500,
    tireWidth: 185,
    desc: 'Perua braba. Espaçosa e com o eterno AP 2.0.'
  },
  {
    id: 'corsa_gsi', name: 'Chevrolet Corsa GSi 1.6 16V', year: 1996, price: 28000,
    hp: 108, torque: 145, weight: 999, engine: '1.6L I4 16V Ecotec', aspiration: 'NA',
    drivetrain: 'FWD', topSpeed: 192, handling: 65, color: '#1565c0',
    gears: [3.73, 2.14, 1.41, 1.12, 0.89], finalDrive: 6.709,
    redline: 6500, maxRpm: 7000,
    tireWidth: 195,
    desc: 'Pocket rocket nacional. 16V e 108cv de pura diversão.'
  },
  {
    id: 'opala_ss', name: 'Chevrolet Opala SS 4.1', year: 1992, price: 38000,
    hp: 141, torque: 322, weight: 1375, engine: '4.1L I6 250-S', aspiration: 'NA',
    drivetrain: 'RWD', topSpeed: 182, handling: 50, color: '#d32f2f',
    gears: [3.01, 1.92, 1.32, 1.00], finalDrive: 5.864,
    redline: 5200, maxRpm: 5700,
    tireWidth: 185,
    desc: 'Muscle car brasileiro. Seis canetões e torque de sobra.'
  },
  {
    id: 'omega_41', name: 'Chevrolet Omega CD 4.1', year: 1995, price: 38000,
    hp: 168, torque: 285, weight: 1449, engine: '4.1L I6 EFI', aspiration: 'NA',
    drivetrain: 'RWD', topSpeed: 215, handling: 55, color: '#455a64',
    gears: [3.95, 2.19, 1.39, 1.00, 0.83], finalDrive: 5.174,
    redline: 5200, maxRpm: 5700,
    tireWidth: 195,
    desc: 'Sedã de luxo nacional. Potência e conforto sobre rodas.'
  },
  {
    id: 'marea_turbo', name: 'Fiat Marea Turbo 2.0 20V', year: 1999, price: 50000,
    hp: 182, torque: 265, weight: 1310, engine: '2.0L I5 20V Turbo', aspiration: 'Turbo',
    drivetrain: 'FWD', topSpeed: 227, handling: 65, color: '#212121',
    gears: [3.50, 2.24, 1.52, 1.16, 0.87], finalDrive: 5.726,
    redline: 6500, maxRpm: 7000,
    tireWidth: 195,
    desc: 'Lenda turbo nacional. 5 cilindros e 182cv de pura emoção.'
  },
  {
    id: 'bmw_320i', name: 'BMW 320i', year: 2012, price: 76000,
    hp: 184, torque: 270, weight: 1395, engine: '2.0L I4 N20 Turbo', aspiration: 'Turbo',
    drivetrain: 'RWD', topSpeed: 235, handling: 78, color: '#1565c0',
    gears: [4.71, 3.14, 2.11, 1.67, 1.29, 1.00, 0.84, 0.67], finalDrive: 6.374,
    redline: 6500, maxRpm: 7000,
    tireWidth: 225,
    desc: 'A lendária experiência de dirigir um BMW. RWD e turbo.'
  },
  {
    id: 'civic_si', name: 'Honda Civic Si 2.0', year: 2008, price: 83000,
    hp: 192, torque: 188, weight: 1305, engine: '2.0L I4 K20Z3', aspiration: 'NA',
    drivetrain: 'FWD', topSpeed: 215, handling: 75, color: '#e63946',
    gears: [3.27, 2.13, 1.52, 1.15, 0.92, 0.66], finalDrive: 7.635,
    redline: 8000, maxRpm: 8200,
    tireWidth: 215,
    desc: 'VTEC nacional! 192cv aspirados que giram até 8200rpm.'
  },
  {
    id: 'jetta_2014', name: 'VW Jetta Highline 2.0 TSI', year: 2014, price: 87000,
    hp: 211, torque: 281, weight: 1378, engine: '2.0L I4 TSI EA888 Turbo', aspiration: 'Turbo',
    drivetrain: 'FWD', topSpeed: 241, handling: 70, color: '#37474f',
    gears: [4.15, 2.37, 1.56, 1.16, 0.86, 0.69], finalDrive: 7.390,
    redline: 6500, maxRpm: 7000,
    tireWidth: 225,
    desc: 'Sedã turbo importado. 211cv e 28,6kgfm de pura performance.'
  },
  {
    id: 'golf_gti', name: 'VW Golf GTI MK7', year: 2014, price: 90000,
    hp: 220, torque: 350, weight: 1317, engine: '2.0L I4 TSI Turbo', aspiration: 'Turbo',
    drivetrain: 'FWD', topSpeed: 244, handling: 80, color: '#e53935',
    gears: [2.92, 1.79, 1.14, 0.81, 0.78, 0.64], finalDrive: 6.818,
    redline: 6800, maxRpm: 7200,
    tireWidth: 225,
    desc: 'O hatch esportivo de referência. Turbo e kart de rua.'
  }
];

const MODS = {
  engine: {
    label: 'Motor',
    items: [
      { id: 'engine_stock', name: 'Original', cost: 0, hp: 0, handling: 0 },
      { id: 'engine_stg1', name: 'Stage 1 (Remap + Filtro)', cost: 800, hp: 25, handling: 0 },
      { id: 'engine_stg2', name: 'Stage 2 (Cabeçote + Comando)', cost: 2500, hp: 55, handling: 0 },
      { id: 'engine_stg3', name: 'Stage 3 (Pistões + Bielas)', cost: 5000, hp: 90, handling: 0 },
      { id: 'engine_built', name: 'Built Motor (Bloco Total)', cost: 10000, hp: 140, handling: 0 }
    ]
  },
  induction: {
    label: 'Indução Forçada',
    items: [
      { id: 'ind_stock', name: 'Original', cost: 0, hp: 0, handling: 0 },
      { id: 'ind_cold', name: 'Cold Air Intake', cost: 350, hp: 8, handling: 0 },
      { id: 'ind_single_turbo', name: 'Turbo Single (Garrett GT35)', cost: 3500, hp: 80, handling: 0 },
      { id: 'ind_twin_turbo', name: 'Twin-Turbo (Precision 6266)', cost: 6500, hp: 140, handling: -2 },
      { id: 'ind_super', name: 'Supercharger (Vortech V3)', cost: 4800, hp: 100, handling: -1 },
      { id: 'ind_big_turbo', name: 'Big Turbo (Garrett GT42)', cost: 8000, hp: 200, handling: -3 }
    ]
  },
  exhaust: {
    label: 'Escapamento',
    items: [
      { id: 'exh_stock', name: 'Original', cost: 0, hp: 0, handling: 0 },
      { id: 'exh_catback', name: 'Cat-Back (3")', cost: 600, hp: 10, handling: 0 },
      { id: 'exh_turboback', name: 'Turbo-Back (3.5")', cost: 1400, hp: 25, handling: 0 },
      { id: 'exh_headers', name: 'Headers + Full Exhaust', cost: 2500, hp: 40, handling: 0 }
    ]
  },
  ecu: {
    label: 'Central (ECU)',
    items: [
      { id: 'ecu_stock', name: 'Original', cost: 0, hp: 0, handling: 0, rpmBonus: 0 },
      { id: 'ecu_flash', name: 'Flash Tune (ECUtek)', cost: 700, hp: 15, handling: 0, requires: 'engine:engine_stg1', rpmBonus: 500 },
      { id: 'ecu_piggy', name: 'Piggyback (Power FC)', cost: 1800, hp: 35, handling: 0, requires: 'engine:engine_stg1', rpmBonus: 1000 },
      { id: 'ecu_standalone', name: 'Standalone (Fuel Tech)', cost: 4000, hp: 60, handling: 0, requires: 'engine:engine_stg1', rpmBonus: 1500 }
    ]
  },
  suspension: {
    label: 'Suspensão',
    items: [
      { id: 'sus_stock', name: 'Original', cost: 0, hp: 0, handling: 0 },
      { id: 'sus_lowering', name: 'Molas Esportivas', cost: 500, hp: 0, handling: 5 },
      { id: 'sus_coilovers', name: 'Coilovers KW', cost: 2000, hp: 0, handling: 15 },
      { id: 'sus_air', name: 'Suspensão a Ar (AirLift)', cost: 3500, hp: 0, handling: 10 }
    ]
  },
  wheels: {
    label: 'Rodas & Pneus',
    items: [
      { id: 'whl_stock', name: 'Originais', cost: 0, hp: 0, handling: 0 },
      { id: 'whl_alloy', name: 'Ligas Leves + Esportivos', cost: 1200, hp: 0, handling: 5 },
      { id: 'whl_forged', name: 'Forjadas + Performance', cost: 3000, hp: 0, handling: 12 },
      { id: 'whl_slicks', name: 'Slicks Profissionais', cost: 4500, hp: 0, handling: 20 }
    ]
  },
  weight: {
    label: 'Redução de Peso',
    items: [
      { id: 'wgt_stock', name: 'Original', cost: 0, hp: 0, handling: 0, weightReduction: 0 },
      { id: 'wgt_stg1', name: 'Stage 1 (Interior leve)', cost: 600, hp: 0, handling: 2, weightReduction: 100 },
      { id: 'wgt_stg2', name: 'Stage 2 (Painéis carbono)', cost: 2500, hp: 0, handling: 4, weightReduction: 250 },
      { id: 'wgt_stg3', name: 'Stage 3 (Race Spec total)', cost: 6000, hp: 0, handling: 6, weightReduction: 450 }
    ]
  },
  nitrous: {
    label: 'Nitro (NOS)',
    items: [
      { id: 'nitro_none', name: 'Sem Nitro', cost: 0, hp: 0, handling: 0 },
      { id: 'nitro_50', name: 'NOS 50hp (Zex Kit)', cost: 1200, hp: 50, handling: 0 },
      { id: 'nitro_100', name: 'NOS 100hp (NX Kit)', cost: 3000, hp: 100, handling: 0 },
      { id: 'nitro_200', name: 'NOS 200hp (Gestão Digital)', cost: 6000, hp: 200, handling: -2 }
    ]
  },
  trans: {
    label: 'Transmissão',
    items: [
      { id: 'trans_stock', name: 'Original', cost: 0, hp: 0, handling: 0, shiftDelay: 50 },
      { id: 'trans_short', name: 'Short Shifter', cost: 400, hp: 0, handling: 2, shiftDelay: 35 },
      { id: 'trans_clutch', name: 'Flat Shift', cost: 1200, hp: 0, handling: 3, shiftDelay: 22 },
      { id: 'trans_sequential', name: 'Sequencial Hollinger', cost: 7000, hp: 0, handling: 8, gearMult: 0.95, shiftDelay: 12 }
    ]
  },
  brakes: {
    label: 'Freios',
    items: [
      { id: 'brk_stock', name: 'Originais', cost: 0, hp: 0, handling: 0 },
      { id: 'brk_sport', name: 'Pastilhas Esportivas', cost: 400, hp: 0, handling: 3 },
      { id: 'brk_bbk', name: 'Big Brake Kit (6 pistões)', cost: 2500, hp: 0, handling: 10 },
      { id: 'brk_ceramic', name: 'Carbono-Cerâmica (Brembo)', cost: 5500, hp: 0, handling: 18 }
    ]
  },
  tuning: {
    label: 'Tuning',
    items: [
      { id: 'tune_stock', name: 'Original', cost: 0, hp: 0, handling: 0 },
      { id: 'tune_basic', name: 'Basic Tune (Remap + Sonda)', cost: 2500, hp: 10, handling: 10, requires: 'ecu:ecu_standalone' },
      { id: 'tune_advanced', name: 'Advanced Tune (Injeção Direta)', cost: 5000, hp: 20, handling: 25, requires: 'ecu:ecu_standalone' },
      { id: 'tune_bbg', name: 'Boost by Gear (Mapa por Marcha)', cost: 9000, hp: 35, handling: 50, requires: 'ecu:ecu_standalone' }
    ]
  }
};

const RACES = [
  { id: 'facil', name: 'Fácil (1/8 de milha)', entry: 300, prize: 600, distance: 201, diff: 0.1 },
  { id: 'media', name: 'Média (1/4 de milha)', entry: 1000, prize: 2000, distance: 402, diff: 0.3 },
  { id: 'dificil', name: 'Difícil (1/2 milha)', entry: 3000, prize: 6000, distance: 805, diff: 0.5 },
  { id: 'expert', name: 'Expert (1 milha)', entry: 9000, prize: 18000, distance: 1609, diff: 0.7 }
];

// === GEARBOX / RPM CONSTANTS ===
const GEAR_RATIOS = [3.8, 2.5, 1.7, 1.25, 0.95, 0.75];
const FINAL_DRIVE = 3.2;
const MAX_RPM = 8000;
const DISPLAY_MAX_RPM = 10000;
const IDLE_RPM = 900;
const REDLINE = 6800;
const SHIFT_OPTIMAL = 6400;

// === PHYSICS CONSTANTS ===
const WHEEL_RADIUS = 0.3;
const DRIVETRAIN_EFF = 0.85;
const ACCEL_SCALE = 0.37;
const SPEED_TO_KMH = 216; // must match HUD multiplier in race.js

function getTorqueAtRPM(rpm, torque, car) {
  const limits = getCarRpmLimits(car);
  const mr = limits.maxRpm;
  const isTurbo = car && car.aspiration === 'Turbo';
  const idle = limits.idleRpm;

  if (rpm < idle) return torque * 0.40;

  const norm = Math.min(1, Math.max(0, (rpm - idle) / (mr - idle)));
  let torqueFactor;

  if (isTurbo) {
    if (norm < 0.12) torqueFactor = 0.45 + (norm / 0.12) * 0.35;
    else if (norm < 0.25) torqueFactor = 0.80 + ((norm - 0.12) / 0.13) * 0.15;
    else if (norm < 0.55) torqueFactor = 0.95;
    else if (norm < 0.75) torqueFactor = 0.95 - ((norm - 0.55) / 0.20) * 0.10;
    else if (norm < 0.90) torqueFactor = 0.85 - ((norm - 0.75) / 0.15) * 0.15;
    else torqueFactor = 0.70 - ((norm - 0.90) / 0.10) * 0.20;
  } else {
    if (norm < 0.15) torqueFactor = 0.40 + (norm / 0.15) * 0.35;
    else if (norm < 0.30) torqueFactor = 0.75 + ((norm - 0.15) / 0.15) * 0.20;
    else if (norm < 0.45) torqueFactor = 0.95;
    else if (norm < 0.60) torqueFactor = 1.00;
    else if (norm < 0.80) torqueFactor = 0.95 - ((norm - 0.60) / 0.20) * 0.10;
    else if (norm < 0.90) torqueFactor = 0.85 - ((norm - 0.80) / 0.10) * 0.15;
    else torqueFactor = 0.70 - ((norm - 0.90) / 0.10) * 0.20;
  }

  return torque * Math.max(0.05, torqueFactor);
}

function getCarRpmLimits(car) {
  if (!car) return { redline: REDLINE, maxRpm: MAX_RPM, displayMax: DISPLAY_MAX_RPM, shiftOptimal: SHIFT_OPTIMAL, idleRpm: IDLE_RPM };
  const owned = getOwnedCar(car.id);
  let rpmBonus = 0;
  if (owned && owned.mods && owned.mods.ecu) {
    const ecuMod = MODS.ecu.items.find(m => m.id === owned.mods.ecu);
    if (ecuMod) rpmBonus = ecuMod.rpmBonus || 0;
  }
  const redline = (car.redline || REDLINE) + rpmBonus;
  const maxRpm = (car.maxRpm || MAX_RPM) + rpmBonus;
  const shiftOptimal = Math.round(redline * 0.94);
  const displayMax = Math.max(maxRpm + 2000, Math.round(maxRpm * 1.25));
  return { redline, maxRpm, displayMax, shiftOptimal, idleRpm: IDLE_RPM };
}

function getGearData(car) {
  if (car && car.gears && car.finalDrive != null) {
    let ratios = car.gears;
    let fd = car.finalDrive;
    if (car.mods && car.mods.trans) {
      const transMod = MODS.trans.items.find(m => m.id === car.mods.trans);
      if (transMod && transMod.gearMult) {
        ratios = ratios.map(r => +(r * transMod.gearMult).toFixed(4));
      }
    }
    return { ratios, finalDrive: fd };
  }
  return { ratios: GEAR_RATIOS, finalDrive: FINAL_DRIVE };
}

function calcRPM(speed, gear, car) {
  const gd = getGearData(car);
  if (gear < 0 || gear >= gd.ratios.length) return IDLE_RPM;
  const rpm = speed * gd.ratios[gear] * gd.finalDrive * 1200;
  const limits = getCarRpmLimits(car);
  return Math.min(Math.max(IDLE_RPM, rpm), limits.maxRpm);
}

function calcAccel(rpm, gear, torque, weight, car, gripCoeff) {
  if (rpm < 500 || !car) return { accel: 0, wheelspin: 0 };
  const gd = getGearData(car);
  if (gear < 0 || gear >= gd.ratios.length) return { accel: 0, wheelspin: 0 };
  const totalRatio = gd.ratios[gear] * gd.finalDrive;
  const engineTorque = getTorqueAtRPM(rpm, torque, car);
  const wheelForce = engineTorque * totalRatio / WHEEL_RADIUS;

  const maxGear = gd.ratios.length - 1;
  const gearFactor = 0.78 + 0.22 * (gear / Math.max(1, maxGear));
  const dtFactor = car.drivetrain === 'FWD' ? 0.88 : car.drivetrain === 'AWD' ? 1.10 : 1.00;
  const effectiveGrip = (gripCoeff != null ? gripCoeff : 0.85) * gearFactor * dtFactor;
  const maxTractiveForce = weight * 9.81 * effectiveGrip;

  const effectiveForce = Math.min(wheelForce, maxTractiveForce);
  const accel_ms2 = effectiveForce / weight;
  const accel_game = accel_ms2 / 3600 * ACCEL_SCALE * DRIVETRAIN_EFF;
  const wheelspin = wheelForce > maxTractiveForce ? (wheelForce - maxTractiveForce) / wheelForce : 0;
  return { accel: Math.max(0, accel_game), wheelspin };
}

function getTraction(car, owned) {
  const tireWidth = car.tireWidth || 195;
  const tireFactor = 0.7 + 0.3 * (tireWidth / 195);
  const base = (0.6 + (car.handling || 50) / 150) * tireFactor;
  if (!owned || !owned.mods) return Math.min(1.20, Math.max(0.5, base));
  const wheelMod = MODS.wheels.items.find(m => m.id === owned.mods.wheels);
  const susMod = MODS.suspension.items.find(m => m.id === owned.mods.suspension);
  const wheelGrip = (wheelMod && wheelMod.handling) || 0;
  const susGrip = (susMod && susMod.handling) || 0;
  return Math.min(1.35, Math.max(0.5, base + wheelGrip / 100 + susGrip / 100));
}

function calcMaxSpeed(hp, ecuUnlocked) {
  if (ecuUnlocked) return Math.min(2.50, 0.80 + hp * 0.0035);
  return Math.min(1.50, 0.60 + hp * 0.0030);
}

function getShiftDelay(car) {
  if (!car || !car.mods || !car.mods.trans) return 30;
  const mod = MODS.trans.items.find(m => m.id === car.mods.trans);
  return (mod && mod.shiftDelay) || 30;
}

function meetsRequirement(owned, req) {
  if (!req) return true;
  const [cat, minId] = req.split(':');
  if (!owned.mods[cat]) return false;
  const items = MODS[cat].items;
  const currentIdx = items.findIndex(m => m.id === owned.mods[cat]);
  const minIdx = items.findIndex(m => m.id === minId);
  return currentIdx >= minIdx;
}

// === GAME STATE ===
let game = {
  money: 15000,
  ownedCars: [],
  activeCarId: null,
  wins: 0,
  losses: 0,
  reputation: 0,
  currentTab: 'garage',
  modsSubTab: 'mods'
};

let raceState = {
  active: false,
  started: false,
  finished: false,
  playerPos: 0,
  opponentPos: 0,
  playerSpeed: 0,
  opponentSpeed: 0,
  playerMaxSpeed: 0,
  opponentMaxSpeed: 0,
  distance: 0,
  countdown: 0,
  frameId: null,
  currentRace: null,
  opponentCar: null,
  reactionHit: false,
  reactBonus: 1.0,
  result: null,
  playerGear: 0,
  playerRPM: IDLE_RPM,
  opponentGear: 0,
  opponentRPM: IDLE_RPM,
  oppShiftTimer: 0,
  oppGearStartRPM: IDLE_RPM,
  oppGearTargetRPM: IDLE_RPM,
  shiftCooldown: 0,
  missedShift: false,
  wheelAngle: 0,
  wheelAnglePowered: 0,
  playerFinishSpeed: 0,
  opponentFinishSpeed: 0,
  oppWheelAngle: 0,
  oppWheelAnglePowered: 0,
  finishTimer: null,
  raceStartTime: 0,
  playerTime: null,
  opponentTime: null,
  engineHealth: 100,
  playerWheelspin: 0,
  oppWheelspin: 0,
  smokeParticles: [],
  tireMarks: []
};

// === HELPERS ===
function fmt(n) { return n.toLocaleString('pt-BR') }

function rand(min, max) { return Math.random() * (max - min) + min }

function randInt(min, max) { return Math.floor(rand(min, max + 1)) }

function getCarById(id) { return CARS.find(c => c.id === id) }

function getOwnedCar(id) { return game.ownedCars.find(c => c.id === id) }

function calcSellPrice(car, owned) {
  let price = Math.round(car.price * 0.6);
  for (const cat of Object.keys(MODS)) {
    const modId = owned.mods[cat];
    if (!modId) continue;
    const modGroup = MODS[cat];
    const mod = modGroup.items.find(m => m.id === modId);
    if (mod && mod.cost > 0) {
      price += Math.round(mod.cost * 0.5);
    }
  }
  const races = owned.raceCount || 0;
  price += races * Math.round(car.price * 0.01);
  return price;
}

function getActiveCar() {
  if (!game.activeCarId) return null;
  const owned = getOwnedCar(game.activeCarId);
  if (!owned) return null;
  const base = getCarById(game.activeCarId);
  return { ...base, ...owned };
}

function carPower(carData) {
  let hp = carData.hp;
  let handling = carData.handling;
  let weight = carData.weight;
  const owned = getOwnedCar(carData.id);
  if (!owned) return { hp, handling, weight, torque: carData.torque };
  for (const cat of Object.keys(MODS)) {
    const mid = owned.mods[cat];
    const mod = MODS[cat].items.find(m => m.id === mid);
    if (mod) {
      hp += mod.hp || 0;
      handling += mod.handling || 0;
      weight -= mod.weightReduction || 0;
    }
  }
  const torque = Math.round(carData.torque * (hp / carData.hp));
  return { hp, handling, weight, torque };
}

function opponentForRace(race, playerHP) {
  const cars = CARS.filter(c => c.price <= 200000);
  const idx = Math.floor(Math.random() * cars.length);
  const base = cars[idx];
  const diffFactor = 0.5 + race.diff + Math.random() * 0.3;
  const mult = Math.max(0.4, Math.min(4, (playerHP || 100) / base.hp * diffFactor));
  return {
    id: base.id,
    name: base.name,
    color: base.color,
    hp: Math.round(base.hp * mult),
    torque: Math.round(base.torque * mult),
    weight: Math.round(base.weight * (1 + (Math.random() - 0.5) * 0.1)),
    handling: Math.round(base.handling * mult),
    aspiration: base.aspiration,
    gears: base.gears,
    finalDrive: base.finalDrive,
    redline: base.redline,
    maxRpm: base.maxRpm,
    tireWidth: base.tireWidth,
    drivetrain: base.drivetrain
  };
}

// === DEV SETTINGS ===
const DEV_KEY = 'sre_dev';

function defaultWheelPositions() {
  const wp = {};
  for (const c of CARS) {
    wp[c.id] = { fx: 78, fy: 70, rx: 32, ry: 70, size: 18 };
  }
  return wp;
}

let devSettings = {
  pos: {
    tachX: 0, tachY: 0,
    speedoX: 0, speedoY: 0,
    shiftLightX: 0, shiftLightY: 0,
    boostX: 0, boostY: 0,
    gearX: 0, gearY: 0,
    psiX: 0, psiY: 0
  },
  wheels: defaultWheelPositions()
};

function loadDevSettings() {
  try {
    const data = localStorage.getItem(DEV_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      devSettings = { ...devSettings, ...parsed };
      if (!devSettings.wheels) devSettings.wheels = defaultWheelPositions();
    }
  } catch(e) {}
}

function saveDevSettings() {
  try { localStorage.setItem(DEV_KEY, JSON.stringify(devSettings)); } catch(e) {}
}

function getWheelPos(carId) {
  const def = { fx: 78, fy: 70, rx: 32, ry: 70, size: 18 };
  return devSettings.wheels && devSettings.wheels[carId]
    ? { ...def, ...devSettings.wheels[carId] }
    : def;
}

loadDevSettings();

// === VISUAL CAR DATA ===
const CAR_BODY = {
  chevette_sl:'sedan',gol_g2:'hatch',parati_g2:'wagon',
  escort_xr3:'hatch',corsa_gsi:'hatch',opala_ss:'sedan',
  omega_41:'sedan',marea_turbo:'sedan',jetta_2014:'sedan',
  civic_si:'sedan',golf_gti:'hatch',bmw_320i:'sedan'
};

function getModVisuals(owned) {
  if (!owned) return {};
  return {
    rimType: 'stock',
    hasSpoiler: owned.mods.suspension === 'sus_lowering' || owned.mods.suspension === 'sus_coilovers',
    hasExhaust: owned.mods.exhaust !== 'exh_stock',
    lowered: owned.mods.suspension === 'sus_coilovers' || owned.mods.suspension === 'sus_air',
    bodyKit: owned.mods.suspension === 'sus_coilovers' || owned.mods.suspension === 'sus_lowering',
    hasNOS: owned.mods.nitrous !== 'nitro_none'
  };
}
