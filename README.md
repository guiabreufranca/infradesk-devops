# InfraDesk — Projeto Final DevOps (conforme LAB-GitHub-CloudFlarePages.pdf)

Aplicação HTML, CSS e JavaScript de gerenciamento demonstrativo de incidentes de TI. Dados fictícios são armazenados no `localStorage` do navegador; não é necessária AWS, banco de dados ou servidor de aplicação.

## Objetivo e entregas do professor

- Site HTML estático com `index.html` **na raiz do repositório**.
- Pipeline **visível no GitHub Actions**, arquivo `.github/workflows/ci.yml`, com quatro jobs encadeados por `needs`: Setup, Validação, Build (simulado) e Deploy (informativo).
- **Cloudflare Pages conectado ao GitHub** por `Connect to Git` (CD automático a cada push na branch `main`).
- Entregar **a URL pública `https://<nome-do-projeto>.pages.dev` e um vídeo explicativo** mostrando uma alteração real, `git push`, Actions, Cloudflare e site atualizado.

**Arquitetura:** `git push → GitHub → GitHub Actions (CI)` e, em paralelo, `GitHub → Cloudflare Pages (CD) → site publicado`.

> **Importante:** este é exatamente o modo de publicação demonstrado no PDF do professor. A integração Git do Cloudflare é independente do GitHub Actions: uma falha de teste no Actions **não bloqueia automaticamente** o deploy do Cloudflare. Para bloquear deploy após falha, seria necessário outro desenho de CI/CD, que não faz parte deste laboratório.

## 1. Pré-requisitos

- Git, Node.js 22+ e VS Code (recomendado).
- Conta no [GitHub](https://github.com/) e conta no [Cloudflare](https://dash.cloudflare.com/).

## 2. Testar a aplicação local

Na pasta do projeto:

```bash
npm run check
npm test
npm run build
npm run verify
npm run dev
```

Abra `http://localhost:4173`. Os arquivos do site ficam na **raiz**: `index.html`, `styles.css`, `app.js` e `incidents.js`.

`npm run build` copia os arquivos estáticos para `dist/`, demonstrando a geração de artefato dentro da pipeline. A publicação real via Git é feita **diretamente a partir da raiz**, conforme o PDF.

## 3. Enviar para o GitHub

Crie um repositório vazio no GitHub chamado `infradesk-devops`, sem inicializar com README, e execute na pasta extraída:

```bash
git init
git add .
git commit -m "feat: criar aplicacao e pipeline CI"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/infradesk-devops.git
git push -u origin main
```

Substitua `SEU-USUARIO` pelo seu login do GitHub.

Abra `Repositório → Actions → Pipeline DevOps Aula - InfraDesk` e confirme a execução verde dos quatro jobs. `Build` produzirá um artefato `infradesk-dist` que pode ser baixado pela execução.

## 4. Conectar o Cloudflare Pages ao GitHub (obrigatório neste laboratório)

1. No painel Cloudflare, acesse `Workers & Pages → Create → Pages → Connect to Git` (a disposição dos menus pode variar).
2. Autorize o acesso à sua conta do GitHub e selecione o repositório `infradesk-devops`.
3. Configure **Production branch:** `main`.
4. Configure **Framework preset:** `None`.
5. Configure **Build command:** **deixe vazio** (não executar comando).
6. Configure **Build output directory:** `/` (raiz do repositório, pois `index.html` está na raiz).
7. Confirme a criação/publicação do projeto e anote a URL `https://NOME-DO-PROJETO.pages.dev`.

Não use **Direct Upload** e não cadastre tokens/secrets da Cloudflare: o `Connect to Git` gerencia a publicação.

> Em algumas versões do painel, a opção de diretório raiz pode aparecer como campo padrão ou vazio. O requisito é que o output seja o diretório raiz do repositório, de acordo com o PDF. Confirme que `index.html` esteja acessível pela URL final.

## 5. Demonstrar a alteração real (roteiro para o vídeo)

1. Mostre a URL pública do InfraDesk antes da alteração.
2. Abra `index.html` no VS Code e troque o texto `Visão geral` no título principal por `Painel atualizado via CI/CD` (alterar apenas o `<h1>`).
3. No terminal:

```bash
git add index.html
git commit -m "feat: demonstrar deploy automatico"
git push origin main
```

4. Mostre a nova execução em `GitHub → Actions`, com os quatro jobs concluídos.
5. No Cloudflare Pages, mostre `Deployments` e o novo commit publicado.
6. Recarregue a URL da aplicação e mostre o título novo: **Painel atualizado via CI/CD**.

O arquivo `ROTEIRO-VIDEO.md` traz uma sugestão de fala e uma checklist de gravação.

## 6. Testes opcionais do laboratório

- **Falha no CI**: em uma **branch separada** de demonstração, renomeie temporariamente `index.html` e observe o erro do job Validação (a pipeline está configurada para executar automaticamente somente em `main`, então use `workflow_dispatch` em branch configurada ou altere o gatilho para a branch de teste). Atenção: não remova `index.html` de `main`, pois o Cloudflare pode publicar independentemente do CI.
- **Nova etapa**: adicione um step `run: date` no job Setup e faça um push.
- **Execução paralela**: remova `needs` em uma branch de teste e observe os jobs em paralelo.

## 7. Estrutura

```text
infradesk-devops/
├── index.html                     # Site na raiz, conforme professor
├── styles.css
├── app.js
├── incidents.js
├── package.json
├── tests/incidents.test.mjs       # Testes automáticos
├── scripts/build.mjs              # Cópia para dist/
├── scripts/verify-dist.mjs        # Validação do artefato
├── scripts/serve.mjs              # Servidor local
├── .github/workflows/ci.yml       # Pipeline CI
├── ROTEIRO-VIDEO.md               # Roteiro para a entrega
└── README.md
```

**Documentação oficial:**

- [Cloudflare Pages: Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Cloudflare Pages: build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)
