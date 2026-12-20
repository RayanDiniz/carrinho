# Análise de segurança

Revisão feita em 20/12/2026, na reorganização do repositório no modelo da Calculadora. O Carrinho não tem conta, servidor nem internet:
o risco real é pequeno, mas o código segue as boas práticas para web, Android e desktop.

## O que foi encontrado e corrigido

| Ponto | Antes | Agora |
|---|---|---|
| Política de segurança de conteúdo (CSP) | Nenhuma. | CSP na página e nos cabeçalhos do site: só scripts, estilos e fontes do próprio app, sem conexões externas, sem ser aberto dentro de outro site. |
| Dados lidos do aparelho e de arquivos importados | Usados quase como vieram. | `web/js/texto.js` confere cada campo: tipos errados são corrigidos ou descartados, ids estranhos são trocados e textos longos são cortados. Testado em `tests/`. |
| Texto na tela | Montado com HTML, já escapando os textos do usuário. | Continua escapando todo texto do usuário (`ZT.escapar`) e os ids vêm só da conferência acima, que aceita apenas letras e números. |
| O que o site publicava | A Netlify rodava um script que copiava o app para `www/`. | `netlify.toml` publica só `web/`, sem etapa de build. |
| Cabeçalhos do site | Nenhum. | `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` e `frame-ancestors 'none'`. |
| App de desktop (Electron) | Padrões do Electron, sem dizer isso no código. | `contextIsolation`, `sandbox` e `nodeIntegration: false` explícitos; a janela não navega nem abre outras janelas; pedidos de câmera, microfone e afins são negados. |
| Pacotes dentro do app de desktop | O Capacitor ia junto no app de desktop sem necessidade. | Todos os pacotes são só de desenvolvimento; o app empacotado leva apenas `web/` e `desktop/electron/`. |
| Chave do APK de teste | Uma chave fixa de teste, com senha pública, ficava no repositório. Qualquer pessoa podia assinar um APK que instalasse por cima do app de teste. | A chave saiu do repositório. O APK de teste usa a chave de debug da máquina de build, e a versão de loja usa só a chave de envio guardada nos secrets. |
| Workflows do GitHub | Permissões padrão. | Permissão só de leitura por padrão; escrita só onde cria releases. O número da versão é conferido antes de usar. |

## O que continua igual, e por quê

- **Permissão de internet no Android.** Vem do modelo do Capacitor. O app não faz nenhuma conexão, e a CSP (`connect-src 'none'`) bloqueia qualquer uma.
- **Copiar a lista.** Usa a área de transferência só quando você toca no botão; o texto vai só para onde você colar.
- **Alertas do Dependabot em ferramentas de build.** Ficam em pacotes do electron-builder e do Capacitor CLI, que não vão dentro de nenhum app. Os pacotes que vão para produção têm 0 alertas (`npm audit --omit=dev`).
- **Executável do Windows sem assinatura de código.** O Windows mostra o aviso do SmartScreen. Para tirar o aviso é preciso um certificado de assinatura de código, que é pago.
- **APK de teste não atualiza por cima do anterior.** Sem a chave fixa de teste, cada APK de teste sai com outra assinatura; para trocar de um teste para outro, desinstale antes.
  As versões oficiais assinadas com a chave de envio atualizam normalmente.

## Chave da Play Store

A chave de envio nunca fica no repositório. Ela entra só pelos secrets do GitHub, é montada num arquivo temporário durante o build e apagada no fim.
O build das PRs testa a assinatura com uma chave descartável criada na hora.
