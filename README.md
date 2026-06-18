# Street Racing Empire

Jogo 2D de corrida de rua e tuning. Compre carros reais, modifique com peças reais, corra e ganhe dinheiro.

## Como Jogar

Abra `index.html` no navegador. Crie uma carreira, compre carros na **LOJA**, tune na **OFICINA** e corra na **CORRIDA**.

## Estrutura do Projeto

```
street-racing-empire/
├── index.html              # Página principal (HTML)
├── style.css               # Estilos CSS
├── js/
│   ├── data.js             # Dados (carros, modificações, corridas, constantes, helpers)
│   ├── game.js             # Sistema de carreiras, loja, modificações, sprites de carros
│   ├── race.js             # Motor de corrida (física, desenho da pista, RPM/velocímetro)
│   └── app.js              # Renderização das abas, navegação, atalhos, inicialização
├── docs/
│   ├── STRUCTURE.md        # Hierarquia de arquivos e dependências
│   ├── GAMEPLAY.md         # Mecânicas, controles, dicas
│   └── DATA.md             # Referência de dados (carros, peças, corridas)
└── assets/                 # Sprites dos carros (PNG)
```

## Funcionalidades

- 12 carros brasileiros reais com specs reais (Chevette SL, Escort XR3, Gol G2, Marea Turbo, Civic Si, etc.)
- 20 categorias de modificações em 2 grupos (Motor e Periféricos)
- Sistema de pressão de turbo (boost ajustável), resistência do motor e dano por sobrepressão
- Saúde da turbina: dano progressivo quando boost excede o limite da turbina, reparável na revisão
- Requisitos em cadeia com display de "requer X" nas modificações bloqueadas
- 4 tipos de corrida (fácil, média, difícil, expert) com física veicular simulada
- Câmbio manual com 6 marchas + embreagem e RPM/velocímetro em tempo real
- Sistema de reação na largada (perfect launch)
- Modificações visuais representadas no sprite do carro
- Múltiplas carreiras (até 6 slots de save)
- Salvamento automático via localStorage

## Dependências

Nenhuma. O jogo é HTML/CSS/JS puro, sem bibliotecas externas.
