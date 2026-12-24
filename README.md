# ![PlumaByte](./.github/capa.jpg)

<p align="center">
  <a href="https://plumabyte.com/"><img src="./.github/botao.svg" alt="Visitar o site" width="168"></a>
</p>

A pluma da PlumaByte reage ao ponteiro e se desfaz em partículas ao toque. A página acompanha o tema do dispositivo e respeita a preferência por menos movimento.

[Visitar o site](https://plumabyte.com/) · [Identidade visual](brand/README.md) · [Galeria de estudos](experiments/README.md)

## Da ilustração à página

A versão Cream e Petrol combina o [layout em HTML e CSS](website/page.html) com a [pluma em Canvas 2D](website/feather.js). O [gerador](website/build.mjs) reúne os scripts, as fontes e as licenças em um único HTML que abre offline.

O [Worker](wrangler.jsonc) serve apenas os arquivos em `website/dist` nos domínios [plumabyte.com](https://plumabyte.com/) e [plumabyte.app](https://plumabyte.app/). Os estudos de design ficam em [experiments](experiments/).

## Abrir agora

[Design System v2](experiments/design-system/index.html) · [Versão anterior](experiments/design-system-v1/index.html) · [Referência do Rachaí](experiments/rachai/index.html)

No Windows, abra [website/dist/index.html](website/dist/index.html) no navegador. Também é possível executar na raiz do repositório, pelo PowerShell,

```powershell
Start-Process .\website\dist\index.html
```

A página acompanha o tema do aparelho. O botão de lua e sol salva a escolha no navegador por domínio. Use “Use device theme” no rodapé para retomar o modo automático. Veja [theme.js](website/theme.js).

Mova o ponteiro sobre a pena e o nome. Clique ou toque para dispersar os pixels. Os controles superiores permitem pausar e, em navegadores compatíveis, entrar em tela cheia. O site respeita a preferência do sistema por menos movimento.

![Aurora Silver em tela ampla, com seletor da prévia de comparação](brand/previews/silver.png)

A captura acima é do comparador histórico com Aurora. O seletor no rodapé só aparece no estudo.

A abertura [Drift](website/drift.js) dura nove segundos e toca na primeira visita em cada domínio. Use Replay para repetir e Skip para pular. Quem prefere movimento reduzido entra direto na assinatura estática.

## Trabalhar no site

Edite [website/page.html](website/page.html) e [website/feather.js](website/feather.js). O primeiro contém o HTML e o CSS. O segundo desenha a pena em Canvas 2D transparente sobre o fundo uniforme do CSS e controla a interação. Para gerar e testar, use Node.js com suporte a `node --test`. A montagem foi verificada no Node.js 26.13.0 e usa apenas módulos nativos.

```powershell
node website/build.mjs
node --test tests/*.test.mjs
git status --short
```

O [gerador](website/build.mjs) incorpora código, fontes e licenças em um único HTML. Inclua o `website/dist/index.html` atualizado no mesmo commit dos fontes. Para detectar diferenças sem escrever arquivos, use `node website/build.mjs --check`. O navegador abre o HTML já pronto sem Node.js, servidor ou instalação de pacotes.

## Integração com Workers Builds

Conecte o repositório ao Worker existente. Use a raiz do repositório como diretório de trabalho.

| Campo | Valor |
| --- | --- |
| Production branch | `main` |
| Build command | `node website/build.mjs` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` |

Após a ativação, o envio para `main` dispara a publicação. Com prévias habilitadas, outras branches geram prévias separadas. Confira o primeiro build no painel antes de considerar a integração validada.

## Referências

- [Acervo gráfico local](brand/kit/index.html) · [Mapa visual](brand/kit/midia/identidade.png) · [Estúdio de capturas para lojas](brand/kit/studio.html)
- [Orientações para o Codex](AGENTS.md) e [continuidade](docs/CONTINUIDADE.md)
- [Identidade visual, símbolo e fontes](brand/README.md)
- [Galerias e histórico de estudos](experiments/README.md)
- [Testes e revisão visual](docs/VERIFICACAO.md)

---

[Mais projetos de Alexandre Iglesias Rodrigues](https://github.com/airodrigues)
