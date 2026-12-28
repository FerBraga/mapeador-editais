## Why

Issue: https://github.com/FerBraga/mapeador-editais/issues/1

O acervo do PNCP é quase todo compra pública, não fomento, e sai do produto. Além disso, várias rotas da API respondem sem login, inclusive as que disparam scraper, reprocessamento, IA e geolocalização.

## What Changes

- **BREAKING** Remove a fonte `pncp-pr` (coletor, seed, agendamento, testes, documentação) e a categoria "Licitações e Compras"; os dados locais da fonte são apagados.
- **BREAKING** Toda rota da API exige JWT, exceto `POST /auth/register`, `POST /auth/login` e `GET /health`.
- A documentação Swagger (`/docs`) passa a ficar desligada por padrão (`SWAGGER_ENABLED=true` liga).

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `pncp-pr-source`: removida.
- `proponent-auth`: login obrigatório em toda a API.
- `opportunity-source-categorization`: sem a categoria de compras.
- `database-schema`: lista de categorias do seed.
- `project-scaffolding`: Swagger só com `SWAGGER_ENABLED=true`.

## Impact

Backend (`scrapers`, `auth`, `main.ts`, seed), hooks e sessão do frontend, README. Sem migração: o valor `PUBLIC_PROCUREMENT` do enum fica, sem uso.
