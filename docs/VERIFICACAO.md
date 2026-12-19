# Verificação local

Na raiz, com Node.js instalado,

```powershell
node website/build.mjs --check
node --test tests/*.test.mjs
```

A primeira linha compara o HTML salvo com o que seria gerado a partir dos fontes. Se o código mudou de propósito, execute `node website/build.mjs`, revise o diff e repita os testes.

A suíte confere a montagem, os temas Cream e Petrol sem Aurora ou catálogo, a preferência salva e o retorno ao modo automático, o código JavaScript incorporado, as fontes e licenças e a presença dos estudos históricos. Ela não renderiza pixels nem simula gestos.

## Revisão no navegador após mudanças visuais

Em um perfil novo, verifique os nove segundos da Drift e a ausência do seletor de animações. Teste a pausa, a linha do tempo e Skip. Depois de concluir ou pular, recarregue e confira a assinatura interativa. Replay deve reiniciar a queda. A chave `plumabyte.drift.seen.v1` é independente da preferência de tema.

1. Abra [o HTML principal](../website/dist/index.html) com a rede desligada. Confira o nome, o slogan, o símbolo e a ausência do comparador.
   Teste o botão de tema, recarregue e confira a persistência. Retome o modo automático com “Use device theme”.
2. Em janela ampla, confira texto à esquerda e pena à direita. Em tela estreita, confira pena acima do texto, sem cortes nem sobreposição com os controles.
3. Mova o ponteiro sobre a pena e o nome. Clique para dispersar os pixels. Em tela de toque, arraste e toque. Confira se a pena se recompõe.
4. Pause e retome pelos controles. Experimente tela cheia quando disponível. Com redução de movimento ativada, recarregue e confira que o movimento começa pausado.
5. Confira o console do navegador e registre os tamanhos e dispositivos efetivamente testados em [continuidade](CONTINUIDADE.md).

## Referência da migração

SHA-256 do HTML Silver aceito em 16/12/2026 e preservado na tag `v0.1.0`,

```text
F3CB6480C595E3B600FB27A204075D5CE35F6DA94B224F9FDD81846574E9361F
```

Use `Get-FileHash website/dist/index.html` no PowerShell para conferir a cópia inicial. Mudanças posteriores no conteúdo terão outro hash.
