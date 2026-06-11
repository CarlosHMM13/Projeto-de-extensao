# Painel de Demandas e Ações

## Objetivo

Sistema base da disciplina Projeto de Extensão em Software Full Stack.

## Funcionalidades

- cadastrar demandas
- listar demandas
- excluir demandas
- exibir resumo por status

## Tecnologias

- FastAPI
- SQLite
- HTML
- CSS
- JavaScript
- Docker
- Docker Compose
- Git

## Como executar

Na pasta do projeto (onde está o `docker-compose.yml`):

```bash
docker compose up --build
```

## Endereços úteis

| O quê | URL |
|-------|-----|
| Página | http://localhost:8080 |
| API (lista) | http://localhost:8000/demands |
| Resumo | http://localhost:8000/summary |
| Documentação | http://localhost:8000/docs |

Para parar os containers: `Ctrl+C` no terminal, ou `docker compose down` noutro terminal na mesma pasta.

## Documentação extra

- `ARCHITECTURE.md` — visão da arquitetura
- `AGENTS.md` — orientações para agentes de IA no editor
