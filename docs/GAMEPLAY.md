# Gameplay — Street Racing Empire

## Visão Geral

Compre carros, modifique-os, corra e ganhe dinheiro. O jogo começa com um **Chevette SL** e **$15.000**.

## Abas

| Aba       | Tecla | Descrição |
|-----------|-------|-----------|
| GARAGEM   | 1     | Seus carros. Clique para ativar, venda os que não quer |
| LOJA      | 2     | Compre carros novos |
| OFICINA   | 3     | Instale modificações no carro ativo |
| CORRIDA   | 4     | Escolha uma corrida e corra |

## Carreiras

Na primeira vez que abre o jogo, você vê a tela de seleção de carreira:

- **+ Novo Jogo**: cria uma carreira nova (escolha um nome)
- **Carregar**: retoma uma carreira existente
- **Excluir**: remove a carreira (com confirmação)

Clique no **nome do piloto** no cabeçalho para trocar de carreira a qualquer momento. Até **6 slots** de save.

## Sistema de Corrida

### Tipos de Corrida

| Corrida | Distância | Taxa | Prêmio | Dificuldade |
|---------|-----------|------|--------|-------------|
| Fácil (1/8 de milha) | 201m | $300 | $600 | Fácil |
| Média (1/4 de milha) | 402m | $1.000 | $2.000 | Média |
| Difícil (1/2 milha) | 805m | $3.000 | $6.000 | Difícil |
| Expert (1 milha) | 1.609m | $9.000 | $18.000 | Expert |

### Controles

| Ação | Tecla |
|------|-------|
| Largada (reação) | Espaço / ↑ / W no momento "GO!" |
| Trocar marcha | Espaço / ↑ / W durante a corrida |

### Mecânica de Largada

1. Contagem regressiva: **3... 2... 1...**
2. **GO!** — aparece "PRESSIONE ESPAÇO / ↑ / W PARA LARGAR!"
3. Você tem **1,2 segundos** para apertar a tecla:
   - **Reação perfeita** (apertou dentro do tempo): bônus de **1,2×** na aceleração
   - **Perdeu a janela**: penalidade de **0,8×** na aceleração (largada atrasada)

### Câmbio e RPM

O jogo simula um câmbio manual de **6 marchas** com relações reais (cada carro tem as suas).

- **RPM**: calculado de `velocidade × relação da marcha × diferencial × 1200`
- **IDLE**: 900 RPM (mínimo)
- **REDLINE**: 6.800 RPM (a partir daqui, aceleração cai 40%)
- **LIMITER**: 8.000 RPM (RPM máximo, sem auto-shift)
- **Shift ótimo**: 6.400 RPM (bônus de 0,02 no shift bonus)

Troque de marcha manualmente com **Espaço / ↑ / W**. Se deixar o RPM passar da REDLINE, você perde potência. O LIMITER (8.000 RPM) é o máximo que o motor atinge — você precisa trocar antes. O oponente troca automaticamente no shift ótimo com pequena variação aleatória.

### Display da Corrida

Durante a corrida você vê:

- **Conta-giros circular**: mostrador analógico com arco colorido verde (0-50%), amarelo (50-82%), vermelho (82-100%) e agulha indicando o RPM atual. A marcha atual aparece no centro do conta-giros.
- **RPM digital**: valor numérico do RPM abaixo do conta-giros
- **Velocidade**: em km/h à esquerda do conta-giros
- **⚡ TROQUE!**: pisca perto da redline
- **⚠️ REDLINE!**: quando no vermelho extremo
- **Barra de progresso**: sua posição (laranja) vs oponente (azul), com labels "VOCÊ" e "ADV" seguindo as posições

## Modificações

20 categorias em 2 grupos disponíveis na **OFICINA**:

### Grupo Motor
| Categoria | Itens | Efeitos |
|-----------|-------|---------|
| Cabeçote > Dutos | Polido, Refeito, Lump Port | +hp, +rpm |
| Cabeçote > Comandos | Rua, Esportivo, Corrida | +hp, +rpm |
| Cilindros > Pistões | Forjado, Dome, Distaxado | +hp, +resistência |
| Cilindros > Bielas | Forjada, Leve, Titânio | +hp, +resistência |
| Cilindros > Stroker | Under/Over Stroke | +hp, +/-rpm |
| Cilindros > Camisas | Rua, Esportiva, Corrida | +resistência (requer Under Stroke) |
| Cilindros > Bloco | Forjado, Billet, Cimentado | +resistência |
| Carter > Bomba | Retrabalhada, High Volume | +rpm, +resistência |
| Carter > Virabrequim | Balanceado, Forjado, Billet | +hp, +resistência |

### Grupo Periféricos
| Categoria | Itens | Efeitos |
|-----------|-------|---------|
| Indução | Cold Air, ITB, Turbina .40/.50, Intercooler | +hp, boost (turbo), intercooler: 2× pressão |
| Velas | Gap, Esportiva, Iridium | +hp |
| Bicos | 50LB, 80LB, 120LB | +max BAR turbo |
| Escapamento | Cat-back, Down-pipe, Full | +hp |
| ECU | Flash, Piggyback, Standalone | Flash: libera final, Piggy: +0.5BAR, Standalone: libera Tuning + ajuste de boost |
| Tuning | Conservador, Pista, Kamikase | +hp, +handling, +boost (requer ECU Standalone) |
| Transmissão | Short, Flat, Sequencial | +/-handling, shift delay (s) | Flat/Sequencial: requer PiggyBack |
| Suspensão | Cortada, Esportiva, Coilovers | +handling |
| Pneus | Esportivo, R888, Hoosier | +handling (todas usam visuais de roda originais) |
| Redução de Peso | Interior, Carbono, Fibra | +handling, -peso |
| Freios | Pastilha, BBK, Carbo-Cerâmica | +handling |

## Sistema de Turbo

### Pressão (BAR)
- **Base**: valor definido pelo mod turbo ou 0.8 BAR para turbos originais
- **Ajustável**: slider na oficina para carros com indução forçada (requer Standalone ECU)
- **Bônus**: PiggyBack +0.5BAR, Mapas de Tuning adicionam BAR conforme o nível
- **Intercooler**: multiplica pressão total por 2× (com) / 1.5× (sem)
- **Limite**: máximo BAR limitado pelos bicos injetores

### Resistência do Motor
- Somada de diversos mods (pistões, bielas, camisas, bloco, bomba, vira, intercooler, mapa)
- Resistência efetiva = `resistênciaBase - pressãoBAR × taxaPenalidade`
  - **Factory Turbo**: penalidade = 10× pressão (acima de 1.0 BAR)
  - **NA convertido**: penalidade = 20× pressão (acima de 0.5 BAR)
- Se a resistência efetiva ficar negativa (exibida em vermelho), o motor começa a tomar dano

### Dano ao Motor
- Ocorre **durante a corrida** (a cada 30 frames) quando a pressão excede o limiar
- **Factory Turbo**: limiar 1.0 BAR, fator de dano 1
- **NA convertido**: limiar 0.5 BAR, fator de dano 2
- Dano = `(pressão - limiar) × (HP / 100) × fator`
- Não ocorre ao instalar modificações (apenas durante corridas)

### Saúde da Turbina
- **Factory Turbo**: inicia com 100% de saúde ao comprar o carro
- **Aftermarket**: inicia com 100% ao instalar o mod
- **Dano**: ocorre durante a corrida (a cada 30 frames) quando a pressão excede o `turboBar` da turbina
  - Dano = `max(1, (pressão - turboBar) × 5)` por tick
- **Visualização**: barra de saúde na aba **Revisão** da oficina
- **Reparo**: `custoPorPonto = preçoDoMod / 250`, cura pontos de saúde
- **Substituição**: custa o preço total do mod de turbo

### Turbo Original vs Aftermarket
- **Factory Turbo** (Marea, BMW 320i, Jetta TSI, Golf GTI):
  - Turbo virtual com `turboBar = 0.8` e `custo = 5000`
  - HP de fábrica já inclui contribuição do turbo a 0.8 BAR; boost acima disso adiciona potência extra
- **Aftermarket** (Turbina .40 / .50):
  - Instalável em qualquer carro (respeitando aspiração)
  - Preço e turboBar próprios

### Shift Delays
| Câmbio | Delay (s) | Requisito |
|--------|-----------|-----------|
| Stock | 0.5s | — |
| Short Shifter | 0.25s | — |
| Flat Shift | 0.0s | PiggyBack |
| Sequencial | 0.05s | PiggyBack |

### Requisitos em Cadeia
- **Under Stroke** → libera Camisas
- **Pistão Dome** → só funciona em aspirado (fornece +50HP NA)
- **Pistão Distaxado** → só funciona em turbo (fornece +50HP turbo)
- **ITB** (indução) → só funciona em aspirado
- **ECU Standalone** → libera todos os mods de Tuning + ajuste de boost
- **PiggyBack ECU** → libera Flat Shift e Sequencial
- **ECU Flash** → libera velocidade máxima do carro

Modificações bloqueadas mostram "requer X" no nome e no tooltip, explicando qual mod está faltando.

## Economia

- Começa com $15.000 e um Chevette SL
- Vender carro rende **60%** do valor original + **50%** do valor das modificações + bônus por corridas realizadas (com confirmação antes de vender)
- Cada corrida paga prêmio fixo
- Modificações mais caras dão mais potência
- Compre carros melhores para corridas mais difíceis

## Dicas

1. Comece com corridas de rua (402m) para acumular dinheiro
2. Invista em **indução forçada** (turbo) para maior ganho de hp por $
3. Não deixe o RPM bater no limitador — troque antes da redline
4. Na largada, espere o "GO!" e aperte espaço imediatamente
5. Balance hp e handling — carros muito potentes sem suspensão perdem nas curvas
6. O **Chevette SL** inicial é leve e responde bem a modificações
7. Monitore a saúde da turbina na aba **Revisão** — boost alto demais danifica a turbina
8. Use **Standalone ECU** para ajustar o boost finamente pelo slider
