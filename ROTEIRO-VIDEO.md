# Roteiro de gravação — Projeto Final DevOps

**Entregar ao professor:** URL pública do Cloudflare Pages + vídeo.

## Abertura

“Este é meu projeto final da disciplina de DevOps. Desenvolvi o InfraDesk, uma aplicação HTML, CSS e JavaScript para gerenciamento demonstrativo de incidentes de TI. A integração contínua é realizada pelo GitHub Actions, e a entrega contínua pelo Cloudflare Pages conectado diretamente ao GitHub.”

## Cenas para mostrar na gravação

1. **Aplicação publicada:** abra a URL `https://<meu-projeto>.pages.dev`, mostre o dashboard e clique em um incidente para alterar seu status.
2. **GitHub:** abra o repositório, mostre `index.html` na raiz e o arquivo `.github/workflows/ci.yml`.
3. **Pipeline:** explique os quatro jobs: Setup → Validação → Build (simulado) → Deploy (informativo). Os testes da aplicação rodam dentro do job Validação.
4. **Alteração real:** abra o `index.html` no VS Code, localize o `<h1>` e substitua o texto `Visão geral` por `Painel atualizado via CI/CD`.
5. **Commit e push:** execute:

   ```bash
   git add index.html
   git commit -m "feat: demonstrar deploy automatico"
   git push origin main
   ```

6. **Execução da CI:** mostre a execução nova no GitHub Actions com os jobs concluídos.
7. **Deploy automático:** no painel Cloudflare Pages, abra `Deployments` e mostre o novo commit (a integração Git realiza o deploy sem ação manual).
8. **Prova de entrega:** volte para a URL `pages.dev`, atualize a página e mostre o texto alterado.

## Fechamento

“Com isso, demonstrei o fluxo do laboratório: código versionado no GitHub, pipeline de integração contínua em YAML, deploy automático no Cloudflare Pages e publicação da alteração em uma URL pública.”

## Verificações antes de entregar

- [ ] Repositório GitHub criado e acessível.
- [ ] Actions com Setup, Validação, Build e Deploy concluídos.
- [ ] Cloudflare Pages configurado como **Connect to Git** (não Direct Upload).
- [ ] URL pública `pages.dev` funcionando.
- [ ] Alteração enviada e visível no site publicado.
- [ ] Vídeo gravado e testado, sem mostrar tokens, senhas ou dados sensíveis.
- [ ] URL e link do vídeo enviados ao professor.

**Observação técnica:** Cloudflare Pages e GitHub Actions reagem independentemente ao push. Neste laboratório, o job de Deploy é informativo; quem publica é o Cloudflare Pages. Por isso, os testes do Actions não são condição técnica de publicação.
