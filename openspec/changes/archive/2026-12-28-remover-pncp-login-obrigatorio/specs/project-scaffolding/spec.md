## MODIFIED Requirements

### Requirement: Backend Stack Base
O backend SHALL ser inicializado com NestJS e TypeScript, expondo documentação OpenAPI/Swagger e um endpoint de health-check, de forma que a aplicação possa ser iniciada e verificada antes de qualquer lógica de negócio existir.

#### Scenario: Aplicação backend inicia com sucesso
- **WHEN** o comando de start do backend é executado em ambiente de desenvolvimento
- **THEN** o processo inicia sem erros e passa a escutar na porta configurada

#### Scenario: Health-check disponível
- **WHEN** uma requisição HTTP GET é feita para `/api/v1/health`
- **THEN** a resposta retorna status HTTP 200 confirmando que a aplicação e a conexão com o banco de dados estão operacionais

#### Scenario: Documentação Swagger disponível
- **WHEN** a API sobe com `SWAGGER_ENABLED=true` e o navegador acessa `/docs`
- **THEN** a interface Swagger/OpenAPI é exibida listando os endpoints registrados
