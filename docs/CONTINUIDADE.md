# Continuidade · 16 de dezembro de 2026

## Para retomar no Codex

Abra a pasta `D:\IA\PlumaByte` como raiz de um novo projeto. O Codex encontrará [AGENTS.md](../AGENTS.md) e as instruções de trabalho aqui. Para visualizar o site, abra [website/dist/index.html](../website/dist/index.html). O projeto é autônomo e pode ser usado a partir de outra pasta ou máquina.

## O que Alexandre decidiu

- **PlumaByte** é a marca independente escolhida para distribuir software útil. A intenção inicial é oferecer produtos gratuitos para construir reputação. Ainda não há produto anunciado nesta página.
- O site inicial é uma apresentação visual em inglês. Manter o slogan *Light software. Big impact.* e a interação da pena.
- Entre Aurora e Gold, Alexandre escolheu experimentar a Aurora e considerou a **Aurora Silver** adequada para uma primeira versão. O estudo Gold permanece acessível na [galeria](../experiments/motion/dist/index.html), tecla 5.
- Segundo Alexandre, `plumabyte.com` e `plumabyte.app` foram registrados na Cloudflare. O papel de cada domínio continua em aberto.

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

## Próximo passo sugerido

Conferir a página em um celular físico, em especial toque, pausa e orientação horizontal. Antes de uma eventual publicação, definir qual domínio será o principal e o destino do segundo. Não há hospedagem escolhida nem publicação programada.
