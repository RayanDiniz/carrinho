<h1 align="center">Carrinho</h1>

<p align="center">Lista de compras inteligente da ZinidTech: simples, rápida e sem internet. App Android e de desktop para Linux e Windows.</p>

## O que faz

- **Entende o que você escreve:** "2 kg de arroz", "leite 6", "café 500 g" ou "3 pacotes de macarrão" viram item, quantidade e unidade.
- **Separa por seção do mercado**, na ordem de um percurso comum: hortifrúti, padaria, carnes, frios e ovos, mercearia, bebidas, congelados, limpeza, higiene, pets e outros. A seção é escolhida sozinha e pode ser trocada.
- **Soma os preços:** com o preço de cada item, mostra o total estimado da lista e quanto já está no carrinho.
- **Marca o que já pegou:** o item vai para "No carrinho" e uma barra mostra o andamento.
- **Concluir compra:** tira da lista o que foi comprado e guarda no histórico (data, itens e total).
- **Lembra o que você compra:** sugere itens enquanto você digita e mostra "Comprar de novo" com os mais comprados, já com unidade, seção e último preço.
- **Repetiu um item?** A quantidade é somada em vez de duplicar.
- **Copiar a lista** como texto, separada por seção, para colar no WhatsApp.
- Apagar, limpar e concluir mostram um aviso com **Desfazer**. Exporta e importa uma cópia (`.json`).
- Tudo fica no aparelho, sem conta e sem internet. Os itens salvos pela versão antiga (Lista de Compras) entram na lista na primeira abertura.

## Baixar o APK de teste

No celular, abra https://github.com/RayanDiniz/carrinho/releases/download/teste/carrinho-teste.apk e instale (o Android pede para permitir apps desta fonte).
O link é sempre o mesmo e traz a versão mais nova da `main`. Cada versão nova instala por cima da anterior, sem perder os dados.
É uma versão de teste, não a da loja.

## Estrutura

```
carrinho/
├── index.html, app.js, style.css    o app
├── categorias.js                    seções do mercado e as palavras de cada uma
├── icone.svg                        ícone usado dentro do app (gerado)
├── design/padrao/                   padrão visual dos apps da ZinidTech (cópia): cores, fonte Inter, componentes
├── design/icones/                   ícones no estilo do pacote (gerar-icones.py)
├── capacitor.config.json            app Android com.rayandiniz.carrinho
├── scripts/copiar-web.mjs           copia o app e o padrão para www/ (usada também pelo site no Netlify)
├── netlify.toml                     o site no Netlify publica a pasta www
├── android/                         projeto Android gerado pelo Capacitor
├── electron/main.cjs                janela do app de desktop (Linux e Windows)
├── build/                           ícones do desktop (icon.png e icon.ico)
├── .github/workflows/               gera o APK e os apps de desktop no GitHub Actions
└── versao-antiga/                   a Lista de Compras de 2022, guardada como estava
```

## Gerar os apps

**Pelo GitHub:** cada push na branch `main` (ou na `apps-zinidtech`) roda dois workflows, que também rodam nas pull requests. Os arquivos ficam em Actions → execução → Artifacts:
- "APK Android (debug)": `carrinho-debug-apk`
- "Apps de desktop (Linux e Windows)": `carrinho-linux` (AppImage e .deb) e `carrinho-windows` (instalador e portátil)

**No seu PC** (Node 24; para o Android também JDK 21 e Android SDK):

```bash
npm install
npm run desktop            # abre o app no PC
npm run android:apk        # APK em android/app/build/outputs/apk/debug/app-debug.apk
npm run desktop:linux      # instaláveis em dist/
npm run desktop:windows
```

**Seções do mercado:** para ensinar uma palavra nova, acrescente em `categorias.js` (sem acento, minúscula; expressões com hífen, como `papel-higienico`).

**Ícones:** veja `design/icones/ESTILO.md`. Depois de mudar um glifo, rode `npm run icones`.

**Padrão visual:** veja `design/padrao/PADRAO-VISUAL.md`. É uma cópia do padrão comum dos apps simples da ZinidTech; mude o padrão em todos os apps juntos.
