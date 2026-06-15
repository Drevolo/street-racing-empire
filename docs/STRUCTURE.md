# Estrutura do Projeto

## Hierarquia de Arquivos

```
street-racing-empire/
│
├── index.html              # Entry point. Carrega style.css + js/data.js, game.js, race.js, app.js
├── style.css               # Todos os estilos do jogo (layout, cores, animações, responsivo)
│
├── js/
│   ├── data.js             # ───────────────────────────────────────────────
│   │                       #  DADOS ESTÁTICOS + ESTADO GLOBAL + HELPERS
│   │                       #  Carregado primeiro. Nenhuma dependência.
│   │   CARS[]              #  12 carros brasileiros com specs completas
│   │   MODS{}              #  11 categorias de modificações com sub-itens
│   │   RACES[]             #  4 tipos de corrida (fácil, média, difícil, expert)
│   │   GEAR_RATIOS[]       #  Relações de marcha fallback (6 velocidades)
│   │   FINAL_DRIVE         #  Relação do diferencial fallback
│   │   MAX_RPM / DISPLAY_MAX_RPM / IDLE_RPM / REDLINE / SHIFT_OPTIMAL
│   │   WHEEL_RADIUS / DRIVETRAIN_EFF / ACCEL_SCALE / SPEED_TO_KMH
│   │   getCarRpmLimits()   #  Retorna limites de RPM do carro (com bônus de ECU)
│   │   getGearData()       #  Retorna relações de marcha do carro (ou fallback)
│   │   getTorqueAtRPM()    #  Calcula torque disponível no RPM atual (curva NA/Turbo)
│   │   calcRPM()           #  Calcula RPM a partir de velocidade + marcha
│   │   calcAccel()         #  Calcula aceleração + wheelspin (dinâmica veicular)
│   │   getTraction()       #  Calcula coeficiente de aderência (pneu + handling)
│   │   calcMaxSpeed()      #  Calcula velocidade máxima (com/sem ECU standalone)
│   │   getShiftDelay()     #  Retorna atraso de troca de marcha
│   │   meetsRequirement()  #  Verifica se requisito de modificação foi atendido
│   │   game{}              #  Estado global do jogo (money, ownedCars, etc.)
│   │   raceState{}         #  Estado da corrida (posições, velocidades, RPM, etc.)
│   │   fmt(), rand(), randInt() #  Utilitários
│   │   getCarById()        #  Busca carro por ID
│   │   getOwnedCar()       #  Busca carro na garagem
│   │   calcSellPrice()     #  Calcula preço de venda (60% base + 50% mods + bônus corridas)
│   │   getActiveCar()      #  Retorna carro ativo (base + dono)
│   │   carPower()          #  Calcula hp/handling/weight/torque finais com modificações
│   │   opponentForRace()   #  Gera oponente aleatório baseado no HP do jogador
│   │   CAR_BODY{}          #  Mapeamento carro → tipo de carroceria (sedan, hatch, wagon)
│   │   getModVisuals()     #  Extrai flags visuais das modificações
│   │   loadDevSettings() / saveDevSettings()  #  Configurações de debug (posições, rodas)
│   │   getWheelPos()       #  Posição das rodas no sprite por carro
│   │   defaultWheelPositions() / DEV_KEY / devSettings
│   │
│   ├── game.js             # ───────────────────────────────────────────────
│   │                       #  LÓGICA DE NEGÓCIO + SPRITES
│   │                       #  Depende de: data.js
│   │   getCareerMeta()     #  Lê metadados das carreiras (localStorage)
│   │   saveCareerMeta()    #  Salva metadados das carreiras
│   │   getCareerData()     #  Carrega dados de uma carreira específica
│   │   saveCareerData()    #  Salva dados de uma carreira
│   │   deleteCareerData()  #  Remove dados de uma carreira do localStorage
│   │   saveGame()          #  Salva jogo atual na carreira ativa
│   │   loadGame()          #  Carrega jogo da carreira ativa
│   │   resetGame()         #  Reinicia jogo (starter Chevette + $15000)
│   │   showCareerScreen()  #  Exibe tela de seleção de carreira
│   │   renderCareerGrid()  #  Renderiza grid de slots de carreira
│   │   createCareer()      #  Cria nova carreira
│   │   deleteCareer()      #  Exclui carreira
│   │   buyCar()            #  Compra carro na loja
│   │   sellCar()           #  Vende carro da garagem
│   │   selectCar()         #  Ativa carro na garagem
│   │   installMod()        #  Instala modificação
│   │   drawWheel()         #  Desenha roda no canvas
│   │   drawDetailedCar()   #  Desenha carro completo no canvas
│   │   generateCarThumbnail()  #  Gera thumbnail do carro (dataURL)
│   │
│   ├── race.js             # ───────────────────────────────────────────────
│   │                       #  MOTOR DE CORRIDA
│   │                       #  Depende de: data.js, game.js
│   │   startRace()         #  Inicia corrida (configura estado, countdown)
│   │   runCountdown()      #  Executa contagem regressiva 3-2-1-GO
│   │   runRace()           #  Loop principal da corrida (requestAnimationFrame)
│   │   finishRace()        #  Finaliza corrida, calcula resultado
│   │   drawRace()          #  Renderiza cena da corrida (pista, carros, RPM gauge)
│   │   roundRect()         #  Helper de desenho (cantos arredondados)
│   │
│   └── app.js              # ───────────────────────────────────────────────
│                           #  UI + EVENTOS + INIT
│                           #  Depende de: data.js, game.js, race.js
│       renderAll()          #  Renderiza todas as abas
│       updateHeader()       #  Atualiza cabeçalho (money, carros, V/D)
│       renderGarage()       #  Renderiza aba Garagem
│       renderShop()         #  Renderiza aba Loja
│       renderMods()         #  Renderiza aba Oficina
│       renderRace()         #  Renderiza aba Corrida
│       renderCustomize()    #  Renderiza aba Customizar
│       Nav events           #  Cliques nas abas de navegação
│       Keyboard events      #  Espaço/↑/W (largada + troca marcha), 1-4 (abas)
│       Init                 #  Carrega carreira, migra save legado
│
└── docs/
    ├── STRUCTURE.md         #  Este arquivo
    ├── GAMEPLAY.md          #  Mecânicas e controles
    └── DATA.md              #  Referência de dados
```

## Ordem de Carregamento

A ordem dos `<script>` em `index.html` é **obrigatória**:

```
1. js/data.js    →  dados, constantes, estado global (sem dependências)
2. js/game.js    →  lógica de negócio, sprites (usa data.js)
3. js/race.js    →  motor de corrida (usa data.js + game.js)
4. js/app.js     →  UI, eventos, init (usa todos os anteriores)
```

## Fluxo de Dados

```
localStorage
    ↕
game.js (career system)
    ↕
data.js (game object) ← → app.js (render functions)
    ↕                   ↕
race.js (raceState) ──→ app.js (renderRace)
    ↕
data.js (calcRPM, calcAccel)
```

## Dependências de Funções

| Função                | Arquivo     | Usa de data.js | Usa de game.js | Usa de race.js |
|-----------------------|-------------|----------------|----------------|----------------|
| `calcRPM`             | data.js     | —              | —              | —              |
| `calcAccel`           | data.js     | —              | —              | —              |
| `getActiveCar`        | data.js     | —              | —              | —              |
| `carPower`            | data.js     | —              | —              | —              |
| `saveGame`            | game.js     | game           | —              | —              |
| `buyCar`              | game.js     | CARS, MODS     | —              | —              |
| `drawDetailedCar`     | game.js     | —              | drawWheel      | —              |
| `generateCarThumbnail`| game.js     | —              | drawDetailedCar| —              |
| `startRace`           | race.js     | RACES, helpers | —              | —              |
| `runRace`             | race.js     | calcRPM, etc   | getActiveCar   | drawRace       |
| `drawRace`            | race.js     | MAX_RPM, etc   | drawDetailedCar| roundRect      |
| `renderGarage`        | app.js      | —              | generateCarThumbnail, sellCar, selectCar | — |
| `renderRace`          | app.js      | RACES          | generateCarThumbnail | startRace |
| `renderMods`          | app.js      | MODS           | getModVisuals, generateCarThumbnail, installMod | — |
