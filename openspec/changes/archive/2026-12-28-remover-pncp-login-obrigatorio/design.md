## Decisions

- Guard global (`APP_GUARD`) com decorator `@Public()`: rota nova nasce protegida. Workers chamam os services direto e não passam pelo guard.
- `/health` fica público: o script de subida espera por ele.
- O agendador `daily-pncp-pr` fica gravado no Redis; o `ScraperSchedulerService` passa a remover agendadores `daily-*` fora da lista.
- Enum `SourceType.PUBLIC_PROCUREMENT` mantido (evita migração), mapeado para "Outros".
- Swagger é montado fora dos guards do Nest; fica atrás de `SWAGGER_ENABLED`, desligado por padrão.

## Risks / Trade-offs

- O cadastro segue aberto: qualquer pessoa pode criar conta e usar as rotas que gastam IA. Fora do escopo.
- Apagar os editais do PNCP não tem volta.
