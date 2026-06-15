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

O jogo simula um câmbio manual de **6 marchas** com relações reais:

| Marcha | Relação |
|--------|---------|
| 1ª     | 3.8:1   |
| 2ª     | 2.5:1   |
| 3ª     | 1.7:1   |
| 4ª     | 1.25:1  |
| 5ª     | 0.95:1  |
| 6ª     | 0.75:1  |
| Final  | 3.2:1   |

- **RPM**: calculado de `velocidade × relação da marcha × diferencial × 1200`
- **IDLE**: 900 RPM (mínimo)
- **REDLINE**: 6.800 RPM (a partir daqui, aceleração cai 40%)
- **LIMITER**: 8.000 RPM (RPM máximo, sem auto-shift)
- **Shift ótimo**: 6.400 RPM (bônus de 0,02 no shift bonus)

Troque de marcha manualmente com **Espaço / ↑ / W**. Se deixar o RPM passar da REDLINE, você perde potência. O LIMITER (8.000 RPM) é o máximo que o motor atinge — você precisa trocar antes.

O oponente troca automaticamente no shift ótimo com pequena variação aleatória.

### Display da Corrida

Durante a corrida você vê:

- **Conta-giros circular**: mostrador analógico com arco colorido verde (0-50%), amarelo (50-82%), vermelho (82-100%) e agulha indicando o RPM atual. A marcha atual aparece no centro do conta-giros.
- **RPM digital**: valor numérico do RPM abaixo do conta-giros
- **Velocidade**: em km/h à esquerda do conta-giros
- **⚡ TROQUE!**: pisca perto da redline
- **⚠️ REDLINE!**: quando no vermelho extremo
- **Barra de progresso**: sua posição (laranja) vs oponente (azul)

## Modificações

11 categorias de modificações disponíveis na **OFICINA**:

| Categoria | Itens | Efeitos |
|-----------|-------|---------|
| Motor | Stage 1-3, Built | +hp |
| Indução Forçada | Intake, Turbo, Supercharger, Big Turbo | +hp (big turbo/twin: -handling) |
| Escapamento | Cat-back, Turbo-back, Headers | +hp |
| Central (ECU) | Flash, Piggyback, Standalone | +hp, +rpm bonus (requer motor stage 1+) |
| Suspensão | Molas, Coilovers, Air | +handling +visual |
| Rodas & Pneus | Ligas, Forjadas, Slicks | +handling +visual |
| Redução de Peso | Stage 1-3 | -weight +handling |
| Nitro (NOS) | 50hp, 100hp, 200hp | +hp (200hp: -handling) |
| Transmissão | Short Shifter, Flat Shift, Sequencial | +handling, -shift delay (sequencial: gearMult 0.95) |
| Freios | Esportivos, Big Brake, Carbono-Cerâmica | +handling |
| Tuning | Basic, Advanced, Boost by Gear | +hp, +handling (requer ECU Standalone) |

As modificações são representadas **visualmente** no sprite do carro (aerofólio, escape, rebaixamento, body kit, cilindro de NOS, rodas, pinças de freio).

## Economia

- Começa com $15.000 e um Chevette SL
- Vender carro rende **60%** do valor original + **50%** do valor das modificações + bônus por corridas realizadas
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
