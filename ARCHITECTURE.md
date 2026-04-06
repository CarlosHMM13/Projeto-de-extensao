# Arquitetura do Mini AI-Native Dev Lab

Este documento descreve, em traços largos, **como as peças do laboratório se ligam**. Não precisas de decorar nomes técnicos; o objetivo é perceber o fluxo.

## Visão geral

Tens **dois serviços** a correr em contentores Docker, orchestrados pelo `docker-compose.yml`:

1. **Frontend** — Nginx serve ficheiros estáticos (HTML, CSS, JavaScript) da pasta `frontend/`.
2. **Backend** — Uma aplicação Python (FastAPI) expõe uma **API HTTP** e lê/grava dados num ficheiro SQLite.

O teu **navegador** fala com as **duas** coisas: carrega a página na porta **8080** e, quando clicas em “Carregar projetos”, o JavaScript na página pede dados à API na porta **8000**.

## Fluxo de um pedido típico

1. Abres `http://localhost:8080` → o Nginx devolve `index.html`, `style.css` e `app.js`.
2. Clicas no botão → o `app.js` faz `fetch` para `http://localhost:8000/projects`.
3. O FastAPI recebe o pedido, consulta o SQLite (ficheiro em `/data/lab.db` dentro do contentor, persistido pelo volume `lab_data`) e devolve JSON.
4. O browser mostra a lista na página.

O backend permite pedidos vindos de `http://localhost:8080` graças à configuração **CORS** (evita que o browser bloqueie chamadas “entre portas diferentes”).

## Onde está cada coisa

| Peça | Pasta ou ficheiro | Função |
|------|-------------------|--------|
| Página e script do utilizador | `frontend/` | Interface e chamada à API. |
| Rotas e arranque da API | `backend/app/main.py` | Endpoints como `/health` e `/projects`. |
| Base de dados | `backend/app/database.py` + volume Docker | Criação da tabela, dados iniciais, leitura. |
| Receita dos serviços | `docker-compose.yml` | Portas, imagens, volumes, ordem de arranque. |

## Ideias úteis para iniciantes

- **Frontend e backend são processos separados** — por isso usam portas diferentes (8080 vs 8000).
- **API** aqui significa “URLs HTTP com JSON”: o contrato entre a página e o servidor.
- **SQLite** é um ficheiro de base de dados; não há um servidor de base “extra” neste lab.
- **`AGENTS.md`** orienta assistentes de IA no editor; não faz parte da arquitetura em execução.
