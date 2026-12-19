# Padrão visual dos apps simples da ZinidTech

Versão 1, 19/12/2026. Vale para o pacote de ferramentas (calculadora, bloco de notas, tarefas, agenda) no Android, Linux e Windows.
Base: a marca oficial (`RayanDiniz/zinidtech`, `packages/ui/tokens` e `docs/marca`) e o app da calculadora. Este padrão não muda a marca; só diz como ela vira tela de app.

O arquivo `zt-apps.css` traz tudo isto como variáveis (`--zt-*`) e componentes prontos (`.zt-*`). Cada app guarda uma cópia dele e da pasta `fontes/`.

## 1. Paleta

| Cor | Hex | Uso |
|---|---|---|
| Fundo | `#101114` | fundo de toda tela |
| Painel | `#17181D` | cartões, campos, barras |
| Superfície | `#202127` | botões secundários, itens |
| Superfície alta | `#2A2B32` | item tocado ou com o mouse em cima, avisos |
| Borda | `#303139` | contornos finos |
| Branco | `#FFFFFF` | texto principal e desenhos |
| Cinza | `#A1A1AA` | texto de apoio, ícones parados |
| Cinza fraco | `#71717A` | só dicas e placeholders |
| Vermelho ZinidTech | `#E32636` | o destaque: botão principal, item ativo, dia de hoje |
| Vermelho escuro | `#C91D2B` | vermelho pressionado |

Cores de estado (proposta só para os apps, ainda não oficial na marca): sucesso `#22C55E`, alerta `#F59E0B`, erro `#F87171` (diferente do vermelho da marca, para não confundir destaque com erro), informação `#60A5FA`.

Regras de cor:
1. O vermelho é destaque, nunca fundo de tela. No máximo um elemento vermelho forte por área (o botão de criar, o dia de hoje, a tarefa marcada).
2. Texto branco sobre vermelho pode (contraste 4,8:1). Texto vermelho sobre o fundo escuro só em tamanho grande (18 px negrito ou mais) ou em ícones, porque o contraste é 4:1.
3. Só tema escuro por enquanto. Um tema claro fica para depois, se for pedido.

## 2. Tipografia

Inter, que vai junto com o app (funciona sem internet). Pesos: 400 (texto), 600 (rótulos e botões), 700 (títulos).

| Nome | Tamanho | Uso |
|---|---|---|
| xs | 12 px | legendas, etiquetas |
| sm | 14 px | texto de apoio, rótulos em maiúsculas |
| md | 16 px | corpo e campos (mínimo em campos, evita zoom no celular) |
| lg | 20 px | título de item, título da folha |
| xl | 28 px | título da tela |

Títulos de tela terminam com um ponto vermelho, como na marca: `Notas.`, `Tarefas.`, `Agenda.`

## 3. Espaços, raios e toque

- Espaços em múltiplos de 4 px: 4, 8, 12, 16, 24, 32, 48. Margem lateral das telas: 16 px.
- Raios: 8 px (campos), 12 px (cartões e itens), 18 px (botões grandes e teclas), redondo (busca e botões de ícone).
- Todo alvo de toque tem pelo menos 48 x 48 px.
- Respeita a área segura do celular (entalhe e barra de gestos) e quem pede menos movimento no sistema.

## 4. Componentes

| Componente | Classe | Como é |
|---|---|---|
| Barra do topo | `.zt-barra` | título grande à esquerda, botões de ícone à direita |
| Botão principal | `.zt-botao--principal` | vermelho, texto branco, raio 18 |
| Botão secundário | `.zt-botao` | superfície `#202127` |
| Botão de texto | `.zt-botao--texto` | sem fundo, cinza |
| Botão de ícone | `.zt-icone-botao` | 48 px, redondo, ícone de traço 2 px |
| Botão flutuante | `.zt-fab` | vermelho, 60 px, raio 18, canto inferior direito; só um por tela (criar) |
| Campo | `.zt-campo` | painel com borda fina; a borda clareia no foco |
| Busca | `.zt-busca` | campo redondo com lupa |
| Cartão / item | `.zt-cartao` | painel, raio 12; ativo ganha borda vermelha e fundo vermelho bem suave |
| Rótulo de seção | `.zt-rotulo` | 14 px, maiúsculas, cinza |
| Etiqueta | `.zt-etiqueta` | pílula pequena; `--destaque` em vermelho suave |
| Caixa de marcar | `.zt-check` | quadrado de raio 8; marcada fica vermelha com visto branco |
| Estado vazio | `.zt-vazio` | ícone do app, frase curta em branco, dica em cinza |
| Folha | `.zt-folha` | tela que sobe por cima para editar ou criar |
| Aviso com desfazer | `.zt-aviso` | barra escura embaixo, some sozinha; apagar sempre pode ser desfeito |

Ícones dentro dos apps: traço de 2 px, pontas redondas, sem preenchimento, na cor do texto (estilo Lucide/Feather, desenhados à mão no próprio app).

## 5. Comportamento comum

- Tudo funciona sem internet e sem conta. Os dados ficam no aparelho (armazenamento local do app).
- Apagar mostra o aviso com Desfazer em vez de perguntar.
- Salvamento automático: não existe botão Salvar no editor.
- Cada app tem Exportar e Importar (arquivo `.json`) para levar os dados para outro aparelho.
- Janela de desktop: abre em tamanho de celular grande e pode ser maximizada; sem menu.
- Nome do app na loja e na janela: só a função (Notas, Tarefas, Agenda, Calculadora). Pacote Android: `com.rayandiniz.<app>`.

## 6. Ícones dos apps

Seguem `design/icones/ESTILO.md` da calculadora: fundo escuro em degradê (`#1C1D23` para `#101114`), glifo branco de traço 11% com pontas redondas, ocupando 52% do lado, e exatamente um detalhe vermelho.

| App | Glifo | Detalhe vermelho |
|---|---|---|
| Calculadora | + − × = | o sinal de igual |
| Notas | folha com linhas | a última linha, mais curta |
| Tarefas | lista com um visto | o visto |
| Agenda | calendário com argolas | o dia marcado |

O mesmo desenho gera o ícone do app, a tela de abertura do Android, o ícone de Linux e Windows e a ilustração do estado vazio.
