<p align="center">
  <img src="design/icones/carrinho-1024.png" alt="Ícone do Carrinho" width="128">
</p>

<h1 align="center">Carrinho</h1>

<p align="center">
  Lista de compras inteligente da <b>ZinidTech</b>.<br>
  Funciona no navegador, no Android, no Linux e no Windows, sem anúncios e sem coletar dados.
</p>

<p align="center">
  <a href="https://carrinho-zinidtech.netlify.app"><img src="https://img.shields.io/badge/Web-abrir%20no%20navegador-e32636?style=flat-square&logo=googlechrome&logoColor=white" alt="Web"></a>
  <a href="https://github.com/RayanDiniz/carrinho/releases/download/teste-atual/Carrinho-Android-teste.apk"><img src="https://img.shields.io/badge/Android-baixar%20APK-101114?style=flat-square&logo=android&logoColor=3DDC84" alt="Android"></a>
  <a href="https://github.com/RayanDiniz/carrinho/releases/latest/download/Carrinho-Windows-Instalador.exe"><img src="https://img.shields.io/badge/Windows-baixar-101114?style=flat-square&logo=windows&logoColor=white" alt="Windows"></a>
  <a href="https://github.com/RayanDiniz/carrinho/releases/latest/download/Carrinho-Linux.AppImage"><img src="https://img.shields.io/badge/Linux-baixar-101114?style=flat-square&logo=linux&logoColor=white" alt="Linux"></a>
</p>

<p align="center">
  <img src="play-store/captura-1-lista.png" alt="Carrinho com a lista separada por seção do mercado" width="260">
</p>

## Baixar

A versão mais nova de cada plataforma está em **[Releases → Latest](https://github.com/RayanDiniz/carrinho/releases/latest)**,
e as versões antigas continuam na **[lista de versões](https://github.com/RayanDiniz/carrinho/releases)**.

| Plataforma | Download |
|---|---|
| 🌐 Web | [carrinho-zinidtech.netlify.app](https://carrinho-zinidtech.netlify.app) |
| 🤖 Android | [APK de teste mais novo](https://github.com/RayanDiniz/carrinho/releases/download/teste-atual/Carrinho-Android-teste.apk) |
| 🪟 Windows | [Instalador](https://github.com/RayanDiniz/carrinho/releases/latest/download/Carrinho-Windows-Instalador.exe) · [Portátil, sem instalar](https://github.com/RayanDiniz/carrinho/releases/latest/download/Carrinho-Windows-Portatil.exe) |
| 🐧 Linux | [AppImage](https://github.com/RayanDiniz/carrinho/releases/latest/download/Carrinho-Linux.AppImage) · [.deb (Debian, Ubuntu, Mint)](https://github.com/RayanDiniz/carrinho/releases/latest/download/Carrinho-Linux.deb) |

O APK do Android é sempre o teste mais novo da `main` (atualizado a cada mudança, sem precisar lançar versão).
Os instaláveis de Windows e Linux saem na versão oficial mais nova; veja [docs/VERSOES.md](docs/VERSOES.md).

No Android, permita instalar apps desta fonte quando o celular pedir. No Windows, se aparecer o aviso do SmartScreen,
clique em **Mais informações** e depois em **Executar assim mesmo**.

## Recursos

- Entende o que você escreve: "2 kg de arroz", "leite 6" ou "café 500 g" viram item, quantidade e unidade.
- Separa por seção do mercado, na ordem de um percurso comum; a seção pode ser trocada.
- Soma os preços: total estimado da lista e quanto já está no carrinho.
- Marque o que já pegou; ao concluir a compra, o histórico fica guardado.
- Sugere o que comprar de novo, já com unidade, seção e último preço. Item repetido soma a quantidade.
- Copia a lista como texto, separada por seção, para colar no WhatsApp.
- Apagar, limpar e concluir mostram um aviso com Desfazer. Exporta e importa uma cópia (`.json`).
- Funciona sem internet. Sem anúncios, sem conta e sem coleta de dados ([política de privacidade](https://carrinho-zinidtech.netlify.app/politica-de-privacidade.html)).

## Estrutura

```
web/            o app em HTML, CSS e JavaScript: o site e a base de todas as plataformas
android/        app Android (Capacitor)
desktop/        apps de desktop (Electron): electron/ comum, linux/ e windows/ com os recursos de cada um
play-store/     textos e imagens da página da Play Store
design/icones/  ícone do Carrinho e o gerador de todos os tamanhos
tests/          testes do texto e da conferência dos dados
docs/           documentação
versao-antiga/  a Lista de Compras de 2022, guardada como estava
```

Detalhes em [docs/ESTRUTURA.md](docs/ESTRUTURA.md).

## Desenvolvimento

Precisa do Node 24. O Android pede também o JDK 21 e o Android SDK.

```bash
npm install
npm test                 # testes do texto e da conferência dos dados
npm run desktop          # abre o app de desktop
npm run desktop:linux    # gera AppImage e .deb em dist/
npm run desktop:windows  # gera o instalador e o portátil em dist/
npm run android:apk      # gera o APK de debug
```

Para ver o site, basta abrir `web/index.html` no navegador.

## Documentação

- [Estrutura e decisões](docs/ESTRUTURA.md)
- [Análise de segurança](docs/SEGURANCA.md)
- [Versões oficiais e downloads](docs/VERSOES.md)
- [Publicar na Play Store](docs/PLAY-STORE.md)
- [Ícone e estilo](design/icones/ESTILO.md)

## Ajude o projeto

Para apoiar o trabalho, você pode enviar um Pix pelo link https://livepix.gg/rayandiniz
