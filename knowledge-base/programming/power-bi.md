# Power BI: Análise de Dados e Dashboards

## O que é Power BI?

Ferramenta de business intelligence da Microsoft para visualização de dados e análise.

### Componentes
- **Power BI Desktop** (Windows) — criação de relatórios
- **Power BI Service** (cloud) — compartilhamento, colaboração
- **Power BI Mobile** (iOS/Android) — visualização móvel
- **Power BI Report Server** (on-premise) — para empresas com dados locais

---

## Estrutura de Dados

### Dataset
Fonte de dados (Excel, CSV, SQL Server, Web, APIs, etc)

### Report
Conjunto de visualizações (páginas, gráficos, tabelas)

### Dashboard
Coleção de tiles (gráficos fixos) — 1 página, não interativo

### Workspace
Contêiner para dashboards, reports, datasets (equipe/colaboração)

---

## Conectar a Fontes de Dados

### Comuns
- Excel, CSV
- SQL Server, MySQL, PostgreSQL
- Web (APIs, HTML)
- SharePoint
- Salesforce
- Google Analytics
- Many more via connectors

### Transformação de Dados (Power Query)
- Editor visual (como Excel)
- Limpeza: remover duplicatas, filtrar, split columns
- Merge/append tabelas
- Pivot/unpivot
- Type casting, renaming

---

## Linguagem DAX (Data Analysis Expressions)

Fórmulas para medidas e colunas calculadas.

### Medidas (Measures) vs Colunas Calculadas

- **Medidas:** calculadas em tempo de execução (agregadas)
- **Colunas calculadas:** armazenadas no modelo (criadas durante refresh)

### Funções DAX Essenciais

- **Aggregate:** SUM, AVERAGE, COUNT, MIN, MAX
- **Filter:** CALCULATE, FILTER, ALL, RELATED
- **Time Intelligence:** TOTALYTD, SAMEPERIODLASTYEAR, DATEADD

**Exemplo:**
```dax
Total Vendas = SUM(Vendas[Valor])
Vendas YoY = 
    [Total Vendas] - 
    CALCULATE([Total Vendas], SAMEPERIODLASTYEAR('Data'[Date]))
```

---

## Modelagem de Dados

### Star Schema
- **Fato:** tabela de métricas (Vendas, Pedidos) — chaves estrangeiras para dimensões
- **Dimensão:** tabelas descritivas (Produto, Tempo, Cliente, Loja)

### Relacionamentos
- Um-para-muitos (1:*)
- Um-para-um (1:1)
- Bidirecional (cuidado — pode causar loops)

### Best Practices
- Usar star schema ( não snowflake, se possível)
- Evitar relacionamentos bidirecionais (filter direction: single)
- Chaves únicas em dimensões

---

## Visualizações

### Gráficos Comuns
- Column/Bar chart (comparação)
- Line chart (tendência temporal)
- Pie/Donut (parte do todo) — usar com moderação
- Scatter plot (relação entre variáveis)
- Map (geoespacial)
- Card (KPI único)
- Table/Matrix (detalhes)

### Custom Visuals
Marketplace: dezenas de gráficos extras (funil, waterfall, gauge)

---

## Filtros e Segmentação

### Níveis de Filtro
- **Visual level:** afeta apenas um visual
- **Page level:** afeta todos visuais da página
- **Report level:** afeta todo relatório
- **Drillthrough:** páginas de detalhe

### Slicers
Botões de filtro interativos (dropdown, list, date, slider)

### Cross-filtering
Clicar em um visual filtra outros automaticamente

---

## Interatividade

### Drill-down / Drill-up
- Navegar entre níveis (ano → trimestre → mês → dia)
- Hierarquias criadas automaticamente em dados de tempo

### Bookmarks
Salvar estado do relatório (filtros, visuais, páginas) — útil para guided storytelling

### Buttons e Navegação
- Botões para mudar página
- Botões para acionar bookmarks
- Tooltips personalizados

---

## Publishing & Sharing

### Power BI Service
- Publicar do Desktop para Service
- Workspaces (Personal, Team, Premium)
- Assinaturas (email automático de relatório)
- Alerts em dados (números batem metas)

### Permissões
- Viewer, Contributor, Member, Admin
- Share com usuários internos ou externos (guest access via Azure AD)

### Apps
- Empacotar relatórios em app
- Facilita distribuição para toda organização

---

## Gateways (On-premises Data)

Se dados estão em SQL Server local, precisa:
- **On-premises data gateway**
- Configurar no Service
- Permite refresh agendado

---

## Refresh de Dados

### Tipos
- **Scheduled refresh** (diário, semanal)
- **Incremental refresh** (atualiza apenas dados novos)
- **Manual** (botão no Service)

### Premium features
- Mais frequência (hourly)
- Larger datasets

---

## Boas Práticas de Design

1. **Layout consistente** — posicionar KPI cards no topo
2. **Cores acessíveis** — contrast ratio, daltonismo
3. **Títulos descritivos** — o que visual representa
4. **Filtros claros** — label "Filtros" explicando escopo
5. **Tooltips** — hover para detalhes
6. **Mobile-optimized** — layout para phone (phone report layout)
7. **Performance:** evitar muitas medidas calculadas, grandes datasets

---

## Segurança

- **Row-Level Security (RLS):** restringe dados por usuário/role
  - Example: vendedor vê apenas seus próprios pedidos
  - Definir funções e filters em DAX

- **Workspace roles:** controle de quem pode editar/publicar
- **Dataset permissions:** share permissões granular

---

## Integração com Outros

- **Power Apps:** incorporar PBI em app
- **Power Automate:** automatizar refresh, alerts
- **Excel:** analisar dados PBI no Excel
- **Teams:** adicionar relatório como tab
- **SharePoint:** embed em páginas

---

## Certificações

- **PL-300:** Microsoft Power BI Data Analyst
- **PL-400:** Power Platform Developer (avançado)

---

## Como Aprender Power BI

1. **Iniciante:** Microsoft Learn (módulos gratuitos)
2. **Intermediário:** Curso "Microsoft Power BI — A Complete Introduction" (Udemy)
3. **Prática:** datasets públicos (Kaggle) — criar dashboards
4. **Comunidade:** Power BI Community forums, fóruns brasileiros
5. **Avançado:** DAX avançado (SQLBI Marco Russo/Alberto Ferrari books)

---

## Recursos Gratuitos

- **Microsoft Learn** (learn.microsoft.com)
- **YouTube:** Cotal — Lessons in Power BI, Guy in a Cube (Patrick LeBlanc)
- **Community visuals:** AppSource
- **Datasets públicos:** data.gov, Kaggle

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
