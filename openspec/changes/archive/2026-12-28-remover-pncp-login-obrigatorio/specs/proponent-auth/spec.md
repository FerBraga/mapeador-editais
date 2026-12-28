## ADDED Requirements

### Requirement: Login obrigatório em toda a API
O sistema SHALL exigir um JWT válido em todas as rotas da API, exceto `POST /auth/register`, `POST /auth/login` e `GET /health`. Rotas novas SHALL nascer protegidas.

#### Scenario: Rota de leitura sem token
- **WHEN** uma requisição sem token chega à listagem ou ao detalhe de oportunidades, categorias, fontes ou municípios
- **THEN** o sistema responde 401

#### Scenario: Rota que dispara processamento sem token
- **WHEN** uma requisição sem token tenta disparar scraper, reprocessamento, análise de IA ou geolocalização
- **THEN** o sistema responde 401 e nenhum processamento é enfileirado

#### Scenario: Token expira durante o uso
- **WHEN** o frontend recebe 401 numa requisição autenticada
- **THEN** a sessão é descartada e a tela de boas-vindas aparece

### Requirement: Documentação da API desligada por padrão
O sistema SHALL expor `/docs` somente quando `SWAGGER_ENABLED=true`.

#### Scenario: Configuração padrão
- **WHEN** a API sobe sem `SWAGGER_ENABLED`
- **THEN** `/docs` e `/docs-json` respondem 404
