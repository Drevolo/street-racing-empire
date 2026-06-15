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

### Motor

| ID | Nome | Custo | HP | Handling |
|----|------|-------|----|----------|
| engine_stock | Original | Grátis | 0 | 0 |
| engine_stg1 | Stage 1 (Remap + Filtro) | $800 | +25 | 0 |
| engine_stg2 | Stage 2 (Cabeçote + Comando) | $2.500 | +55 | 0 |
| engine_stg3 | Stage 3 (Pistões + Bielas) | $5.000 | +90 | 0 |
| engine_built | Built Motor (Bloco Total) | $10.000 | +140 | 0 |

### Indução Forçada

| ID | Nome | Custo | HP | Handling |
|----|------|-------|----|----------|
| ind_stock | Original | Grátis | 0 | 0 |
| ind_cold | Cold Air Intake | $350 | +8 | 0 |
| ind_single_turbo | Turbo Single (Garrett GT35) | $3.500 | +80 | 0 |
| ind_twin_turbo | Twin-Turbo (Precision 6266) | $6.500 | +140 | -2 |
| ind_super | Supercharger (Vortech V3) | $4.800 | +100 | -1 |
| ind_big_turbo | Big Turbo (Garrett GT42) | $8.000 | +200 | -3 |

### Escapamento

| ID | Nome | Custo | HP | Handling |
|----|------|-------|----|----------|
| exh_stock | Original | Grátis | 0 | 0 |
| exh_catback | Cat-Back (3") | $600 | +10 | 0 |
| exh_turboback | Turbo-Back (3.5") | $1.400 | +25 | 0 |
| exh_headers | Headers + Full Exhaust | $2.500 | +40 | 0 |

### Central (ECU)

| ID | Nome | Custo | HP | Handling | RPM Bonus | Requisito |
|----|------|-------|----|----------|-----------|-----------|
| ecu_stock | Original | Grátis | 0 | 0 | 0 | — |
| ecu_flash | Flash Tune (ECUtek) | $700 | +15 | 0 | +500 | Motor Stage 1+ |
| ecu_piggy | Piggyback (Power FC) | $1.800 | +35 | 0 | +1.000 | Motor Stage 1+ |
| ecu_standalone | Standalone (Fuel Tech) | $4.000 | +60 | 0 | +1.500 | Motor Stage 1+ |

### Suspensão

| ID | Nome | Custo | HP | Handling |
|----|------|-------|----|----------|
| sus_stock | Original | Grátis | 0 | 0 |
| sus_lowering | Molas Esportivas | $500 | 0 | +5 |
| sus_coilovers | Coilovers KW | $2.000 | 0 | +15 |
| sus_air | Suspensão a Ar (AirLift) | $3.500 | 0 | +10 |

### Rodas & Pneus

| ID | Nome | Custo | HP | Handling |
|----|------|-------|----|----------|
| whl_stock | Originais | Grátis | 0 | 0 |
| whl_alloy | Ligas Leves + Esportivos | $1.200 | 0 | +5 |
| whl_forged | Forjadas + Performance | $3.000 | 0 | +12 |
| whl_slicks | Slicks Profissionais | $4.500 | 0 | +20 |

### Redução de Peso

| ID | Nome | Custo | HP | Handling | Redução |
|----|------|-------|----|----------|---------|
| wgt_stock | Original | Grátis | 0 | 0 | 0kg |
| wgt_stg1 | Stage 1 (Interior leve) | $600 | 0 | +2 | -100kg |
| wgt_stg2 | Stage 2 (Painéis carbono) | $2.500 | 0 | +4 | -250kg |
| wgt_stg3 | Stage 3 (Race Spec total) | $6.000 | 0 | +6 | -450kg |

### Nitro (NOS)

| ID | Nome | Custo | HP | Handling |
|----|------|-------|----|----------|
| nitro_none | Sem Nitro | Grátis | 0 | 0 |
| nitro_50 | NOS 50hp (Zex Kit) | $1.200 | +50 | 0 |
| nitro_100 | NOS 100hp (NX Kit) | $3.000 | +100 | 0 |
| nitro_200 | NOS 200hp (Gestão Digital) | $6.000 | +200 | -2 |

### Transmissão

| ID | Nome | Custo | HP | Handling | Shift Delay | Gear Mult |
|----|------|-------|----|----------|-------------|-----------|
| trans_stock | Original | Grátis | 0 | 0 | 50ms | 1.0 |
| trans_short | Short Shifter | $400 | 0 | +2 | 35ms | 1.0 |
| trans_clutch | Flat Shift | $1.200 | 0 | +3 | 22ms | 1.0 |
| trans_sequential | Sequencial Hollinger | $7.000 | 0 | +8 | 12ms | 0.95 |

### Freios

| ID | Nome | Custo | HP | Handling |
|----|------|-------|----|----------|
| brk_stock | Originais | Grátis | 0 | 0 |
| brk_sport | Pastilhas Esportivas | $400 | 0 | +3 |
| brk_bbk | Big Brake Kit (6 pistões) | $2.500 | 0 | +10 |
| brk_ceramic | Carbono-Cerâmica (Brembo) | $5.500 | 0 | +18 |

### Tuning

| ID | Nome | Custo | HP | Handling | Requisito |
|----|------|-------|----|----------|-----------|
| tune_stock | Original | Grátis | 0 | 0 | — |
| tune_basic | Basic Tune (Remap + Sonda) | $2.500 | +10 | +10 | ECU Standalone |
| tune_advanced | Advanced Tune (Injeção Direta) | $5.000 | +20 | +25 | ECU Standalone |
| tune_bbg | Boost by Gear (Mapa por Marcha) | $9.000 | +35 | +50 | ECU Standalone |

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
  base = (0.6 + handling / 150) × tireFactor
  + bônus de rodas e suspensão (handling/100 cada)
  Limitado entre 0.5 e 1.35
```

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
getShiftDelay(car):
  stock = 30ms
  short shifter = 35ms, flat shift = 22ms, sequencial = 12ms
```
