# PlumaByte · orientações para o Codex

Este repositório é independente. Converse com Alexandre em português do Brasil. O texto da página está em inglês.

1. Leia [README.md](README.md) e [docs/CONTINUIDADE.md](docs/CONTINUIDADE.md). Confira `git status --short --branch` e o histórico recente. Preserve as mudanças de outras pessoas.
2. Para ajustes visuais, consulte [brand/README.md](brand/README.md). A versão principal é Aurora Silver. Guarde novas comparações em `experiments/` e mantenha os estudos históricos reproduzíveis.
3. Edite os fontes em `website/`. Gere o arquivo final com `node website/build.mjs` e siga [docs/VERIFICACAO.md](docs/VERIFICACAO.md). Preserve o funcionamento offline e a opção de reduzir movimento.
4. Ao concluir mudanças relevantes, revise o diff, atualize a documentação afetada e registre em `docs/CONTINUIDADE.md` as decisões, os testes, as pendências e o próximo passo. Separe o que foi implementado, conferido, aceito pelo proprietário e publicado.
5. Mantenha credenciais fora do Git. Publicação, mudanças de DNS, envio a repositórios externos e contratação de serviços precisam de um pedido de Alexandre para a ação correspondente.
