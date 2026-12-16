# Estudos da PlumaByte

Abra os arquivos HTML diretamente no navegador. As páginas são cópias locais independentes. O gerador do site principal mantém estes estudos intactos.

| Estudo | Como explorar |
| --- | --- |
| [Mockups estáticos](mockups/index.html) | Use as miniaturas ou as teclas 1 a 5 para ver beija-flor, pena, tucano, onça e capivara. As imagens e os textos usados para criá-las estão na mesma pasta. |
| [Galeria animada](motion/dist/index.html) | Use 1 a 5 para Cobalt, Aurora, Scarlet, Mosaic e Gold. A roda do mouse e as setas também alternam os visuais. |
| [Aurora e Silver](aurora/index.html) | Use 1 para Original e 2 para Silver. Pause a animação para comparar a tipografia e a iluminação com a pena na mesma posição. |

Aurora e Gold foram as finalistas. O experimento Silver nasceu da Aurora. A [página principal](../website/dist/index.html) abre a Silver diretamente.

A galeria animada contém seu próprio código e pode ser remontada com `node experiments/motion/build.mjs`. O comparador é uma cópia autônoma congelada. Seu código está incorporado ao HTML. Para recuperar a base editável equivalente, consulte `website/` na tag `v0.1.0`. É o atributo `data-clean` no corpo da página principal que oculta o seletor e bloqueia a troca de versão.
