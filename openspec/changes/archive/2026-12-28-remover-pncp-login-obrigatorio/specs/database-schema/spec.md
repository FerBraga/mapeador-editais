## MODIFIED Requirements

### Requirement: Seed de Categorias e Municípios do Paraná
O sistema SHALL fornecer um script de seed que popula a tabela `Category` com as categorias iniciais definidas no planejamento (Cultura, Inovação e Tecnologia, Desenvolvimento Econômico, Outros) e a tabela `Municipality` com todos os municípios do estado do Paraná, incluindo código IBGE e coordenadas geográficas.

#### Scenario: Execução do seed em banco vazio
- **WHEN** o script de seed é executado contra um banco de dados recém-migrado
- **THEN** todas as categorias iniciais e todos os municípios do Paraná são inseridos, cada município com código IBGE e coordenadas válidas

#### Scenario: Seed é idempotente
- **WHEN** o script de seed é executado mais de uma vez contra o mesmo banco de dados
- **THEN** nenhuma categoria ou município é duplicado como resultado da segunda execução
