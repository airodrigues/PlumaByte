# Identidade visual · Cream e Petrol

## Acervo gráfico

Abra [a galeria](kit/index.html) no navegador para pesquisar e baixar os arquivos. Em [Guia de uso](kit/guia.md) estão os critérios de aplicação, a estrutura dos ícones e os links para os requisitos das lojas. O [mapa visual](kit/midia/identidade.png) resume os dois temas. O [estúdio de capturas](kit/studio.html) monta imagens em PNG RGB ou JPEG com telas reais fornecidas localmente.

- [Símbolo preto](kit/simbolos/pluma-black.svg) · [Símbolo em gradiente](kit/simbolos/pluma-color.svg) · [Logotipo horizontal](kit/assinaturas/horizontal-ink.svg)
- [Pena Cream](kit/plumas/pluma-cream.svg) · [Pena Silver](kit/plumas/pluma-silver.svg) · [Paletas](kit/cores/plumabyte.json)
- [Ícone para navegador](kit/web/favicon.ico) · [Google Play](kit/google-play/) · [Android](kit/android/) · [Apple](kit/apple/)

O pacote local `brand/PlumaByte-Brand-Kit.zip` contém a pasta PlumaByte com a galeria, o guia, o estúdio, os arquivos gráficos, as fontes e o inventário. Extraia a pasta inteira. Como os demais ZIPs, é ignorado pelo Git. Os arquivos descompactados e os geradores ficam no projeto.

## Manutenção do kit

O site e os estudos funcionam sem instalar dependências do kit. Para reconstruir apenas o acervo, a partir da raiz, use Node.js e npm. Versão testada do Node.js 26.13.0.

```powershell
npm --prefix brand/tools ci
npm --prefix brand/tools run build
npm --prefix brand/tools test
```

Edite os arquivos de [tools](tools/), não as saídas de [kit](kit/). A geração lê o desenho em [pluma.svg](pluma.svg), o site e a fonte local. [art.mjs](tools/art.mjs) executa os trechos de desenho de [feather.js](../website/feather.js) com um contexto que grava as curvas da pluma. Se o motor mudar, confira as seções extraídas, os tons e as margens. [mobile.mjs](tools/mobile.mjs) gera os recursos nativos. [package.mjs](tools/package.mjs) permite remontar a galeria e o ZIP com os arquivos existentes. O verificador lê também o ZIP, portanto reconstrua o pacote em uma cópia nova.

## Referências da página

A página oficial usa fundos uniformes. Cream combina fundo `#F6F3E9` e texto `#121212`. Petrol combina fundo `#394446` e texto `#DEE2E3`. A pluma mantém as cores originais nos dois modos. O acervo gráfico anterior conserva as referências Cream e Silver. As referências abaixo documentam a Silver original.

A marca se escreve **PlumaByte**, com P e B maiúsculos. O slogan é **Light software. Big impact.** A pena remete à leveza e os pixels ao software. O título tem menos brilho que a pena para manter a ilustração em destaque.

| Elemento | Referência da primeira versão |
| --- | --- |
| Nome | Space Grotesk, peso 555, `#DCE0EB` |
| Slogan | Space Grotesk, peso 380, `#C5CBD9` |
| Dica de interação | Space Grotesk, peso 450, `#BDC5D6` |
| Fundo | Base `#080B1B` com luz azul e violeta em movimento |
| Haste da pena | `#8FFBFF` |
| Pixels | `#28FBFF`, `#326EFF`, `#9839FF` e `#F6269E` |

[pluma.svg](pluma.svg) reproduz o símbolo do cabeçalho em cinza claro sobre transparência. Prefira um fundo escuro. O SVG da página fica embutido em [page.html](../website/page.html) e usa `currentColor`. Ao mudar o desenho, atualize as duas cópias. A pena grande é desenhada por [feather.js](../website/feather.js). As cores dos filamentos ficam no objeto `aurora`.

[Captura desktop](previews/silver.png) · [Captura mobile](previews/mobile.png) · [Comparar as tipografias](../experiments/aurora/index.html)

As capturas registram o estudo com seletor. A página principal usa a mesma composição sem o seletor. Estas escolhas representam a versão inicial e podem evoluir.

## Fontes

As fontes variáveis em WOFF2, subconjunto latino, acompanham os termos SIL Open Font License 1.1. [Space Grotesk](fonts/OFL-Space-Grotesk.txt) é a família da Silver. [Plus Jakarta Sans](fonts/OFL-Plus-Jakarta-Sans.txt) pertence à Aurora original e continua incorporada no HTML desta versão para preservar o arquivo aprovado. As licenças se aplicam às respectivas fontes.
