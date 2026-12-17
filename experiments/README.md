# Estudos da PlumaByte

Abra os arquivos HTML diretamente no navegador. As páginas são cópias locais independentes. O gerador do site principal mantém estes estudos intactos.

| Estudo | Como explorar |
| --- | --- |
| [Dark Gray, Silver e Coal Aurora](coal/index.html) | Use 1 para Dark Gray (inicial), 2 para Silver e 3 para Coal Aurora. Pause para manter a pose da pluma. O botão de sol abre Cream. Gere com `node experiments/coal/build.mjs` a partir da [cópia oficial com Aurora](coal/cream-silver.html) ou acrescente `--check` para conferir. |
| [PlumaByte Design System](design-system/index.html) | Compare Cream, Silver e Petrol em inglês ou português. Use / para buscar. Clique em uma cor ou ícone para copiar HEX ou SVG. O botão de código mostra o HTML. Baixe o CSS pelo menu. |
| [Página inicial com catálogo](home/index.html) | Segue o tema do aparelho. O botão de lua e sol ou as teclas 1 (Cream) e 2 (Petrol) salvam a escolha localmente. Use “Use device theme” no rodapé para voltar ao automático. Os produtos e downloads são simulados. [Prévia anterior com Silver](home/cream-silver.html). |
| [Sete paletas Aurora](palettes/index.html) | Use os botões, as setas ou as teclas 1 a 7 para Silver, Pearl, Sky, Mist, Twilight, Ink e Cream. Pause para comparar a mesma posição da pena. |
| [Mockups estáticos](mockups/index.html) | Use as miniaturas ou as teclas 1 a 5 para ver beija-flor, pena, tucano, onça e capivara. As imagens e os textos usados para criá-las estão na mesma pasta. |
| [Galeria animada](motion/dist/index.html) | Use 1 a 5 para Cobalt, Aurora, Scarlet, Mosaic e Gold. A roda do mouse e as setas também alternam os visuais. |
| [Aurora e Silver](aurora/index.html) | Use 1 para Original e 2 para Silver. Pause a animação para comparar a tipografia e a iluminação com a pena na mesma posição. |

No comparador de fundos escuros, o botão Aurora ou a tecla A liga e desliga a iluminação sem pausar a pluma. Use a paleta para escolher uma das 18 amostras, uma cor livre ou um HEX de seis dígitos. Brightness ajusta o brilho da base. Reset restaura só a versão ativa. As cores ficam salvas por versão no navegador quando o armazenamento está disponível.

Aurora e Gold foram as finalistas. O experimento Silver nasceu da Aurora. A [página principal](../website/dist/index.html) acompanha o tema do sistema ou a escolha salva.

O estudo de paletas usa a cópia congelada de Aurora e Silver como base. Edite [as cores](palettes/palettes.js) e [os controles](palettes/controls.css). Na raiz, execute `node experiments/palettes/build.mjs` para gerar o HTML autônomo ou acrescente `--check` para conferir a saída sem gravar.

O [gerador da página inicial](home/build.mjs) incorpora o [CSS do Design System](design-system/system.css), as rotinas de desenho do comparador histórico, as cores da pena clara de `palettes/palettes.js`, a marca, a fonte e os arquivos de `home/`. Execute `node experiments/home/build.mjs` para reconstruir a demonstração após ajustes nos estilos ou acrescente `--check` para conferir. O HTML gerado funciona sozinho e não modifica a página principal.

A galeria animada contém seu próprio código e pode ser remontada com `node experiments/motion/build.mjs`. O comparador é uma cópia autônoma congelada. Seu código está incorporado ao HTML. Para recuperar a base editável equivalente, consulte `website/` na tag `v0.1.0`. É o atributo `data-clean` no corpo da página principal da v0.1.0 que oculta o seletor e bloqueia a troca de versão.
