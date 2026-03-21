# Power BI: Business Intelligence Prático

## O que é Power BI?

Microsoft's business analytics tool. Connects to dados, transforma, visualiza, compartilha dashboards.

### Components
- **Power BI Desktop** (Windows app, free) — create reports
- **Power BI Service** (cloud) — publish, share, collaborate
- **Power BI Mobile** (iOS/Android) — consume dashboards
- **Power BI Gateway** — connect on-premises data to cloud
- **Power BI Report Server** (on-premises hosting)

---

## Data Sources Supported

100+ connectors:
- Databases: SQL Server, MySQL, PostgreSQL, Oracle
- Files: Excel, CSV, JSON, XML, PDF
- Cloud: Azure, SharePoint, Dynamics 365
- SaaS: Google Analytics, Salesforce, HubSpot, Mailchimp
- Web: APIs, OData feeds

---

## ETL com Power Query (Power BI Desktop)

### Steps:
1. **Get Data** — connect to source
2. **Transform** — clean, reshape
3. **Load** — to data model

### Common Transformations (M language)
- Remove columns/rows
- Change data types
- Split column (by delimiter)
- Pivot/unpivot
- Merge queries (SQL join)
- Append queries (union)
- Custom column (formula)
- Group by (aggregations)
- Fill down/up (missing values)

**Applied Steps** recorded automatically (repeatable).

---

## Data Model (Relationships)

### Star Schema Design
- **Fact tables:** measurements (sales, transactions) — numeric columns, foreign keys
- **Dimension tables:** descriptive (products, customers, dates) — keys + attributes

**Relationship types:**
- One-to-many (1:*)
- One-to-one (1:1)
- Many-to-many (*) — avoid, use bridge table

**Cross-filter direction:**
- Single (default): from one side to other
- Both: bi-directional (use carefully, performance impact)

---

## DAX (Data Analysis Expressions)

Formulas para cálculos.

### Calculated Columns vs Measures

**Calculated Column:** computed row-by-row during refresh (stored in model)
```
FullName = CONCATENATE(FirstName, " ", LastName)
```

**Measure:** calculated on-the-fly at query time (aggregations)
```
Total Sales = SUM(Sales[Amount])
```

---

### Essential DAX Functions

#### Aggregation
```
SUM(), SUMX(), AVERAGE(), COUNT(), DISTINCTCOUNT(), MIN(), MAX()
```

#### Filter Context Manipulation
```
CALCULATE() — change filter context
FILTER() — filter table
ALL() — ignore filters
ALLEXCEPT() — ignore all filters except specified
```

#### Time Intelligence
```
TOTALYTD(), TOTALQTD(), TOTALMTD()
SAMEPERIODLASTYEAR(), DATEADD()
PREVIOUSYEAR(), PREVIOUSMONTH()
```

#### Iterator Functions (row-by-row)
```
SUMX(table, expression)
AVERAGEX(table, expression)
COUNTX(table, expression)
```

---

## Visualizações (Visuals)

### Standard Visuals
- Bar chart (column)
- Line chart (time series)
- Pie/donut (composition, but avoid many slices)
- Card (KPI single number)
- Table/matrix (pivot-like)
- Scatter/bubble (correlation)
- Map (geographic)
- Funnel (conversion)
- Gauge (progress toward goal)

### Custom Visuals (Marketplace)
- Infographics
- Bullet chart
- Sankey diagram
- Scrollytelling
- Play axis (animated)

---

## Building a Dashboard: Example E-commerce

### Data Sources
- Sales fact table (transactions)
- Product dimension
- Customer dimension
- Date dimension
- Marketing campaigns

### Steps:
1. Load tables → Power Query clean (remove nulls, format dates)
2. Model relationships (star schema)
3. Create measures:
   ```
   Total Sales = SUM(Sales[Amount])
   YoY Growth = DIVIDE([Total Sales] - [PY Sales], [PY Sales])
   Avg Order Value = [Total Sales] / DISTINCTCOUNT(Sales[OrderID])
   New Customers = COUNTROWS(FILTER(Customers, Customers[FirstPurchaseDate] = TODAY()))
   ```
4. Create visuals:
   - Card: Total Sales, AOV, Conversion rate
   - Line chart: Sales over time (daily) — add previous year
   - Bar chart: Top products (by sales)
   - Map: Sales by region (if geographic data)
   - Table: Customer segment analysis (RFM)
   - Funnel: Sessions → Add to Cart → Purchase
5. Slicers (filters):
   - Date range
   - Product category
   - Region
6. Publish to Power BI Service
7. Schedule refresh (daily)
8. Share with team (workspace)
9. Set up email subscription (daily report)

---

## Power BI Service (Cloud)

### Workspaces
- Separate projects/teams
- Members/contributors/viewers roles
- Apps (publish curated view to wider audience)

### Dashboards
- Pin visuals from reports
- Real-time tiles
- Single-page overview (like a home screen)

### Reports
- Multi-page collection of visuals
- Interactive (drill-through, bookmarks)
- Mobile layout optimized

### Dataflows (ELT in cloud)
- Shared ETL across reports (reusability)
- Azure Data Lake storage

### Datasets
- Underlying data model
- Can be consumed by multiple reports
- Schedule refresh (up to 48x/day for Pro, 48x/day for Premium)

---

## Sharing & Security

### Row-Level Security (RLS)
Restrict data per user without creating separate reports.

**Example:** Salesperson only sees own customers.

Define roles:
```
Role: SalesPerson
Filter: Customers[Salesperson] = USERNAME()
```

Apply role to dataset; users in that role see only filtered data.

---

### Sharing Options
- Share report/dashboard with individuals (email invite)
- Publish to web (public, careful!)
- Embed in website/SharePoint (secure embed)
- Apps (curated content package)
- Power BI Embedded (for customer-facing apps, usage-based pricing)

---

## Performance Optimization

### Data Model
- Use integer keys, not text
- Avoid calculated columns (use measures)
- Star schema (not snowflake)
- Remove unnecessary columns

### DAX
- Use variables to avoid repeated calculations
- Minimize iterator functions on large tables
- Use `DISTINCTCOUNTNOBLANK()` vs `DISTINCTCOUNT()` if blanks irrelevant

### Visuals
- Limit number of visuals per page (10-15 max)
- Use simple visuals (custom visuals slower)
- Avoid high-cardinality fields in slicers (dropdown huge)

---

## Power BI vs Alternatives

| Feature | Power BI | Tableau | Looker | Qlik |
|---------|----------|---------|--------|------|
| Cost | Low (Pro $10/mês) | High | High | Medium |
| Learning curve | Easy | Medium | Medium | Medium |
| Transformation (Power Query) | Built-in | Prep | dbt-style | Built-in |
| Custom visuals | Marketplace | Community | Limited | Extensions |
| Embedding | Cheap | Expensive | Included | Moderate |
| Governance | Good | Good | Excellent | Good |

---

## Power BI Premium (Capacity)

For enterprise:
- Unlimited users (pay per capacity, not per user)
- Larger datasets (up to 400GB)
- Higher refresh frequency (48x/day)
- AI visuals (text analytics, vision)
- Advanced collaboration
- Dedicated resources (no shared compute)

---

## Common Use Cases

### Executive Dashboard
- High-level KPIs (revenue, profit, headcount)
- Drill-down to departments
- Mobile-friendly

### Operational Dashboard
- Real-time/near real-time
- Manufacturing, logistics, support tickets
- Alerts/conditions

### Analytical Dashboard
- Deep dive, ad-hoc analysis
- Many slicers, filters
- Self-service (business users explore)

### Financial Reporting
- P&L, balance sheet, cashflow
- Budget vs actual
- Forecasting (What-if scenarios)

---

## Learning Path

1. **Power Query Editor** (ETL)
2. **Data Modeling** (relationships, star schema)
3. **DAX Basics** (measures, calculated columns)
4. **Visualizations** (standard visuals)
5. **Advanced DAX** (time intelligence, filter context)
6. **Service** (publishing, sharing, security)
7. **Performance tuning**

---

## Resources

- **Microsoft Learn:** Power BI learning paths (free)
- **Guy in a Cube** (YouTube channel, excellent)
- **SQLBI** (DAX guides, books "The Definitive Guide to DAX")
- **Radacad** (blog, YouTube)
- **Community:** community.powerbi.com, r/PowerBI

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
