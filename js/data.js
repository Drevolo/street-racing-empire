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

const MODS_ORDER = [
  'motor_cabecote_dutos','motor_cabecote_comando',
  'motor_cilindro_pistao','motor_cilindro_biela','motor_cilindro_stroker','motor_cilindro_encamisamento','motor_cilindro_bloco',
  'motor_carter_bomba','motor_carter_vira',
  'perifericos_inducao','perifericos_intercooler','perifericos_velas','perifericos_bicos','perifericos_escapamento',
  'perifericos_bbg','perifericos_ecu','perifericos_tuning',
  'perifericos_transmissao','perifericos_suspensao','perifericos_pneus','perifericos_reducao','perifericos_freios'
];

const MODS_GROUPS = {
  motor: { label: 'Motor', subs: ['cabecote','cilindro','carter'] },
  perifericos: { label: 'Periféricos', subs: ['inducao','intercooler','velas','bicos','escapamento','bbg','ecu','tuning','transmissao','suspensao','pneus','reducao','freios'] }
};

const MODS = {
  motor_cabecote_dutos: {
    label: 'Cabeçote > Retrabalho de Dutos', group: 'Motor > Cabeçote',
    items: [
      { id: 'retrabalho_stock', name: 'Original', cost: 0, hp: 0, handling: 0, rpmBonus: 0, resistance: 0 },
      { id: 'duto_polido', name: 'Duto Polido', cost: 2000, hp: 30, handling: 0, rpmBonus: 0, resistance: 0, torqueFactor: 0.85 },
      { id: 'duto_refeito', name: 'Duto Refeito', cost: 5000, hp: 100, handling: 0, rpmBonus: 0, resistance: 0, torqueFactor: 0.85 },
      { id: 'lump_port', name: 'Lump Port', cost: 10000, hp: 150, handling: 0, rpmBonus: 500, resistance: 0, torqueFactor: 0.85 }
    ]
  },
  motor_cabecote_comando: {
    label: 'Cabeçote > Comandos', group: 'Motor > Cabeçote',
    items: [
      { id: 'comando_stock', name: 'Original', cost: 0, hp: 0, handling: 0, rpmBonus: 0, resistance: 0 },
      { id: 'comando_rua', name: 'Comando de Rua', cost: 2500, hp: 25, handling: 0, rpmBonus: 1000, resistance: 0, torqueFactor: 0.65 },
      { id: 'comando_esportivo', name: 'Comando Esportivo', cost: 5000, hp: 50, handling: 0, rpmBonus: 1500, resistance: 0, torqueFactor: 0.65 },
      { id: 'comando_corrida', name: 'Comando de Corrida', cost: 12000, hp: 150, handling: 0, rpmBonus: 2000, resistance: 0, torqueFactor: 0.65 }
    ]
  },
  motor_cilindro_pistao: {
    label: 'Cilindros > Pistões', group: 'Motor > Cilindros',
    items: [
      { id: 'pistao_stock', name: 'Original', cost: 0, hp: 0, handling: 0, resistance: 0, aspirationBonus: null },
      { id: 'pistao_forjado', name: 'Pistão Forjado', cost: 4000, hp: 20, handling: 0, resistance: 15, aspirationBonus: null },
      { id: 'pistao_dome', name: 'Pistão com Dome (Aspirado)', cost: 6000, hp: 0, handling: 0, resistance: 0, aspirationBonus: { NA: 50, Turbo: -20 } },
      { id: 'pistao_distaxado', name: 'Pistão Distaxado (Turbo)', cost: 6000, hp: 0, handling: 0, resistance: 0, aspirationBonus: { Turbo: 50, NA: -20 } }
    ]
  },
  motor_cilindro_biela: {
    label: 'Cilindros > Bielas', group: 'Motor > Cilindros',
    items: [
      { id: 'biela_stock', name: 'Original', cost: 0, hp: 0, handling: 0, resistance: 0 },
      { id: 'biela_forjada', name: 'Biela Forjada', cost: 3500, hp: 10, handling: 0, resistance: 20 },
      { id: 'biela_leve', name: 'Biela Leve', cost: 5000, hp: 30, handling: 0, resistance: 5 },
      { id: 'biela_titanio', name: 'Biela de Titânio', cost: 10000, hp: 50, handling: 0, resistance: 40 }
    ]
  },
  motor_cilindro_stroker: {
    label: 'Cilindros > Stroker', group: 'Motor > Cilindros',
    items: [
      { id: 'stroker_stock', name: 'Original', cost: 0, hp: 0, handling: 0, rpmBonus: 0, resistance: 0 },
      { id: 'under_stroke', name: 'Under Stroke', cost: 6000, hp: 30, handling: 0, rpmBonus: 1500, resistance: 0, torqueFactor: 1.4 },
      { id: 'over_stroke', name: 'Over Stroke', cost: 8000, hp: 100, handling: 0, rpmBonus: -1000, resistance: 0, torqueFactor: 1.4 }
    ]
  },
  motor_cilindro_encamisamento: {
    label: 'Cilindros > Emcamisamento', group: 'Motor > Cilindros',
    items: [
      { id: 'camisa_stock', name: 'Original', cost: 0, hp: 0, handling: 0, resistance: 0 },
      { id: 'camisa_rua', name: 'Camisa de Rua', cost: 3000, hp: 0, handling: 0, resistance: 15, requires: 'motor_cilindro_stroker:under_stroke' },
      { id: 'camisa_esportiva', name: 'Camisa Esportiva', cost: 6000, hp: 0, handling: 0, resistance: 30, requires: 'motor_cilindro_stroker:under_stroke' },
      { id: 'camisa_corrida', name: 'Camisa de Corrida', cost: 12000, hp: 0, handling: 0, resistance: 50, requires: 'motor_cilindro_stroker:under_stroke' }
    ]
  },
  motor_cilindro_bloco: {
    label: 'Cilindros > Bloco', group: 'Motor > Cilindros',
    items: [
      { id: 'bloco_stock', name: 'Original', cost: 0, hp: 0, handling: 0, resistance: 0 },
      { id: 'bloco_forjado', name: 'Bloco Forjado', cost: 5000, hp: 0, handling: 0, resistance: 5 },
      { id: 'bloco_billet', name: 'Bloco Billet', cost: 15000, hp: 0, handling: 0, resistance: 35 },
      { id: 'bloco_cimentado', name: 'Bloco Cimentado', cost: 25000, hp: 0, handling: 0, resistance: 50 }
    ]
  },
  motor_carter_bomba: {
    label: 'Carter > Bomba de Óleo', group: 'Motor > Carter',
    items: [
      { id: 'bomba_stock', name: 'Original', cost: 0, hp: 0, handling: 0, rpmBonus: 0, resistance: 0 },
      { id: 'bomba_retrabalhada', name: 'Bomba Retrabalhada', cost: 2000, hp: 0, handling: 0, rpmBonus: 500, resistance: 2 },
      { id: 'bomba_high_volume', name: 'Bomba High Volume', cost: 4000, hp: 0, handling: 0, rpmBonus: 1000, resistance: 5 }
    ]
  },
  motor_carter_vira: {
    label: 'Carter > Virabrequim', group: 'Motor > Carter',
    items: [
      { id: 'vira_stock', name: 'Original', cost: 0, hp: 0, handling: 0, resistance: 0 },
      { id: 'vira_balanceado', name: 'Balanceamento', cost: 3000, hp: 10, handling: 0, resistance: 0, torqueFactor: 1.3 },
      { id: 'vira_forjado', name: 'Vira Forjado', cost: 8000, hp: 20, handling: 0, resistance: 15, torqueFactor: 1.3 },
      { id: 'vira_billet', name: 'Vira Billet', cost: 18000, hp: 40, handling: 0, resistance: 40, torqueFactor: 1.3 }
    ]
  },
  perifericos_inducao: {
    label: 'Indução', group: 'Periféricos > Indução',
    items: [
      { id: 'ind_stock', name: 'Original', cost: 0, hp: 0, handling: 0, turboBar: 0, turboStartRPM: 0, isTurbo: false, isIntercooler: false },
      { id: 'cold_air', name: 'Cold Air Intake', cost: 500, hp: 10, handling: 0, turboBar: 0, turboStartRPM: 0, isTurbo: false, isIntercooler: false, torqueFactor: 0.9 },
      { id: 'itb', name: 'ITB (Aspirado)', cost: 4000, hp: 40, handling: 0, turboBar: 0, turboStartRPM: 0, isTurbo: false, isIntercooler: false, requiresAspiration: 'NA', torqueFactor: 1.1 },
      { id: 'turbina_40', name: 'Turbina .40', cost: 5000, hp: 0, handling: -2, turboBar: 1.0, turboStartRPM: 2000, isTurbo: true, isIntercooler: false },
      { id: 'vortech', name: 'Supercharger Vortek', cost: 7500, hp: 0, handling: -3, turboBar: 1.4, turboStartRPM: 500, isTurbo: true, isIntercooler: false, isLinear: true },
      { id: 'turbina_50', name: 'Turbina .50', cost: 10000, hp: 0, handling: -5, turboBar: 2.0, turboStartRPM: 4500, isTurbo: true, isIntercooler: false },
    ]
  },
  perifericos_intercooler: {
    label: 'Intercooler', group: 'Periféricos > Intercooler',
    items: [
      { id: 'intercooler_stock', name: 'Original', cost: 0, hp: 0, handling: 0, resistance: 0 },
      { id: 'intercooler', name: 'Intercooler', cost: 3000, hp: 0, handling: 0, resistance: 5, isIntercooler: true }
    ]
  },
  perifericos_bbg: {
    label: 'Boost by Gear', group: 'Periféricos > BBG',
    items: [
      { id: 'bbg_stock', name: 'Original', cost: 0, hp: 0, handling: 0, bbg: false, bbgMaxBar: 0 },
      { id: 'bbg_1bar', name: 'BBG 1 BAR', cost: 2000, hp: 0, handling: 0, bbg: true, bbgMaxBar: 1.0 },
      { id: 'bbg_2bar', name: 'BBG 2 BAR', cost: 5000, hp: 0, handling: 0, bbg: true, bbgMaxBar: 2.0 }
    ]
  },
  perifericos_velas: {
    label: 'Velas', group: 'Periféricos > Velas',
    items: [
      { id: 'vela_stock', name: 'Original', cost: 0, hp: 0, handling: 0 },
      { id: 'vela_gap', name: 'Gap de Vela', cost: 300, hp: 5, handling: 0, torqueFactor: 0.8 },
      { id: 'vela_esportiva', name: 'Vela Esportiva', cost: 800, hp: 10, handling: 0, torqueFactor: 0.8 },
      { id: 'vela_iridium', name: 'Vela de Iridium', cost: 1500, hp: 15, handling: 0, torqueFactor: 0.8 }
    ]
  },
  perifericos_bicos: {
    label: 'Bicos', group: 'Periféricos > Bicos',
    items: [
      { id: 'bico_stock', name: 'Original', cost: 0, hp: 0, handling: 0, maxBar: 0 },
      { id: 'bico_50lb', name: 'Bico 50LB/HR', cost: 1000, hp: 0, handling: 0, maxBar: 0.5 },
      { id: 'bico_80lb', name: 'Bico 80LB/HR', cost: 2500, hp: 0, handling: 0, maxBar: 1.0 },
      { id: 'bico_120lb', name: 'Bico 120LB/HR', cost: 5000, hp: 0, handling: 0, maxBar: 2.0 }
    ]
  },
  perifericos_escapamento: {
    label: 'Escapamento', group: 'Periféricos > Escapamento',
    items: [
      { id: 'exh_stock', name: 'Original', cost: 0, hp: 0, handling: 0 },
      { id: 'exh_catback', name: 'Cat-Back (3")', cost: 600, hp: 10, handling: 0, torqueFactor: 0.9 },
      { id: 'exh_downpipe', name: 'Down-Pipe (3,5")', cost: 1500, hp: 25, handling: 0, torqueFactor: 0.9 },
      { id: 'exh_full', name: 'Escape Full (4")', cost: 3000, hp: 50, handling: 0, torqueFactor: 0.9 }
    ]
  },
  perifericos_ecu: {
    label: 'Central (ECU)', group: 'Periféricos > ECU',
    items: [
      { id: 'ecu_stock', name: 'Original', cost: 0, hp: 0, handling: 0, unlocksSpeed: false, turboBoostBonus: 0, unlocksTuning: false },
      { id: 'ecu_flash', name: 'Flash Tune (ECUtek)', cost: 1500, hp: 0, handling: 0, unlocksSpeed: true, turboBoostBonus: 0, unlocksTuning: false },
      { id: 'ecu_piggy', name: 'PiggyBack (Power FT)', cost: 4000, hp: 0, handling: 0, unlocksSpeed: false, turboBoostBonus: 0.5, unlocksTuning: false },
      { id: 'ecu_standalone', name: 'Standalone (FT 600)', cost: 8000, hp: 0, handling: 0, unlocksSpeed: false, turboBoostBonus: 0, unlocksTuning: true }
    ]
  },
  perifericos_tuning: {
    label: 'Tuning', group: 'Periféricos > Tuning',
    items: [
      { id: 'tune_stock', name: 'Original', cost: 0, hp: 0, handling: 0, resistance: 0, tuneBar: 0, bbg: false, requires: 'perifericos_ecu:ecu_standalone' },
      { id: 'tune_conservador', name: 'Mapa Conservador', cost: 5000, hp: 0, handling: 10, resistance: 2, tuneBarNA: 0, tuneBarTurbo: 0.5, bbg: false, requires: 'perifericos_ecu:ecu_standalone', aspirationHp: { NA: 20, Turbo: 0 }, torqueFactor: 0.85 },
      { id: 'tune_pista', name: 'Mapa Pista', cost: 10000, hp: 0, handling: 20, resistance: -3, tuneBarNA: 0, tuneBarTurbo: 1.0, bbg: false, requires: 'perifericos_ecu:ecu_standalone', aspirationHp: { NA: 35, Turbo: 0 }, torqueFactor: 0.85 },
      { id: 'tune_kamikase', name: 'Mapa Kamikase', cost: 20000, hp: 0, handling: 50, resistance: -10, tuneBarNA: 0, tuneBarTurbo: 2.0, bbg: false, requires: 'perifericos_ecu:ecu_standalone', aspirationHp: { NA: 70, Turbo: 0 }, torqueFactor: 0.85 }
    ]
  },
  perifericos_transmissao: {
    label: 'Transmissão', group: 'Periféricos > Transmissão',
    items: [
      { id: 'trans_stock', name: 'Original', cost: 0, handling: 0, shiftDelay: 0.5, gearMult: 1.0, requiresECU: false },
      { id: 'trans_short', name: 'Short Shifter', cost: 2000, handling: 2, shiftDelay: 0.25, gearMult: 1.0, requiresECU: false },
      { id: 'trans_flat', name: 'Flat Shift', cost: 5000, handling: 3, shiftDelay: 0.15, gearMult: 1.0, requiresECU: true },
      { id: 'trans_sequencial', name: 'Sequencial Hollinger', cost: 12000, handling: 10, shiftDelay: 0.0, gearMult: 0.85, requiresECU: true, shiftSaving: 0.7 }
    ]
  },
  perifericos_suspensao: {
    label: 'Suspensão', group: 'Periféricos > Suspensão',
    items: [
      { id: 'sus_stock', name: 'Original', cost: 0, handling: 0 },
      { id: 'sus_cortada', name: 'Mola Cortada', cost: 500, handling: 5 },
      { id: 'sus_esportiva', name: 'Mola Esportiva', cost: 1500, handling: 10 },
      { id: 'sus_coilovers', name: 'Coilovers KW', cost: 4000, handling: 20 }
    ]
  },
  perifericos_pneus: {
    label: 'Pneus', group: 'Periféricos > Pneus',
    items: [
      { id: 'pneu_stock', name: 'Original', cost: 0, handling: 0 },
      { id: 'pneu_esportivo', name: 'Pneu Esportivo', cost: 1500, handling: 15 },
      { id: 'pneu_r888', name: 'Pneu R888', cost: 4000, handling: 30 },
      { id: 'pneu_hoosier', name: 'Hoosier Slick', cost: 8000, handling: 50 }
    ]
  },
  perifericos_reducao: {
    label: 'Redução de Peso', group: 'Periféricos > Redução de Peso',
    items: [
      { id: 'peso_stock', name: 'Original', cost: 0, handling: 0, weightReduction: 0 },
      { id: 'peso_interior', name: 'Interior Leve', cost: 2000, handling: 5, weightReduction: 100 },
      { id: 'peso_carbono', name: 'Painel de Carbono', cost: 5000, handling: 10, weightReduction: 250 },
      { id: 'peso_fibra', name: 'Peças de Fibra', cost: 10000, handling: 15, weightReduction: 450 }
    ]
  },
  perifericos_freios: {
    label: 'Freios', group: 'Periféricos > Freios',
    items: [
      { id: 'freio_stock', name: 'Original', cost: 0, handling: 0 },
      { id: 'freio_pastilha', name: 'Pastilhas Esportivas', cost: 1000, handling: 5 },
      { id: 'freio_bbk', name: 'Big Brake Kit (6 Pistões)', cost: 4000, handling: 10 },
      { id: 'freio_ceramica', name: 'Carbo-Cerâmica', cost: 10000, handling: 20 }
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

function getRpmBonus(owned) {
  let bonus = 0;
  if (!owned || !owned.mods) return bonus;
  const rpmCats = ['motor_cabecote_dutos','motor_cabecote_comando','motor_cilindro_stroker','motor_carter_bomba'];
  for (const cat of rpmCats) {
    const modId = owned.mods[cat];
    const group = MODS[cat];
    if (group) {
      const mod = group.items.find(m => m.id === modId);
      if (mod) bonus += mod.rpmBonus || 0;
    }
  }
  return bonus;
}

function getCarRpmLimits(car) {
  if (!car) return { redline: REDLINE, maxRpm: MAX_RPM, displayMax: DISPLAY_MAX_RPM, shiftOptimal: SHIFT_OPTIMAL, idleRpm: IDLE_RPM };
  const owned = getOwnedCar(car.id);
  const rpmBonus = getRpmBonus(owned);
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
    if (car.mods && car.mods.perifericos_transmissao) {
      const transMod = MODS.perifericos_transmissao.items.find(m => m.id === car.mods.perifericos_transmissao);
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

function calcAccel(rpm, gear, torque, weight, car, gripCoeff, owned) {
  if (rpm < 500 || !car) return { accel: 0, wheelspin: 0 };
  const gd = getGearData(car);
  if (gear < 0 || gear >= gd.ratios.length) return { accel: 0, wheelspin: 0 };
  const totalRatio = gd.ratios[gear] * gd.finalDrive;
  let engineTorque = getTorqueAtRPM(rpm, torque, car);
  const spoolFactor = getTurboSpoolFactor(rpm, owned, car);
  engineTorque *= spoolFactor;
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
  const pneuMod = MODS.perifericos_pneus.items.find(m => m.id === owned.mods.perifericos_pneus);
  const susMod = MODS.perifericos_suspensao.items.find(m => m.id === owned.mods.perifericos_suspensao);
  const pneuGrip = (pneuMod && pneuMod.handling) || 0;
  const susGrip = (susMod && susMod.handling) || 0;
  return Math.min(1.35, Math.max(0.5, base + pneuGrip / 100 + susGrip / 100));
}

function calcMaxSpeed(hp, ecuUnlocked) {
  if (ecuUnlocked) return Math.min(2.80, 0.80 + hp * 0.0038);
  return Math.min(1.50, 0.60 + hp * 0.0030);
}

function getShiftDelay(car) {
  if (!car || !car.mods || !car.mods.perifericos_transmissao) return 0.5;
  const mod = MODS.perifericos_transmissao.items.find(m => m.id === car.mods.perifericos_transmissao);
  return (mod && mod.shiftDelay != null) ? mod.shiftDelay : 0.5;
}

function meetsRequirement(owned, req) {
  if (!req) return true;
  const parts = req.split(':');
  if (parts.length === 2) {
    const [cat, minId] = parts;
    if (!owned.mods[cat]) return false;
    const items = MODS[cat].items;
    const currentIdx = items.findIndex(m => m.id === owned.mods[cat]);
    const minIdx = items.findIndex(m => m.id === minId);
    return currentIdx >= minIdx;
  }
  return true;
}

function checkAspirationRequirement(car, reqAsp) {
  if (!reqAsp) return true;
  return car.aspiration === reqAsp;
}

function hasECUType(owned, ecuType) {
  if (!owned || !owned.mods || !owned.mods.perifericos_ecu) return false;
  return owned.mods.perifericos_ecu === ecuType;
}

function hasPiggyback(owned) {
  return hasECUType(owned, 'ecu_piggy') || hasECUType(owned, 'ecu_standalone');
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

function getTurboMod(owned) {
  if (!owned || !owned.mods) return null;
  const indModId = owned.mods.perifericos_inducao;
  if (!indModId) return null;
  const indMod = MODS.perifericos_inducao.items.find(m => m.id === indModId);
  if (!indMod || !indMod.isTurbo) return null;
  return indMod;
}

function hasForcedInduction(owned, car) {
  if (getTurboMod(owned)) return true;
  return car && car.aspiration === 'Turbo';
}

function getTurboSource(owned, car) {
  const turboMod = getTurboMod(owned);
  if (turboMod) return turboMod;
  if (car && car.aspiration === 'Turbo') {
    return { id: 'factory_turbo', name: 'Turbo Original', cost: 5000, turboBar: 0.8, turboStartRPM: 1800 };
  }
  return null;
}

function getTurboPressure(owned, car) {
  if (!owned || !owned.mods) return 0;
  if (owned.turboHealth != null && owned.turboHealth <= 0) return 0;
  const source = getTurboSource(owned, car);
  if (!source) return 0;

  let baseBar = owned.boostLevel != null ? owned.boostLevel : source.turboBar;

  const bicoId = owned.mods.perifericos_bicos;
  if (bicoId) {
    const bicoMod = MODS.perifericos_bicos.items.find(m => m.id === bicoId);
    if (bicoMod && bicoMod.maxBar > 0) {
      baseBar = Math.min(baseBar, bicoMod.maxBar);
    }
  }

  const ecuModId = owned.mods.perifericos_ecu;
  let boostBonus = 0;
  if (ecuModId) {
    const ecuMod = MODS.perifericos_ecu.items.find(m => m.id === ecuModId);
    if (ecuMod) boostBonus = ecuMod.turboBoostBonus || 0;
  }

  const tuneModId = owned.mods.perifericos_tuning;
  let tuneBar = 0;
  if (tuneModId) {
    const tuneMod = MODS.perifericos_tuning.items.find(m => m.id === tuneModId);
    if (tuneMod) {
      if (car.aspiration === 'Turbo') tuneBar = tuneMod.tuneBarTurbo || 0;
      else tuneBar = tuneMod.tuneBarNA || 0;
    }
  }

  return baseBar + boostBonus + tuneBar;
}

function getTurboMultiplier(owned) {
  const hasIntercooler = owned && owned.mods && owned.mods.perifericos_intercooler === 'intercooler';
  return hasIntercooler ? 2.0 : 1.5;
}

function getEngineResistance(owned) {
  if (!owned || !owned.mods) return 0;
  let res = 0;
  const resCats = ['motor_cabecote_dutos','motor_cabecote_comando','motor_cilindro_pistao','motor_cilindro_biela','motor_cilindro_stroker','motor_cilindro_encamisamento','motor_cilindro_bloco','motor_carter_bomba','motor_carter_vira','perifericos_inducao','perifericos_intercooler','perifericos_tuning'];
  for (const cat of resCats) {
    const modId = owned.mods[cat];
    const group = MODS[cat];
    if (group) {
      const mod = group.items.find(m => m.id === modId);
      if (mod) res += mod.resistance || 0;
    }
  }
  return res;
}

function isFactoryTurbo(car) {
  return car && car.aspiration === 'Turbo';
}

function getEffectiveResistance(owned, car) {
  const base = getEngineResistance(owned);
  const pressure = getTurboPressure(owned, car);
  const threshold = isFactoryTurbo(car) ? 1.0 : 0.5;
  if (pressure < threshold) return base;
  const rate = isFactoryTurbo(car) ? 10 : 20;
  const penalty = pressure * rate;
  return Math.round(base - penalty);
}

function calcEngineDamage(pressure, resistance, owned, engineHealth, car) {
  const threshold = car && isFactoryTurbo(car) ? 1.0 : 0.5;
  if (pressure < threshold) return 0;
  if (resistance > 0) return 0;
  const hp = car ? carPower(car).hp : 100;
  const excess = pressure - threshold;
  const factor = car && isFactoryTurbo(car) ? 1 : 2;
  const stress = excess * (hp / 100) * factor;
  const dmg = Math.max(0, Math.round(stress));
  return dmg;
}

function calcTurboDamage(pressureBar, turboMod) {
  if (!turboMod || pressureBar == null) return 0;
  const maxSafe = turboMod.turboBar || 0;
  if (pressureBar <= maxSafe) return 0;
  const excess = pressureBar - maxSafe;
  return Math.max(1, Math.round(excess * 5));
}

function getTurboSpoolFactor(rpm, owned, car) {
  if (!owned || !car) return 1;
  const source = getTurboSource(owned, car);
  if (!source) return 1;
  if (source.isLinear) {
    const limits = getCarRpmLimits(car);
    return Math.min(1, Math.max(0, rpm / limits.redline));
  }
  const fullRpm = source.turboStartRPM || 2000;
  const startRpm = Math.max(500, fullRpm * 0.3);
  if (rpm >= fullRpm) return 1;
  if (rpm <= startRpm) return 0.25;
  return 0.25 + 0.75 * ((rpm - startRpm) / (fullRpm - startRpm));
}

function calcSellPrice(car, owned) {
  let price = Math.round(car.price * 0.6);
  for (const cat of MODS_ORDER) {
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

  const torqueRatio = carData.torque / Math.max(1, carData.hp);
  let torque = carData.torque;

  for (const cat of MODS_ORDER) {
    const mid = owned.mods[cat];
    const group = MODS[cat];
    if (!group) continue;
    const mod = group.items.find(m => m.id === mid);
    if (mod) {
      const tf = mod.torqueFactor || 1.0;

      if (mod.hp) {
        hp += mod.hp;
        torque += mod.hp * torqueRatio * tf;
      }
      handling += mod.handling || 0;
      weight -= mod.weightReduction || 0;

      if (mod.aspirationBonus) {
        const bonus = mod.aspirationBonus[carData.aspiration];
        if (bonus != null) {
          hp += bonus;
          torque += bonus * torqueRatio * tf;
        }
      }

      if (mod.aspirationHp) {
        const ahp = mod.aspirationHp[carData.aspiration];
        if (ahp != null) {
          hp += ahp;
          torque += ahp * torqueRatio * tf;
        }
      }
    }
  }

  const isTurbo = carData.aspiration === 'Turbo';
  const pressure = getTurboPressure(owned, carData);
  if (pressure > 0) {
    const mult = getTurboMultiplier(owned);
    const stockBar = isTurbo ? 0.8 : 0;
    const effectivePressure = Math.max(0, pressure - stockBar);
    const turboAdd = hp * effectivePressure * (mult - 1);
    hp += turboAdd;
    const turboAddTorque = torque * effectivePressure * (mult - 1);
    torque += turboAddTorque;
  }

  const tuneModId = owned.mods.perifericos_tuning;
  if (tuneModId) {
    const tuneMod = MODS.perifericos_tuning.items.find(m => m.id === tuneModId);
    if (tuneMod && tuneMod.aspirationHp) {
      const ahp = tuneMod.aspirationHp[carData.aspiration];
      if (ahp != null) {
        hp += ahp;
        torque += ahp * torqueRatio * (tuneMod.torqueFactor || 1.0);
      }
    }
  }

  hp = Math.round(hp);
  torque = Math.round(torque);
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
  const susMod = owned.mods.perifericos_suspensao;
  const exhMod = owned.mods.perifericos_escapamento;
  return {
    rimType: 'stock',
    hasSpoiler: susMod === 'sus_esportiva' || susMod === 'sus_coilovers',
    hasExhaust: exhMod && exhMod !== 'exh_stock',
    lowered: susMod === 'sus_coilovers' || susMod === 'sus_cortada',
    bodyKit: susMod === 'sus_coilovers' || susMod === 'sus_esportiva',
    hasNOS: owned.mods.perifericos_intercooler === 'intercooler'
  };
}
