# Referência de Dados — Street Racing Empire

## Carros

| ID | Nome | Ano | Preço | HP | Torque | Peso(kg) | Motor | Aspiração | Tração | Redline | Handling |
|----|------|-----|-------|----|--------|----------|-------|-----------|--------|---------|----------|
| chevette_sl | Chevrolet Chevette SL 1.6 | 1994 | $14.000 | 73 | 124 | 932 | 1.6L I4 | NA | RWD | 5.200 | 45% |
| escort_xr3 | Ford Escort XR3 2.0 | 1994 | $20.000 | 120 | 174 | 1.120 | 2.0L I4 AP-2000 | NA | FWD | 6.000 | 58% |
| gol_g2 | VW Gol G2 2.0 Mi | 1997 | $23.000 | 109 | 167 | 1.082 | 2.0L I4 AP-2000 | NA | FWD | 6.000 | 55% |
| parati_g2 | VW Parati GLSi 2.0 | 1996 | $24.000 | 109 | 167 | 1.060 | 2.0L I4 AP-2000 | NA | FWD | 6.000 | 50% |
| corsa_gsi | Chevrolet Corsa GSi 1.6 16V | 1996 | $28.000 | 108 | 145 | 999 | 1.6L I4 16V Ecotec | NA | FWD | 6.500 | 65% |
| opala_ss | Chevrolet Opala SS 4.1 | 1992 | $38.000 | 141 | 322 | 1.375 | 4.1L I6 250-S | NA | RWD | 5.200 | 50% |
| omega_41 | Chevrolet Omega CD 4.1 | 1995 | $38.000 | 168 | 285 | 1.449 | 4.1L I6 EFI | NA | RWD | 5.200 | 55% |
| marea_turbo | Fiat Marea Turbo 2.0 20V | 1999 | $50.000 | 182 | 265 | 1.310 | 2.0L I5 20V Turbo | Turbo | FWD | 6.500 | 65% |
| bmw_320i | BMW 320i | 2012 | $76.000 | 184 | 270 | 1.395 | 2.0L I4 N20 Turbo | Turbo | RWD | 6.500 | 78% |
| civic_si | Honda Civic Si 2.0 | 2008 | $83.000 | 192 | 188 | 1.305 | 2.0L I4 K20Z3 | NA | FWD | 8.000 | 75% |
| jetta_2014 | VW Jetta Highline 2.0 TSI | 2014 | $87.000 | 211 | 281 | 1.378 | 2.0L I4 TSI EA888 Turbo | Turbo | FWD | 6.500 | 70% |
| golf_gti | VW Golf GTI MK7 | 2014 | $90.000 | 220 | 350 | 1.317 | 2.0L I4 TSI Turbo | Turbo | FWD | 6.800 | 80% |

## Modificações

### Motor > Cabeçote

#### Retrabalho de Dutos
| ID | Nome | Custo | HP | RPM |
|----|------|-------|----|-----|
| retrabalho_stock | Original | Grátis | 0 | 0 |
| duto_polido | Duto Polido | $2.000 | +30 | 0 |
| duto_refeito | Duto Refeito | $5.000 | +100 | 0 |
| lump_port | Lump Port | $10.000 | +150 | +500 |

#### Comandos
| ID | Nome | Custo | HP | RPM |
|----|------|-------|----|-----|
| comando_stock | Original | Grátis | 0 | 0 |
| comando_rua | Comando de Rua | $2.500 | +25 | +1.000 |
| comando_esportivo | Comando Esportivo | $5.000 | +50 | +1.500 |
| comando_corrida | Comando de Corrida | $12.000 | +150 | +2.000 |

### Motor > Cilindros

#### Pistões
| ID | Nome | Custo | HP | Resistência | Obs |
|----|------|-------|----|-------------|-----|
| pistao_stock | Original | Grátis | 0 | 0 | — |
| pistao_forjado | Pistão Forjado | $4.000 | +20 | +15% | — |
| pistao_dome | Pistão com Dome (Aspirado) | $6.000 | +50 (NA) / -20 (Turbo) | 0 | Só aspirado |
| pistao_distaxado | Pistão Distaxado (Turbo) | $6.000 | +50 (Turbo) / -20 (NA) | 0 | Só turbo |

#### Bielas
| ID | Nome | Custo | HP | Resistência |
|----|------|-------|----|-------------|
| biela_stock | Original | Grátis | 0 | 0 |
| biela_forjada | Biela Forjada | $3.500 | +10 | +20% |
| biela_leve | Biela Leve | $5.000 | +30 | +5% |
| biela_titanio | Biela de Titânio | $10.000 | +50 | +40% |

#### Stroker
| ID | Nome | Custo | HP | RPM |
|----|------|-------|----|-----|
| stroker_stock | Original | Grátis | 0 | 0 |
| under_stroke | Under Stroke | $6.000 | +30 | +1.500 |
| over_stroke | Over Stroke | $8.000 | +100 | -1.000 |

#### Emcamisamento (requer Under Stroke)
| ID | Nome | Custo | HP | Resistência |
|----|------|-------|----|-------------|
| camisa_stock | Original | Grátis | 0 | 0 |
| camisa_rua | Camisa de Rua | $3.000 | 0 | +15% |
| camisa_esportiva | Camisa Esportiva | $6.000 | 0 | +30% |
| camisa_corrida | Camisa de Corrida | $12.000 | 0 | +50% |

#### Bloco
| ID | Nome | Custo | HP | Resistência |
|----|------|-------|----|-------------|
| bloco_stock | Original | Grátis | 0 | 0 |
| bloco_forjado | Bloco Forjado | $5.000 | 0 | +5% |
| bloco_billet | Bloco Billet | $15.000 | 0 | +35% |
| bloco_cimentado | Bloco Cimentado | $25.000 | 0 | +50% |

### Motor > Carter

#### Bomba de Óleo
| ID | Nome | Custo | RPM | Resistência |
|----|------|-------|-----|-------------|
| bomba_stock | Original | Grátis | 0 | 0 |
| bomba_retrabalhada | Bomba Retrabalhada | $2.000 | +500 | +2% |
| bomba_high_volume | Bomba High Volume | $4.000 | +1.000 | +5% |

#### Virabrequim
| ID | Nome | Custo | HP | Resistência |
|----|------|-------|----|-------------|
| vira_stock | Original | Grátis | 0 | 0 |
| vira_balanceado | Balanceamento | $3.000 | +10 | 0 |
| vira_forjado | Vira Forjado | $8.000 | +20 | +15% |
| vira_billet | Vira Billet | $18.000 | +40 | +40% |

### Periféricos > Indução
| ID | Nome | Custo | HP | Handling | Efeito |
|----|------|-------|----|----------|--------|
| ind_stock | Original | Grátis | 0 | 0 | — |
| cold_air | Cold Air Intake | $500 | +10 | 0 | — |
| itb | ITB (Aspirado) | $4.000 | +40 | 0 | Só aspirado |
| turbina_40 | Turbina .40 | $5.000 | 0 | -2% | 1.0BAR @2000RPM |
| turbina_50 | Turbina .50 | $10.000 | 0 | -5% | 2.0BAR @4500RPM |
| intercooler | Intercooler | $3.000 | 0 | 0 | +5%RES, 2× pressão turbo |

### Periféricos > Velas
| ID | Nome | Custo | HP |
|----|------|-------|----|
| vela_stock | Original | Grátis | 0 |
| vela_gap | Gap de Vela | $300 | +5 |
| vela_esportiva | Vela Esportiva | $800 | +10 |
| vela_iridium | Vela de Iridium | $1.500 | +15 |

### Periféricos > Bicos
| ID | Nome | Custo | Max BAR |
|----|------|-------|---------|
| bico_stock | Original | Grátis | 0 |
| bico_50lb | Bico 50LB/HR | $1.000 | 0.5 |
| bico_80lb | Bico 80LB/HR | $2.500 | 1.0 |
| bico_120lb | Bico 120LB/HR | $5.000 | 2.0 |

### Periféricos > Escapamento
| ID | Nome | Custo | HP |
|----|------|-------|----|
| exh_stock | Original | Grátis | 0 |
| exh_catback | Cat-Back (3") | $600 | +10 |
| exh_downpipe | Down-Pipe (3,5") | $1.500 | +25 |
| exh_full | Escape Full (4") | $3.000 | +50 |

### Periféricos > ECU
| ID | Nome | Custo | Efeito |
|----|------|-------|--------|
| ecu_stock | Original | Grátis | — |
| ecu_flash | Flash Tune (ECUtek) | $1.500 | Libera velocidade máxima |
| ecu_piggy | PiggyBack (Power FT) | $4.000 | +0.5BAR turbo |
| ecu_standalone | Standalone (FT 600) | $8.000 | Libera Tuning + ajuste de boost |

### Periféricos > Tuning (requer ECU Standalone)
| ID | Nome | Custo | HP | Handling | Resistência | Efeito |
|----|------|-------|----|----------|-------------|--------|
| tune_stock | Original | Grátis | 0 | 0 | 0 | — |
| tune_conservador | Mapa Conservador | $5.000 | +20 (NA) | +10% | +2% | +0.5BAR (Turbo) |
| tune_pista | Mapa Pista | $10.000 | +35 (NA) | +20% | -3% | +1.0BAR (Turbo) |
| tune_kamikase | Mapa Kamikase | $20.000 | +70 (NA) | +50% | -10% | +2.0BAR (Turbo), BBG |

### Periféricos > Transmissão
| ID | Nome | Custo | Handling | Shift Delay | Gear Mult | Requisito |
|----|------|-------|----------|-------------|-----------|-----------|
| trans_stock | Original | Grátis | 0 | 0.5s | 1.0 | — |
| trans_short | Short Shifter | $2.000 | +2% | 0.25s | 1.0 | — |
| trans_flat | Flat Shift | $5.000 | +3% | 0.0s | 1.0 | PiggyBack |
| trans_sequencial | Sequencial Hollinger | $12.000 | +10% | 0.05s | 0.95 | PiggyBack |

### Periféricos > Suspensão
| ID | Nome | Custo | Handling |
|----|------|-------|----------|
| sus_stock | Original | Grátis | 0 |
| sus_cortada | Mola Cortada | $500 | +5% |
| sus_esportiva | Mola Esportiva | $1.500 | +10% |
| sus_coilovers | Coilovers KW | $4.000 | +20% |

### Periféricos > Pneus
| ID | Nome | Custo | Handling |
|----|------|-------|----------|
| pneu_stock | Original | Grátis | 0 |
| pneu_esportivo | Pneu Esportivo | $1.500 | +5% |
| pneu_r888 | Pneu R888 | $4.000 | +15% |
| pneu_hoosier | Hoosier Slick | $8.000 | +30% |

Todas as categorias de pneu usam os visuais de roda originais do carro (sem troca visual).

### Periféricos > Redução de Peso
| ID | Nome | Custo | Handling | Redução |
|----|------|-------|----------|---------|
| peso_stock | Original | Grátis | 0 | 0kg |
| peso_interior | Interior Leve | $2.000 | +5% | -100kg |
| peso_carbono | Painel de Carbono | $5.000 | +10% | -250kg |
| peso_fibra | Peças de Fibra | $10.000 | +15% | -450kg |

### Periféricos > Freios
| ID | Nome | Custo | Handling |
|----|------|-------|----------|
| freio_stock | Original | Grátis | 0 |
| freio_pastilha | Pastilhas Esportivas | $1.000 | +5% |
| freio_bbk | Big Brake Kit (6 Pistões) | $4.000 | +10% |
| freio_ceramica | Carbo-Cerâmica | $10.000 | +20% |

## Corridas

| ID | Nome | Taxa | Prêmio | Distância | Dificuldade |
|----|------|------|--------|-----------|-------------|
| facil | Fácil (1/8 de milha) | $300 | $600 | 201m | 0.1 |
| media | Média (1/4 de milha) | $1.000 | $2.000 | 402m | 0.3 |
| dificil | Difícil (1/2 milha) | $3.000 | $6.000 | 805m | 0.5 |
| expert | Expert (1 milha) | $9.000 | $18.000 | 1.609m | 0.7 |

O oponente é gerado aleatoriamente entre todos os carros disponíveis com HP multiplicado por `(0.5 + diff + random(0.3))` relativo ao HP do jogador.

## Constantes Globais

### Câmbio (fallback)

| Constante | Valor | Descrição |
|-----------|-------|-----------|
| `GEAR_RATIOS` | [3.8, 2.5, 1.7, 1.25, 0.95, 0.75] | Relações padrão (cada carro tem as suas) |
| `FINAL_DRIVE` | 3.2 | Diferencial padrão (cada carro tem o seu) |

### RPM

| Constante | Valor | Descrição |
|-----------|-------|-----------|
| `MAX_RPM` | 8.000 | RPM máximo para aceleração (sem auto-shift) |
| `DISPLAY_MAX_RPM` | 10.000 | Escala máxima do conta-giros |
| `IDLE_RPM` | 900 | RPM mínimo (marcha lenta) |
| `REDLINE` | 6.800 | Início da zona vermelha (fallback) |
| `SHIFT_OPTIMAL` | 6.400 | RPM ideal para troca (fallback) |

### Física

| Constante | Valor | Descrição |
|-----------|-------|-----------|
| `WHEEL_RADIUS` | 0.3 | Raio da roda em metros |
| `DRIVETRAIN_EFF` | 0.85 | Eficiência do trem de força |
| `ACCEL_SCALE` | 0.37 | Fator de escala da aceleração |
| `SPEED_TO_KMH` | 216 | Multiplicador velocidade → km/h |

## Fórmulas

### Obtenção das Marchas
```
Cada carro possui relações de marcha e diferencial reais próprios (gears[] e finalDrive).
A função getGearData(car) retorna os valores do carro ou o fallback global.
Com transmissão sequencial (gearMult=0.95), todas as relações são multiplicadas por 0.95.
```

### RPM
```
RPM = speed × gearRatio × finalDrive × 1200
Limitado entre IDLE_RPM (900) e maxRpm do carro (+ bônus da ECU)
```

### Torque
```
O torque disponível em cada RPM depende de uma curva por fator:
- Carros aspirados: pico de torque ~60% da rotação, queda gradual após 80%
- Carros turbo: torque mais cedo (~12%), platô mais longo, queda após 75%

getTorqueAtRPM(rpm, torqueBase, car):
  torqueFactor = curva baseada no RPM (ver getTorqueAtRPM no código)
  return torque × max(0.05, torqueFactor)
```

### Aceleração
```
wheelForce = engineTorque × gearRatio × finalDrive / WHEEL_RADIUS

Força trativa máxima = peso × 9.81 × gripCoeff × gearFactor × dtFactor
  gearFactor = 0.78 + 0.22 × (marcha / marchaMax)
  dtFactor: FWD = 0.88, AWD = 1.10, RWD = 1.00

effectiveForce = min(wheelForce, maxTractiveForce)
accel = effectiveForce / weight / 3600 × ACCEL_SCALE × DRIVETRAIN_EFF
wheelspin = wheelForce > maxTractiveForce ? (excesso / wheelForce) : 0
```

### Tração
```
getTraction(car, owned):
  tireFactor = 0.7 + 0.3 × (tireWidth / 195)
  base = (0.6 + grip / 150) × tireFactor
  + bônus de rodas e suspensão (grip/100 cada)
  Limitado entre 0.5 e 1.35
```

Nota: "Handling" é exibido como "Grip" em toda a interface.

### Velocidade Máxima
```
calcMaxSpeed(hp, ecuUnlocked):
  se ECU standalone: min(2.50, 0.80 + hp × 0.0035)
  senão:           min(1.50, 0.60 + hp × 0.0030)
```

### Display de Velocidade
```
km/h = Math.floor(speed × SPEED_TO_KMH)
```

### Shift Delay
```
getShiftDelay(car, owned):
  stock = 0.5s
  short shifter = 0.25s, flat shift = 0.0s, sequencial = 0.05s
```

### Pressão do Turbo
```
getTurboPressure(owned, car):
  source = getTurboSource(owned, car)  →  mod aftermarket ou virtual factory turbo
  baseBar = owned.boostLevel ?? source.turboBar
  
  + bônus ECU PiggyBack (0.5 se presente)
  + bônus do Mapa de Tuning (0.5 / 1.0 / 2.0)
  + bônus da barra de Tuning (tuneBar / 100)
  
  Limitado pelo max BAR dos bicos injetores
  Se tiver intercooler: resultado × 2; senão: × 1.5
  
  Retorna: pressão final em BAR
```

### Multiplicador de Potência do Turbo
```
getTurboMultiplier(owned):
  Se intercooler: return 2.0
  Senão: return 1.5
```

### Potência Final (carPower)
```
carPower(carData):
  HP base do carro
  + soma de todos os mods de hp (com verificação de aspiração)
  - penalidades (ex: Dome em turbo, Distaxado em NA)
  
  Se tem turbo:
    effectivePressure = max(0, pressãoBAR - 0.8)  [factory turbo: descontar 0.8 BAR já incluso no HP base]
    hpTurbo = effectivePressure × hpAspirado × multiplicadorTurbo
    HP final = hpAspirado + hpTurbo + hpMods
  
  handling = gripBase + bônus de mods (exibido como "Grip" na UI)
  torque = torqueBase + bônus de mods
  peso = pesoBase - redução de mods
```

### Resistência do Motor
```
getEngineResistance(owned):
  Soma percentual de todos os mods:
    pistão, biela, camisa, bloco, bomba, vira, intercooler, mapa de tuning
```

### Resistência Efetiva
```
getEffectiveResistance(owned, car):
  base = getEngineResistance(owned)
  
  source = getTurboSource(owned, car)
  pressure = getTurboPressure(owned, car)
  
  Se factory turbo (isFactoryTurbo):
    threshold = 1.0
    rate = 10
  Senão (NA convertido):
    threshold = 0.5
    rate = 20
  
  excess = max(0, pressure - threshold)
  penalty = excess × rate
  effective = base - penalty
  Retorna: effective (se < 0, exibido em vermelho na UI)
```

### Dano ao Motor
```
calcEngineDamage(pressure, resistance, owned, engineHealth, car):
  Se resistance > 0: return 0  (resistência protege o motor)
  
  threshold = factoryTurbo ? 1.0 : 0.5
  factor = factoryTurbo ? 1 : 2
  
  damage = (pressure - threshold) × (hp / 100) × factor
  Retorna: max(0, damage) (aplicado a cada 30 frames durante a corrida)
```

### Dano à Turbina
```
calcTurboDamage(pressureBar, turboMod):
  maxSafe = turboMod.turboBar  (ex: 0.8 para factory turbo, 1.0 para .40, 2.0 para .50)
  Se pressureBar <= maxSafe: return 0
  
  excess = pressureBar - maxSafe
  damage = max(1, round(excess × 5))
  Retorna: damage (aplicado a cada 30 frames durante a corrida)
```

### Preço de Venda
```
calcSellPrice(car, owned):
  price = 60% do preço base + 50% do valor total dos mods instalados
  Bônus: +1% por corrida realizada (máximo 20%)
```

### Boost por Gear (BBG)
```
Quando o mod Kamikase está instalado:
  gearMult = 1.4 (1ª e 2ª), 1.2 (3ª), 1.0 (4ª+)
  boost efetivo = boostBase × gearMult
```

### Turbo Original de Fábrica
```
Carros com aspiration === 'Turbo':
  - threshold dano: 1.0 BAR
  - taxa penalidade resistência: 10× pressão
  - fator dano motor: 1
  - HP base já inclui contribuição do turbo a 0.8 BAR
  - boost adicional (>0.8) calculado separadamente

Carros NA convertidos para turbo:
  - threshold dano: 0.5 BAR
  - taxa penalidade resistência: 20× pressão
  - fator dano motor: 2
  - TODO o HP do turbo é adicionado por cima do HP aspirado
```
