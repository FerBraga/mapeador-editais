## MODIFIED Requirements

### Requirement: Categorização automática na captura
Ao criar ou atualizar uma `Opportunity`, o sistema SHALL atribuir `categoryId` derivando-o do `sourceType` da `Source` correspondente, segundo um mapeamento fixo (`CULTURE` → "Cultura", `INNOVATION` → "Inovação e Tecnologia", `PUBLIC_PROCUREMENT` (sem fonte ativa) → "Outros", `OTHER` → "Outros").

#### Scenario: Nova oportunidade recebe categoria da fonte
- **WHEN** um scraper cria uma nova `Opportunity` a partir de uma `Source` com `sourceType = CULTURE`
- **THEN** a oportunidade é criada com `categoryId` apontando para a categoria "Cultura"

#### Scenario: Atualização de oportunidade mantém categoria consistente com a fonte
- **WHEN** um scraper atualiza uma `Opportunity` existente cujo conteúdo mudou (`contentHash` diferente)
- **THEN** o `categoryId` da oportunidade é recalculado a partir do `sourceType` atual da sua fonte
