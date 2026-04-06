# Mini AI-Native Dev Lab

Laboratório local **full stack** (página web + API + base de dados) para aprender com Docker e, no editor, com apoio de agente de IA.

## O que tens neste projeto

| Parte        | O que é |
|-------------|---------|
| **Frontend** | Página estática (HTML/CSS/JS) servida pelo Nginx. |
| **Backend**  | API em Python (FastAPI) que lê e devolve dados. |
| **Banco**    | SQLite (ficheiro) com exemplos de “projetos”. |
| **Docker**   | Sobe frontend e backend com um único comando. |

## Antes de começar

- Instala o [Docker Desktop](https://www.docker.com/products/docker-desktop/) (ou equivalente) e deixa-o a correr.
- Garante que as portas **8080** e **8000** estão livres.

## Como executar

Na pasta deste repositório (onde está `docker-compose.yml`):

```bash
docker compose up --build
```

Aguarda até os serviços arrancarem. Para parar: `Ctrl+C` no terminal, ou noutro terminal na mesma pasta: `docker compose down`.

## Onde testar no browser

| O quê | URL | O que deves ver |
|-------|-----|-----------------|
| Página do lab | http://localhost:8080 | Interface; botão **Carregar projetos** lista dados da API. |
| Saúde da API | http://localhost:8000/health | `{"status":"ok"}` |
| Lista em JSON | http://localhost:8000/projects | Objeto com `projects` (vários itens). |
| Documentação da API | http://localhost:8000/docs | Página Swagger para experimentar rotas. |

## Ficheiro `AGENTS.md`

Orientações para **agentes de IA** no editor (simplicidade, como testar). Não afeta a execução da aplicação.
