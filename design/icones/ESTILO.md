# Ícones dos apps simples da ZinidTech

Um estilo só para todos os apps do pacote, a partir da marca ZinidTech (fundo escuro, branco e vermelho).
A folha de referência está em `estilo-icones.png`.

## Paleta

| Cor | Hex | Uso |
|---|---|---|
| Fundo | `#101114` | base do ícone e fundo dos apps |
| Fundo alto | `#1C1D23` | topo do degradê do fundo |
| Branco | `#FFFFFF` | traço principal do glifo |
| Vermelho | `#E32636` | o único destaque de cada ícone |
| Cinza | `#A1A1AA` | textos de apoio (fora do ícone) |

## Regras

1. Fundo escuro em degradê vertical (`#1C1D23` em cima, `#101114` embaixo), cantos com raio de 22,5% do lado.
2. Um glifo simples, centralizado, ocupando 52% do lado do ícone.
3. Traço de 11% do glifo, com pontas e cantos redondos. Sem preenchimentos grandes.
4. Tudo em branco, com exatamente um detalhe em vermelho (na calculadora, o sinal de igual).
5. Sem texto, sombra, brilho ou contorno dentro do ícone.
6. No Android, o glifo fica dentro da área segura do ícone adaptativo e tem versão monocromática para o tema do sistema.

## Como fazer o ícone de um app novo

1. Em `gerar-icones.py`, adicione um glifo em `GLIFOS`, desenhado num quadro de 100 x 100 com `linha`, `circulo` e `retangulo`.
2. Marque uma única forma com a cor `V` (vermelho) e o resto com `B` (branco).
3. Rode `python3 design/icones/gerar-icones.py` (precisa do Pillow e da fonte Inter). Saem o SVG, os ícones do Android, o `build/icon.png` e o `build/icon.ico` do desktop, e a folha atualizada.

`notas`, `cronometro` e `tarefas` já estão desenhados como exemplos para os próximos apps.

## Arquivos

- `calculadora.svg`: ícone mestre em vetor.
- `calculadora-1024.png`: ícone grande, para o site.
- `calculadora-play-store-512.png`: ícone de 512 x 512 sem cantos, no formato que a Play Store pede.
