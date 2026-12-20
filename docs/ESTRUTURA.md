# Estrutura do repositório

O Carrinho é um app web feito com HTML, CSS e JavaScript puro. Esse mesmo código vira o site, o app Android e os apps de desktop.
Cada plataforma tem a sua pasta, e o que é comum fica em `web/`. É o mesmo modelo da Calculadora e dos outros apps simples da ZinidTech.

```
carrinho/
├── web/                         Base de tudo: o site e o conteúdo dos apps
│   ├── index.html               tela da lista e folha de editar item
│   ├── css/zt-apps.css          padrão visual dos apps ZinidTech (cores, fonte, componentes)
│   ├── css/style.css            o que é só do Carrinho
│   ├── js/zt-comum.js           funções comuns dos apps (dados no aparelho, avisos, exportar e importar)
│   ├── js/categorias.js         seções do mercado e as palavras de cada uma
│   ├── js/texto.js              entende "2 kg de arroz", escolhe a seção e confere os dados (sem tela, testado)
│   ├── js/app.js                tela, lista, carrinho, histórico e sugestões
│   ├── fontes/                  fonte Inter (vai junto, funciona sem internet) e a licença dela
│   ├── icone.svg                ícone da aba do navegador
│   └── politica-de-privacidade.html
├── android/                     App Android (projeto nativo do Capacitor)
├── desktop/                     Apps de desktop (Electron)
│   ├── electron/main.cjs        janela do app, comum a Linux e Windows
│   ├── linux/icon.png           recurso só do Linux (AppImage e .deb)
│   └── windows/icon.ico         recurso só do Windows (instalador e portátil)
├── play-store/                  Textos, ícone, destaque e capturas da página da Play Store
├── design/icones/               Ícone do Carrinho e o script que gera todos os tamanhos
├── tests/                       Testes do texto e da conferência dos dados (npm test)
├── docs/                        Esta documentação
├── versao-antiga/               A Lista de Compras de 2022, guardada como estava
├── .github/workflows/           Builds, APK de teste, AAB da loja e versões oficiais
├── capacitor.config.json        Configuração do app Android (lê a pasta web/)
├── netlify.toml                 Publica só a pasta web/ no site e define os cabeçalhos de segurança
└── package.json                 Comandos (npm run ...) e configuração do empacotamento do desktop
```

## Como cada plataforma usa a pasta web/

| Plataforma | Como funciona | Comando |
|---|---|---|
| Site | A Netlify publica `web/` (ver `netlify.toml`), em carrinho-zinidtech.netlify.app | automático a cada push na `main` |
| Android | O Capacitor copia `web/` para dentro do app | `npm run android:sync` e `npm run android:apk` |
| Linux | O Electron abre `web/index.html` numa janela | `npm run desktop` e `npm run desktop:linux` |
| Windows | O mesmo app do Electron, empacotado para Windows | `npm run desktop:windows` |

## Workflows

| Workflow | Quando roda | O que faz |
|---|---|---|
| APK Android (debug) | push na `main` e PRs | testes, APK de debug e conferência da assinatura da loja; na `main` cria a pré-release de teste `teste-N` |
| Apps de desktop | push na `main` e PRs | gera AppImage, .deb, instalador e portátil |
| AAB para a Play Store | quando você manda | AAB assinado para enviar ao Play Console |
| Versão oficial (downloads) | quando você manda | cria a versão `vX.Y.Z` em Releases com os instaláveis das três plataformas |

## Dados

Tudo fica no armazenamento do próprio app (`localStorage`, chave `zt-carrinho`): os itens da lista, o histórico do que já foi comprado
(usado nas sugestões) e o resumo das últimas 50 compras. Na primeira abertura, os itens salvos pela versão antiga (chave `list`) entram na lista.
Exportar e importar usam um arquivo `.json` com o mesmo formato.

## Decisões

- **Sem framework nem etapa de build no site.** HTML, CSS e JS puros abrem em qualquer lugar e não precisam de compilação.
- **Uma pasta `web/` para todos.** O Capacitor e o Electron leem a mesma pasta, então uma mudança no site chega aos apps sem cópia manual.
- **Regras de texto separadas da tela.** `texto.js` não mexe na página, por isso dá para testar no Node (`npm test`).
- **Scripts clássicos, sem módulos.** Os apps abrem a página como arquivo local, e módulos JavaScript não carregam assim em todos os ambientes.
- **Padrão visual dentro do app.** `zt-apps.css`, `zt-comum.js` e a fonte são cópias do padrão comum dos apps ZinidTech; o padrão completo fica guardado fora deste repositório.
- **Linux e Windows dividem o código do Electron.** O que muda entre eles é só o empacotamento e o ícone.
- **Nomes fixos nos instaláveis.** Cada versão oficial usa os mesmos nomes de arquivo, então o link de "baixar a última versão" no README nunca muda.

Veja também `SEGURANCA.md`, `VERSOES.md` e `PLAY-STORE.md`.
