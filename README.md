# PlumaByte

*Light software. Big impact.*

**Aurora Silver · v0.1.0** — primeira página da marca independente de Alexandre. Funciona offline. O projeto está somente em Git local.

## Abrir agora

No Codex, abra a pasta `D:\IA\PlumaByte` como projeto. Comece por [Estado e próximos passos](docs/CONTINUIDADE.md).

No Windows, abra [website/dist/index.html](website/dist/index.html) no navegador. Também é possível executar na raiz do repositório, pelo PowerShell,

```powershell
Start-Process .\website\dist\index.html
```

Mova o ponteiro sobre a pena e o nome. Clique ou toque para dispersar os pixels. Os controles superiores permitem pausar e, em navegadores compatíveis, entrar em tela cheia. O site respeita a preferência do sistema por menos movimento.

![Aurora Silver em tela ampla, com seletor da prévia de comparação](brand/previews/silver.png)

A captura acima é do comparador. O seletor no rodapé só aparece no estudo.

## Trabalhar no site

Edite [website/page.html](website/page.html) e [website/feather.js](website/feather.js). O primeiro contém o HTML e o CSS. O segundo desenha a pena e o fundo em Canvas 2D e controla a interação. Para gerar e testar, use Node.js com suporte a `node --test`. A montagem foi verificada no Node.js 26.13.0 e usa apenas módulos nativos.

```powershell
node website/build.mjs
node --test tests/site.test.mjs
git status --short
```

O [gerador](website/build.mjs) incorpora código, fontes e licenças em um único HTML. Inclua o `website/dist/index.html` atualizado no mesmo commit dos fontes. Para detectar diferenças sem escrever arquivos, use `node website/build.mjs --check`. O navegador abre o HTML já pronto sem Node.js, servidor ou instalação de pacotes.

## Referências

- [Orientações para o Codex](AGENTS.md) e [continuidade](docs/CONTINUIDADE.md)
- [Identidade visual, símbolo e fontes](brand/README.md)
- [Galerias e histórico de estudos](experiments/README.md)
- [Testes e revisão visual](docs/VERIFICACAO.md)
