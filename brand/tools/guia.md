# PlumaByte · guia de identidade

Abra **index.html** em um navegador. Mantenha as pastas juntas e extraia o ZIP antes de abrir a galeria. Os arquivos de imagem podem ser usados separadamente. Tudo é local. A galeria e o estúdio funcionam sem conta ou envio de dados.

## Como escolher

| Situação | Arquivo inicial |
| --- | --- |
| Cabeçalho claro | assinaturas/horizontal-ink.svg |
| Cabeçalho escuro | assinaturas/horizontal-silver.svg |
| Símbolo preto puro | simbolos/pluma-black.svg |
| Marca colorida | assinaturas/horizontal-color.svg |
| Ilustração sobre fundo claro | plumas/pluma-cream.svg |
| Ilustração sobre fundo escuro | plumas/pluma-silver.svg |
| Mensagem ou apresentação | midia/social-cream.jpg |
| Foto de perfil | midia/avatar-silver.png |
| Aba do navegador | web/favicon.ico e web/favicon.svg |
| Aplicativo Windows | web/plumabyte-cream.ico ou plumabyte-silver.ico |
| iPhone e iPad | apple/Cream.appiconset ou Silver.appiconset |
| Android | android/cream/res ou android/silver/res |
| Perfil de desenvolvedor | google-play/icon-cream-512.png e developer-cream.jpg |

**SVG** mantém as curvas em qualquer escala. As assinaturas têm letras convertidas em contornos. Os modelos de capturas usam texto editável. **PNG** preserva transparência quando necessário. **JPEG** leva o fundo junto. **WebP** é uma opção compacta para as plumas. **ICO** reúne várias resoluções em um arquivo.

## Identidade

Escreva **PlumaByte** com P e B maiúsculos. O slogan é *Light software. Big impact.* A família oficial é Space Grotesk. Use peso 555 e espaçamento de −0,045 em para o nome, peso 380 e −0,026 em para o slogan, 450 para dicas. Em HTML, o B recebe uma compensação de +0,046 em. As fontes WOFF2 e os respectivos termos OFL estão em fontes/. Plus Jakarta Sans pertence aos estudos anteriores. Mantenha as licenças ao redistribuir as fontes.

Cream combina #F6F3E9 com #181816. Silver usa #080B1B como base CSS, #DCE0EB para o nome e #C5CBD9 para o slogan. A iluminação da página animada varia. Em cores/, upper e lower são as sequências de cor das duas faces, da base até a ponta. Pixel indica as cores de dispersão. Acentos luminosos servem à ilustração. Para leitura, prefira os pares de fundo e texto de cada tema.

O símbolo compacto, a pena detalhada, o nome e o favicon vêm do site. As assinaturas combinadas, o símbolo em gradiente, os ícones de aplicativo, a composição dos pixels estáticos e as peças de comunicação são extensões propostas. Os filamentos da pena são curvas exportadas do desenho do site em uma pose fixa. A versão clean dispensa os pixels. Os fundos promocionais são interpretações estáticas.

Como orientação de uso, reserve uma margem de pelo menos um quarto da altura do símbolo. Preserve a proporção. Abaixo de 32 px prefira o favicon. Para uma assinatura horizontal com menos de 150 px, considere usar só o símbolo. Prefira Ink em fundos claros e prata em fundos escuros. Preto puro é uma alternativa para produção monocromática.

## Web

Copie os ícones necessários para o seu projeto. O manifesto em web/ é um exemplo com caminhos relativos aos PNGs dessa pasta. Adapte nome, endereço inicial e cor ao produto. O favicon reproduz o desenho menor usado na aba do site. Os ícones de interface SVG usam currentColor quando inseridos diretamente no HTML. A pasta midia/ inclui artes para compartilhamento, capa, avatar e plano de fundo.

## Paletas para criação

Importe plumabyte.ase em aplicativos compatíveis com Adobe Swatch Exchange ou plumabyte.gpl no GIMP ou Inkscape. A galeria também mostra os 42 valores dos dois temas para copiar. Há repetições intencionais quando funções distintas usam a mesma cor.

## Aplicativos e lojas

As imagens são bases de marca para personalização. Para cada produto, use nome, símbolo e imagens que representem o aplicativo real. Troque o título e a captura nos modelos. Não envie modelos vazios nem imagens de outros produtos. O estúdio local em **studio.html** exporta PNG opaco com a tela fornecida, sem recorte. Revise cada exportação e remova dados privados. Use o aparelho correto e confira a documentação antes da submissão.

- **Google Play**. Ícone quadrado de 512 × 512 em PNG RGBA, sem máscara desenhada. A arte de destaque mede 1024 × 500. Há versões JPG e PNG RGB. A capa de 4096 × 2304 é para o perfil do desenvolvedor. Esse perfil exige pelo menos um app publicado. Para smartphones, prepare de duas a oito capturas reais. Para elegibilidade a determinadas promoções, prepare ao menos quatro em 1080 × 1920 ou 1920 × 1080.
- **Android**. Escolha uma pasta res e mescle os recursos no projeto sem sobrescrever os de outros produtos. Aponte android:icon para @mipmap/pb_launcher. Inclui versões clássicas em cinco densidades, adaptativa para API 26+ e camada monocromática para API 33+. Use compileSdk 33 ou superior. As camadas usam uma prancheta de 108 dp e área segura circular de 66 dp. O sistema aplica a máscara.
- **Apple**. Escolha um catálogo .appiconset e importe no Assets.xcassets do Xcode, selecionando o conjunto como ícone iOS do projeto. Cada opção contém um PNG quadrado opaco de 1024 × 1024. Para trabalhar com Icon Composer, importe o símbolo de apple/layers e use o fundo correspondente. Aplique a máscara no sistema. Valide os efeitos e aparências no simulador. Os dois conjuntos são alternativas independentes.
- **App Store Connect**. O ícone acompanha o build. Para as telas reais, há modelos de iPhone de 1206 × 2622 e 1320 × 2868 e iPad de 2064 × 2752 para apps compatíveis. Use de uma a dez capturas por tamanho, com o aplicativo em uso. Os modelos SVG são editáveis e o estúdio exporta artes finais a partir das suas capturas. Confira as classes de dispositivos exigidas na submissão.

## Referências oficiais

- [Google Play · ficha do app](https://support.google.com/googleplay/android-developer/answer/9866151)
- [Google Play · perfil de desenvolvedor](https://support.google.com/googleplay/android-developer/answer/9873827)
- [Android · ícones adaptativos](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)
- [Apple · ícones](https://developer.apple.com/design/human-interface-guidelines/app-icons)
- [Apple · capturas](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications)

O arquivo manifest.json lista nomes, dimensões quando aplicáveis, tamanho em bytes e SHA-256 dos itens da galeria. As peças não foram publicadas, compiladas em aplicativos nativos nem submetidas para aprovação.
