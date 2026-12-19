# Continuidade · 16 de dezembro de 2026

## Para retomar no Codex

Abra a pasta `D:\IA\PlumaByte` como raiz de um novo projeto. O Codex encontrará [AGENTS.md](../AGENTS.md) e as instruções de trabalho aqui. Para visualizar o site, abra [website/dist/index.html](../website/dist/index.html). O projeto é autônomo e pode ser usado a partir de outra pasta ou máquina.

## O que Alexandre decidiu

- **PlumaByte** é a marca independente escolhida para distribuir software útil. A intenção inicial é oferecer produtos gratuitos para construir reputação. Ainda não há produto anunciado nesta página.
- O site inicial é uma apresentação visual em inglês. Manter o slogan *Light software. Big impact.* e a interação da pena.
- Entre Aurora e Gold, Alexandre escolheu experimentar a Aurora e considerou a **Aurora Silver** adequada para uma primeira versão. O estudo Gold permanece acessível na [galeria](../experiments/motion/dist/index.html), tecla 5.
- Segundo Alexandre, `plumabyte.com` e `plumabyte.app` foram registrados na Cloudflare. Os dois domínios servem a mesma página pelo Worker plumabyte.

## Estado da v0.1.0

| Etapa | Situação |
| --- | --- |
| Implementação | Página Silver autônoma, responsiva, com pluma interativa, pausa e controle de tela cheia quando disponível. |
| Verificação visual inicial | Prévia em Chrome com larguras de 320, 390, 760, 768, 1366 e 1920 pixels. A versão sem seletor foi aberta offline. Não houve teste em aparelho físico. |
| Migração | O HTML reconstruído é idêntico ao Silver original por SHA-256. Os quatro testes passaram na pasta nova e em uma cópia limpa do índice Git. Os arquivos das galerias e as capturas foram comparados byte a byte com os originais. |
| Aceite de Alexandre | Direção visual Silver aceita como primeira versão. |
| Publicação | Nenhuma. Git local, branch `main`, sem remoto. Nenhuma mudança de DNS ou hospedagem nesta etapa. |

## Organização e manutenção

[README](../README.md) reúne os comandos. [Marca](../brand/README.md) registra as escolhas de cor e tipografia, o SVG do símbolo e as licenças. [Estudos](../experiments/README.md) explica os cinco conceitos estáticos, as cinco paletas animadas e o comparador. O histórico foi copiado dos protótipos locais, sem vínculos com pastas temporárias.

O site tem seu próprio gerador para que a única saída de `website/dist/` seja a página Silver. Os experimentos ficam fora dessa pasta. As quebras de linha dos originais arquivados foram preservadas no Git. O [roteiro de verificação](VERIFICACAO.md) descreve os testes e o hash inicial.

## Estudo de paletas · 16 de dezembro de 2026

- **Implementado** em [experiments/palettes](../experiments/palettes/index.html). As teclas 1 a 5 alternam Silver, Pearl, Sky, Mist e Twilight sem reiniciar a animação. As três claras compartilham uma pena de contraste reforçado. O estudo reserva espaço para os controles em paisagem. A página principal e os estudos anteriores permanecem intactos.
- **Conferido** no navegador integrado via servidor local, com pausa, botões, teclas, setas e console sem erros. Tamanhos observados de 320 × 568, 390 × 844, 568 × 320, 844 × 390, 954 × 1261 e 1152 × 700. Após ajustar a escala em paisagem, nova conferência em 568 × 320. Simulação em Node de redução de movimento, toque e retomada. Os dois geradores passaram em `--check`, os quatro testes do site passaram e o hash da Silver continua igual ao da v0.1.0.
- **Aceite e publicação** pendentes para as alternativas. A Silver continua como referência. Nada foi publicado.

### Duas opções adicionais

- **Implementado** no mesmo comparador. A tecla 6 abre Ink, com creme `#f6f3e9`, preto `#181816` e vermelho `#e31300` da referência de Alexandre. A tecla 7 abre Gray, com a mesma pena e textos da Pearl sobre fundo cinza claro `#e6e6e6` e iluminação neutra.
- **Conferido** no navegador integrado com a animação pausada em 320 × 568, 844 × 390 e 1120 × 680. Atalhos 6 e 7 funcionais e console sem erros. Os dois geradores passaram em `--check`, os quatro testes passaram e o hash do site foi preservado. Sem teste em aparelho físico, aceite das novas opções ou publicação.

### Ajuste da Gray

Alexandre pediu para substituir o cinza da Gray pelo creme da Ink. A opção 7 mantém o nome Gray, a pena e os textos da Pearl. O fundo e a iluminação agora são compartilhados com a Ink. Conferidos os sete itens, os parâmetros do HTML gerado, a seleção e a cor no navegador integrado, os dois geradores em `--check` e os quatro testes do site. A escolha final continua em aberto. Sem publicação.

### Gray renomeada para Cream

A opção 7 agora se chama Cream. Nome e slogan usam o preto da Ink (`#181816`), com fundo creme da Ink e pena colorida da Pearl. Conferidos o nome e as cores do texto no navegador, os parâmetros da pena no HTML gerado, ambos os geradores em `--check` e os quatro testes do site. A escolha final continua em aberto. Sem publicação.

## Experimento de página inicial com catálogo

- **Implementado** em [experiments/home](../experiments/home/index.html), separado da Silver principal. Cream abre por padrão. As teclas 1, 2 e 3 alternam Cream, Pearl e Silver. O catálogo inclui filtros e demonstrações locais de TidyDrop, FocusTick e HueKit. Os produtos são fictícios e a simulação de download não entrega um instalador.
- **Conferido** no navegador integrado em 1366 × 940, 390 × 844 e 320 × 568. Testados os temas, a pausa, os filtros Windows e Linux, a organização de exemplos, a contagem do temporizador, a geração de tons e o aviso de download simulado. Console sem erros. Após compactar o diálogo, conferido novamente o HueKit em 320 × 568. Os geradores passaram em `--check`, os quatro testes do site passaram e o hash da Silver permaneceu igual. Sem aparelho físico.
- **Aceite e publicação** em aberto. Alexandre pediu o estudo. Nenhum produto, tema definitivo ou plataforma de distribuição foi escolhido. Nada foi publicado.

### Temas escolhidos para a demonstração

Alexandre escolheu Cream como tema claro inicial e Silver como tema escuro. O botão de lua e sol alterna entre os dois, assim como as teclas 1 e 2. Pearl permanece no comparador de sete paletas. A página principal não mudou.

Testada a troca nos dois sentidos no navegador integrado em 390 × 844, sem erros no console. Os três geradores passaram em `--check` e os quatro testes passaram. A prévia temporária na rede local serve apenas a demonstração. O acesso pelo IP local foi conferido no computador, sem teste em aparelho físico nem publicação externa.

### Tema automático e preferência manual

Alexandre confirmou que abriu o catálogo no celular pelo Wi-Fi. Na atualização seguinte, o catálogo passou a acompanhar o tema do sistema até a primeira escolha manual. O navegador guarda a escolha em `plumabyte.home.theme` por origem. Sem armazenamento disponível, a troca vale para a página atual. “Use device theme” no rodapé remove a preferência.

Conferidos os geradores do catálogo e do site e os sete testes com `node --test tests/home-theme.test.mjs tests/site.test.mjs`. No navegador integrado, a escolha de Cream persistiu após recarregar e a volta ao automático restaurou Silver. O endereço da rede local entregou o HTML atualizado. Falta validar esta atualização no celular. Sem publicação externa.

## Primeira publicação · 16 de dezembro de 2026

Alexandre autorizou publicar a página oficial Aurora Silver sem catálogo e reservou a configuração dos domínios para o painel. Foi criado o Worker [plumabyte](https://plumabyte.alexandre-iglesias.workers.dev/) com apenas `website/dist/index.html`. Nenhum domínio personalizado, DNS, plano ou remoto Git foi alterado. A pasta local de cache `.wrangler/` foi ignorada.

O gerador passou em `--check`, os quatro testes do site passaram e o ensaio do Wrangler detectou um arquivo. Publicação manual com Wrangler 4.171.0, `--name plumabyte --assets ./website/dist --compatibility-date 2026-01-01 --no-autoconfig`. Versão `98c7c993-a2f6-44c7-8080-3a2737a2b8fd`. A URL pública retornou HTTP 200 e os mesmos 104797 bytes e SHA-256 da v0.1.0. Uma nova publicação requer novo pedido.

## Página oficial com dois temas · 16 de dezembro de 2026

Alexandre autorizou a atualização e publicação nos dois domínios sem catálogo. Cream e Silver seguem o sistema até a escolha manual. O botão salva a preferência em `plumabyte.theme` por origem quando o armazenamento está disponível. “Use device theme” restaura o modo automático. A escala da pena em paisagem foi ajustada para os três controles.

Os dez testes passaram. No navegador integrado foram conferidos 390 × 844, 568 × 320 e 1152 × 700, incluindo pausa, retomada e troca de tema. A composição final foi conferida em produção em 1024 × 620, com persistência após recarregar e retorno ao sistema.

Publicado pelo Wrangler com versions upload e versions deploy a 100% no Worker plumabyte, versão 856875ff-3942-4315-b240-c848e7373a77. Sem alteração de DNS. [plumabyte.com](https://plumabyte.com/), [plumabyte.app](https://plumabyte.app/) e workers.dev retornaram HTTP 200 e os mesmos bytes do HTML local. SHA-256 446124B5A1FDB47F655B39D4C0DCD7D3D3EDA78FB60E01584129DCF43F177BD2.

## Acervo de identidade visual · 16 de dezembro de 2026

- **Implementado** em [brand/kit](../brand/kit/index.html), com guia em português, galeria offline, 226 itens, mapa visual, fontes e licenças, estúdio local para capturas e inventário SHA-256. Geração e verificação em [brand/tools](../brand/tools/). O ZIP local com 228 arquivos é regenerável e ignorado pelo Git. As curvas da pluma vêm do site em pose fixa. O arranjo dos pixels, as assinaturas combinadas, as variantes em gradiente e as aplicações são propostas.
- **Conferido** com o verificador do kit, leitura dos SVG e XML, dimensões, canais, quadros ICO, integridade do ZIP e dez testes do site. Galeria testada no navegador integrado, incluindo busca, filtros e cores em 375 × 812. Teste local com a captura histórica em vez de um produto real. O estúdio entregou PNG RGB 1080 × 1920 e JPEG 2064 × 2752 sem canal alfa. Hash do HTML oficial inalterado.
- **Aceite e publicação**. As extensões visuais aguardam análise de Alexandre. Nenhum envio às lojas, alteração do site ou publicação. Os recursos móveis ainda precisam ser adaptados a cada produto e validados no Xcode e no Android Studio.

## PlumaByte Design System · 16 de dezembro de 2026

- **Implementado** em [experiments/design-system](../experiments/design-system/index.html). Galeria local bilíngue com 11 cartões, 37 ícones, busca, Cream e Silver. A escolha de tema e idioma fica separada do site. O HTML dos exemplos usa o CSS disponível no menu. As interações de demonstração ficam em `showcase.js`.
- **Geração**. Edite `page.html`, `system.css`, `gallery.css`, `icons.json` e `showcase.js` nessa pasta. Execute `node experiments/design-system/build.mjs` na raiz. Use `--check` para comparar sem gravar. A geração incorpora a fonte, a licença e as plumas do acervo.
- **Conferido** no navegador integrado com os dois temas, idiomas, busca, diálogo de criação e prévia de HTML, incluindo larguras simuladas de 320 e 390 px. Teste automatizado em `tests/design-system.test.mjs`. SHA-256 da página oficial preservado.
- **Aceite e publicação**. A proposta aguarda avaliação de Alexandre. Sem publicação ou alteração do site. Próximo passo para a galeria é validar os componentes no primeiro produto escolhido.

## Fundo Coal · 16 de dezembro de 2026

- **Implementado** em [experiments/coal](../experiments/coal/index.html). Coal é um nome provisório para a Silver com o fundo do layout Comanda do Rachaí (#141311) e sem iluminação azul e violeta. A prévia abre em Coal e não grava preferências. O seletor compara os fundos escuros sem reiniciar a pluma.
- **Conferido** no navegador integrado em 390 × 844 e 1080 × 620, com comparação pausada, troca para Cream, retorno e retomada do movimento. Sem erros no console.
- **Aceite e publicação**. Aguardando avaliação de Alexandre antes de considerar o fundo no Design System. Nenhuma publicação. Site, galeria de componentes e Rachaí preservados.

### Ajuste do Coal

Alexandre achou o fundo original escuro demais. A prévia agora usa o marrom #292521 das superfícies secundárias do Rachaí. Conferidos o gerador com `--check` e o novo fundo no navegador. Aguardando avaliação da cor, sem publicação.

### Coal Aurora

A comparação abre em Coal Aurora (3), com base #292521, halo quente, luzes cobre e âmbar e pontos dourados. Coal (1) e Silver (2) permanecem disponíveis. Conferidos os atalhos com a animação pausada, a retomada, o layout em 320 × 568 e 1000 × 615, os geradores em `--check` e os 11 testes. Aguardando escolha de Alexandre antes de adaptar o Design System. Sem publicação.

### Base original na Coal Aurora

Por pedido de Alexandre, somente a Coal Aurora voltou ao fundo #141311 do Rachaí, preservando a iluminação quente. Coal segue em #292521. Cor conferida no navegador, geradores e 11 testes aprovados. Aguardando avaliação, sem publicação.

### Dark Gray

Dark Gray (#252525) substitui Coal na tecla 1 e abre por padrão. Silver e Coal Aurora permanecem iguais. Conferidos a cor e o seletor no navegador, os geradores e os 11 testes. Aguardando avaliação, sem publicação.

Dark Gray agora usa a aurora animada em tons neutros sobre #252525, com pontos prateados. Conferidos a prévia no navegador, os geradores e os 11 testes. Aguarda avaliação, sem publicação.

### Paleta interativa de fundos escuros

O comparador local incorpora os arquivos picker.html, picker.css e picker.js. Permite ajustar a base de cada aurora com amostras, cor livre, HEX e brilho. A chave local plumabyte.coal.palette.v1 guarda as escolhas por versão. Conferidos no navegador o HEX, amostras, pausa, brilho, persistência, restauração e o painel compacto em 375 × 760. Aguardando escolha de Alexandre. Sem publicação ou mudança no site e no Design System.

### Dark Gray em cinza-petróleo

A base da Dark Gray passou para #394446, com nome e slogan em #DEE2E3 e a mesma aurora prateada. Na primeira abertura após a mudança, o comparador aplica a nova base e mantém as cores salvas de Silver e Coal Aurora. Conferidos os valores no navegador, os geradores e os 11 testes. Aguardando avaliação local, sem publicação.

### Petrol no Design System

Terceiro tema experimental na galeria e no CSS exportável, com fundo #394446, texto #DEE2E3, cartões #303B3D e destaque proposto #9FE2DC. Cream e Silver preservados. Petrol é o padrão sem preferência salva. Conferidas as três combinações no navegador, a persistência e o cabeçalho de 320 a 1160 px. Aguarda avaliação de Alexandre. Site oficial inalterado, sem publicação.

### Controle da Aurora

No comparador local, o botão Aurora e a tecla A alternam entre fundo iluminado e cor uniforme nas três opções escuras, sem interferir na pausa da pluma. Conferidos botão e atalho em 320 × 568, geradores e 11 testes. Aguardando avaliação. Sem publicação.

### Cream com texto em cinza-petróleo

Na galeria e no CSS exportável, a Cream usa #394446 nos textos e na barra de progresso. Os botões receberam fundos claros para manter o contraste. Avisos mantêm cores de estado nos ícones e fundos. Conferidos os estilos calculados no navegador, os geradores e os 11 testes. Aguardando avaliação. Silver, Petrol e site oficial preservados, sem publicação.

### Botões da Cream

No cartão Buttons, Create usa #394446, Save #5A6667 e Delete #B62A41, todos com texto branco. As cores renderizadas foram conferidas no navegador. O restante da galeria permanece igual. Aguardando avaliação local, sem publicação.

No mesmo cartão da Cream, Details recebeu fundo #DFE6E5 com texto e seta #394446. Disabled recebeu fundo #394446 e texto branco, com opacidade de 42% no botão inteiro. Conferidos os estilos dos oito botões no navegador e os 11 testes. Sem publicação.

### Legibilidade e fundos dos botões

Na galeria, Cream usa texto #121212 e mantém o progresso #394446. Os botões de ação agora têm fundos consistentes também fora do cartão Buttons. Em Petrol, Details usa fundo #254849 e texto #9FE2DC. Os botões de contorno de ambos os temas ganharam fundo suave. Estilos conferidos no navegador e 11 testes aprovados. Aguardando avaliação, sem publicação.

### Catálogo fictício com Cream e Petrol

- **Implementado** em [experiments/home](../experiments/home/index.html). O gerador incorpora o CSS do Design System, com cartões, botões, filtro e diálogo. O modo escuro e a preferência anterior por Silver usam Petrol. Mantidos o modo automático e os atalhos 1 e 2. A [versão anterior](../experiments/home/cream-silver.html) ficou arquivada.
- **Conferido** no navegador integrado em 1200 × 870, 390 × 844 e 320 × 568. Verificados os temas, preferência após recarga, retorno ao automático, filtros, ordenação simulada, contagem regressiva, tons do HueKit e download simulado. Sem teste em celular físico.
- **Aceite e publicação**. Aguardando avaliação visual de Alexandre. Nenhuma publicação ou alteração no site oficial.

## Prévia oficial sem Aurora

- **Implementado localmente** em [website/dist/index.html](../website/dist/index.html). Cream (#F6F3E9 / #121212) e Petrol (#394446 / #DEE2E3) com fundo uniforme, sem catálogo. O canvas transparente mantém a animação da pluma e seus pixels. A preferência Silver anterior abre Petrol. O comparador de auroras usa a [base anterior congelada](../experiments/coal/cream-silver.html).
- **Conferido** com 13 testes, geradores e navegador integrado em 1080 × 625 e 390 × 844. Verificados os temas, pausa, interação, persistência ao recarregar e retorno ao modo automático. Sem teste em aparelho físico.
- **Aceite e publicação**. Aguardando avaliação de Alexandre. Sem commit, mesclagem ou deploy. A publicação existente continua em Cream e Silver.

## Publicação de Cream e Petrol · 16 de dezembro de 2026

- **Aceite**. Alexandre aprovou a página sem Aurora nem catálogo e autorizou o commit, a mesclagem e a publicação nos dois domínios.
- **Git local**. Acervo e estudos em 1754e9a, site em 6f9fe80, integração de codex/cream-petrol em main no merge d845642. Sem remoto configurado.
- **Publicado**. Wrangler 4.171.0, versions upload e versions deploy a 100% no Worker plumabyte, versão 4104562b-cd1c-4490-ac57-e74336d25f57. Apenas website/dist/index.html foi enviado, sem alteração de DNS ou rotas. Versão anterior 856875ff-3942-4315-b240-c848e7373a77.
- **Conferido**. 13 testes, verificações dos geradores e do acervo. Prévia e workers.dev retornaram HTTP 200 e o SHA-256 local DF9AFA418BEFED9BAC3646A5D92118DC7CB637EEBA78F4DEDAA2E74506085A56. Os dois domínios responderam HTTP 200. O HTML corresponde ao arquivo aprovado exceto pela inclusão de 367 bytes do beacon Cloudflare Insights em cada domínio.

## Repositório privado no GitHub

Alexandre autorizou a publicação privada. O remoto `origin` aponta para [airodrigues/PlumaByte](https://github.com/airodrigues/PlumaByte). A visibilidade privada foi confirmada antes do envio. A pasta `/Apps/`, incluindo Zerup, fica fora do Git da PlumaByte. A regra foi conferida com `git check-ignore` e o histórico da main não contém essa pasta. O deploy no Workers continua independente.

## 17/12/2026 · Referência visual do Rachaí

- **Implementado** — [Galeria independente](../experiments/rachai/index.html) em português com temas Claro e Escuro, dados fictícios, paleta copiável, componentes e ícones. O HTML inclui DM Sans, ilustrações e licenças. A preferência usa a chave local `rachai.design.tema`.
- **Origem** — Cópia local dos estilos do layout Comanda Brasileira Contemporânea v2 de `D:/IA/SplitWise/rachai/src/app/styles` e trechos dos estilos compartilhados em `experiments/rachai/comanda.css`. A composição da galeria e as simulações são próprias. O gerador independe do projeto de origem.
- **Conferido** — HTML offline no Chrome em 320, 390, 870 e 1200 px, troca e persistência do tema, acertos e modal. Verificações dos geradores da galeria e do site com `--check` e 13 testes do repositório.
- **Aceite e publicação** — Aguarda avaliação de Alexandre. Sem publicação. Site, Design System da PlumaByte, Rachaí e Zerup preservados. Próximo passo é decidir quais elementos adotar no Zerup.

## 17/12/2026 · PlumaByte Design System v2

- **Implementado** — A [v2](../experiments/design-system/index.html) é a referência atual para apps. Preserva 11 cartões e 37 ícones da PlumaByte, usa DM Sans do estudo Rachaí, abas e botões arredondados e paletas de dados. Aplique a classe `pb` e `data-theme="Light"` ou `data-theme="Dark"`. A galeria segue o aparelho até a primeira escolha e guarda preferências em `pb.ui.v2.*`.
- **Histórico** — A [v1](../experiments/design-system-v1/index.html) preserva Cream, Silver e Petrol. A demonstração com catálogo importa seu CSS. O site oficial e os apps permanecem inalterados.
- **Conferido** — 14 testes, geradores das duas versões, Rachaí, catálogo e site com `--check`. Chrome offline em 320, 360, 390, 870 e 1200 px, troca de tema, idioma, persistência e diálogo de código.
- **Aceite e publicação** — Alexandre solicitou a substituição local. A revisão visual da v2 está pendente. Sem publicação.

## PlumaByte Motion · estudo local

- **Implementado** — [Abertura independente](../experiments/plumabyte-motion/index.html) em Cream e Petrol. A sequência de 12 segundos liga os pixels à formação da pluma, apresenta o slogan em duas partes e forma o nome com o rastro da pena. Ao final o controle volta ao desenho interativo do site. O Canvas 2D projeta a geometria da pluma com profundidade, sem vídeo, som, CDN ou dependências novas.
- **Operação** — Os arquivos `sequence.js`, `stage.html` e `motion.css` ficam em `experiments/plumabyte-motion/`. O gerador confere os pontos de integração com a página oficial. A galeria anterior em `experiments/motion/` permanece separada.
- **Conferido** — 14 testes e verificações dos geradores. Chrome em 320×568, 390×844, 700×700, 844×390, 1080×650 e 1440×900, com prévias em arquivo local e servidor local. Testados reprodução, pausa, busca na linha do tempo, troca de tema, preferência salva, repetição, pulo, redução de movimento e clique na pluma ao final. Sem teste em celular físico.
- **Aceite e publicação** — Aguarda avaliação de Alexandre nos dois temas. Sem publicação nem alteração na página oficial.

## PlumaByte Motion · mais duas aberturas

- **Implementado** — [Drift](../experiments/plumabyte-motion/index.html#drift) abre por padrão no estudo. A pena cai durante 6,55 s, toca o fundo e revela a assinatura até 9 s. Em [Signature](../experiments/plumabyte-motion/index.html#signature) a ponta percorre uma caligrafia vetorial original antes de voltar à posição interativa em 11 s. Os dois movimentos estão em `flights.js`. Pixels preserva a primeira sequência de 12 s, inclusive nos links antigos `#cream` e `#petrol`.
- **Conferido** — Reprodução das duas versões no Chrome, seletor, troca de tema, pausa, linha do tempo, pulo, repetição, redução de movimento e clique na pluma ao terminar. Revisão visual em janelas de desktop e celular simuladas. Sem teste em aparelho físico.
- **Aceite e publicação** — Aguardando escolha de Alexandre. Nenhuma mudança no site oficial ou publicação.

## PlumaByte Motion · segunda rodada

- **Implementado** — [Origami](../experiments/plumabyte-motion/index.html#origami) (10 s), [Eclipse](../experiments/plumabyte-motion/index.html#eclipse) (11 s) e [Bounce](../experiments/plumabyte-motion/index.html#bounce) (9 s) em `trio.js`. [A sessão contínua](../experiments/plumabyte-motion/index.html#trio) intercala 1,7 s de interação entre as novas aberturas. Esc ou Skip encerra a sequência. As três anteriores continuam disponíveis. Drift segue como abertura padrão do estudo.
- **Conferido** — No Chrome, sessão contínua completa em Petrol, controles das seis versões no HTML offline, troca de tema, redução de movimento e interação final. Revisão visual em 840×510 e 375×806 simulados. Geradores do site e do estudo conferidos, 14 testes do repositório passaram. O SHA-256 da página oficial permaneceu igual. Sem teste em celular físico.
- **Aceite e publicação** — Aguardando avaliação de Alexandre. Experimento local, sem publicação.

## PlumaByte Motion · The Gift

- **Implementado** — [The Gift](../experiments/plumabyte-motion/index.html#gift) é a sétima abertura do comparador. O beija-flor de Origami solta a pena da cauda aos 3,68 s e segue voando. A pena ganha tamanho, toca o fundo aos 9,55 s e assume a interação ao completar os 12 s. O estudo compartilha o movimento de pouso de Drift.
- **Conferido** — Chrome em Cream e Petrol, com reprodução completa em Petrol, pausa, navegação pela linha do tempo, troca de tema, seletor, repetição, pulo, clique na pluma e redução de movimento. Revisão visual em 840×510 e 390×844 simulados. Sem teste em celular físico.
- **Aceite e publicação** — Aguardando avaliação de Alexandre. Experimento local, sem publicação. Drift continua como padrão do estudo.

## Drift oficial · 19/12/2026

- **Aceite e implementação** — Alexandre aprovou Drift no celular. Commit 6ba1ec5 na main. A abertura de 9 s toca na primeira visita por domínio, com Replay, Skip, pausa, linha do tempo e redução de movimento. Cream e Petrol seguem o aparelho e mantêm a preferência manual. Sem seletor de animações ou catálogo.
- **Conferido** — 15 testes passaram. Chrome local em 390×844 e 1280×768, com pausa, busca, tema salvo, retorno ao automático, interação, pulo, repetição e movimento reduzido.
- **Publicado** — Worker plumabyte a 100% na versão 461a3e1a-592b-42d8-9f6c-299b175ea2c2. Anterior 4104562b-cd1c-4490-ac57-e74336d25f57. Apenas website/dist/index.html. Prévia e workers.dev iguais ao HTML gerado. Os dois domínios responderam HTTP 200 com a Drift e a única diferença foi o script do Cloudflare Insights (367 bytes). Próxima conferência em aparelho físico na produção.

## Botão de tema da Drift

- **Implementado e aprovado** — O botão mostra o destino da troca, Light em Petrol e Dark em Cream. As preferências salvas continuam válidas. Em telas estreitas permanece apenas o ícone.
- **Conferido** — Gerador atualizado, 15 testes passaram. Chrome em 1280 e 390 px com ícone, dica e nome acessível coerentes nos dois temas.
- **Publicado** — Commit 8cbade6 na main, Worker plumabyte a 100% na versão 3705ee16-1899-42ab-b055-d3a05118e7bc. Verificados HTTP 200 e alternância Light → Dark → Light no Chrome em plumabyte.com e plumabyte.app. O HTML confere com o local, exceto pelo beacon do Cloudflare Insights.

## Acervo de experimentos no GitHub privado

- Alexandre autorizou versionar os estudos pendentes na main, incluindo o Design System v2, a v1 preservada, a referência do Rachaí e as sete animações do PlumaByte Motion. A pasta Apps continua ignorada e os anexos da conversa ficam fora do envio.
- Os geradores dos estudos e os 15 testes passaram. Não houve alteração em website. O último deploy verificado antes do envio servia apenas website/dist/index.html. Nos dois domínios a raiz retornou 200 e as páginas de Design System e Motion retornaram 404.
- A integração automática com o Workers depende da configuração no painel. Manter website/dist como único diretório de arquivos públicos.

## Preparação do Workers Builds

- **Implementado** — Alexandre autorizou preparar a integração e enviar a configuração para a main. O arquivo `wrangler.jsonc` na raiz aponta para o Worker existente `plumabyte`, com data de compatibilidade `2026-01-01` e arquivos estáticos em `./website/dist`. O README registra os comandos do painel.
- **Conferido** — Build executado a partir da raiz sem mudar o HTML, gerador em modo de verificação, 15 testes aprovados e simulação com Wrangler 4.176.0. Apenas `index.html` foi identificado para envio. Verificada a disponibilidade de `wrangler preview` sem criar prévia.
- **Conexão** — Alexandre conectou `airodrigues/PlumaByte` ao Worker `plumabyte`. O painel confirmou builds habilitados na `main`, com `node website/build.mjs` e `npx wrangler deploy` na raiz do repositório.
- **Validação** — Este commit de documentação dispara o primeiro build automático sem alterar o site. Conferir o resultado no GitHub, a versão ativa no Workers e o HTML servido por `plumabyte.com` e `plumabyte.app`.

## Próximo passo sugerido

Avaliar a v2 no celular antes de migrar algum app. O catálogo fictício e o Design System permanecem fora do site público.
