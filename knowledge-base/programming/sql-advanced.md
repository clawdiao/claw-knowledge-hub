# SQL Avançado: Window Functions, CTEs e Otimização

## Window Functions (Funções de Janela)

Permitem cálculos sobre uma "janela" de linhas semGROUP BY collapse.

### Sintaxe Base
```
<função>([arg]) OVER (
  PARTITION BY <coluna>
  ORDER BY <coluna>
  ROWS/RANGE <frame>
)
```

---

### Funções de Agregação como Window

**ROW_NUMBER()** — unique row number per partition
```
SELECT name, salary,
  ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) as rank_in_dept
FROM employees;
```

**RANK()** e **DENSE_RANK()**
- RANK: pula posições em ties (1,2,2,4)
- DENSE_RANK: não pula (1,2,2,3)

**NTILE(n)** — divide em n buckets
```
NTILE(4) OVER (ORDER BY salary) — quartis
```

---

### Funções de Navegação

**LAG()** e **LEAD()**
```
-- previous row value
LAG(price, 1) OVER (ORDER BY date)
-- next row value
LEAD(price, 1) OVER (ORDER BY date)
```

Use para period-over-period comparisons.

**FIRST_VALUE()** / **LAST_VALUE()**

---

### Funções de Acúmulo

**RUNNING TOTAL:**
```
SUM(sales) OVER (
  PARTITION BY region
  ORDER BY date
  ROWS UNBOUNDED PRECEDING
) as running_total
```

---

### Frame Clauses

Define which rows are included:

- `ROWS BETWEEN N PRECEDING AND M FOLLOWING`
- `RANGE BETWEEN INTERVAL '7' DAY PRECEDING AND CURRENT ROW`
- Default for ORDER BY: `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`

---

## Common Window Use Cases

### 1. Top N per Group
```
SELECT * FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY category ORDER BY sales DESC) as rn
  FROM products
) t WHERE rn <= 5;
```

### 2. Running Total / Moving Average
```
SELECT date, sales,
  AVG(sales) OVER (ORDER BY date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) as moving_avg_7d
FROM daily_sales;
```

### 3. Percent of Total
```
SELECT product, sales,
  SUM(sales) OVER () as total_sales,
  sales * 100.0 / SUM(sales) OVER () as pct_of_total
FROM products;
```

### 4. Previous Value / Growth
```
SELECT month, revenue,
  LAG(revenue, 1) OVER (ORDER BY month) as prev_revenue,
  (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month) as growth_pct
FROM monthly_revenue;
```

---

## CTEs (Common Table Expressions)

Named subqueries for readability.

### Basic CTE
```
WITH sales_by_region AS (
  SELECT region, SUM(amount) as total
  FROM orders
  GROUP BY region
)
SELECT * FROM sales_by_region WHERE total > 10000;
```

### Recursive CTE
For hierarchical data (org chart, category tree).

```
WITH RECURSIVE org_tree AS (
  SELECT employee_id, manager_id, name, 1 as level
  FROM employees
  WHERE manager_id IS NULL -- CEO
  UNION ALL
  SELECT e.employee_id, e.manager_id, e.name, ot.level + 1
  FROM employees e
  INNER JOIN org_tree ot ON e.manager_id = ot.employee_id
)
SELECT * FROM org_tree ORDER BY level;
```

---

## Query Optimization

### Indexing Strategies

**When to index:**
- Columns in WHERE clauses (filters)
- Columns in JOIN conditions
- Columns in GROUP/ORDER BY

**Index types:**
- B-tree (default, equality/range)
- Hash (equality only, in-memory)
- GIN/GIST (JSON, full-text, PostGIS)
- BRIN (large sorted data, blocks)

**Composite index order:**
- Most selective first
- Equality → range

**Covering index** includes all columns in query (no table lookup).

---

### Avoid These Anti-patterns

❌ `SELECT *` — specify columns
❌ `WHERE column LIKE '%value%'` — full scan, no index use
❌ Functions in WHERE (`WHERE YEAR(date) = 2025` — breaks index) → `WHERE date >= '2025-01-01'`
❌ Correlated subqueries when JOIN works
❌ `NOT IN` with NULLs (use NOT EXISTS)
❌ Too many joins (>5 consider denormalizing or breaking)

---

### JOIN Types

**INNER JOIN** — matching rows both sides
**LEFT JOIN** — all left, matching right (NULL if none)
**RIGHT JOIN** — mirror of left
**FULL OUTER** — all rows both sides
**CROSS JOIN** — Cartesian product
**SELF-JOIN** — table join with itself

---

### GROUP BY Extensions

**ROLLUP** — subtotals at multiple levels
```
SELECT region, product, SUM(sales)
FROM orders
GROUP BY ROLLUP(region, product);
— Gives: (region,product), (region), () totals
```

**CUBE** — all combinations
**GROUPING SETS** — specific combinations

---

### HAVING vs WHERE
- WHERE: filter rows before aggregation
- HAVING: filter after aggregation

```
SELECT region, SUM(sales) as total
FROM orders
WHERE date >= '2025-01-01'
GROUP BY region
HAVING SUM(sales) > 10000;
```

---

## Transactions & Isolation Levels

### ACID
- Atomicity (all or nothing)
- Consistency (valid state)
- Isolation (concurrent transactions don't interfere)
- Durability (committed persists)

### Isolation Levels (PostgreSQL/MySQL)
- **READ UNCOMMITTED** — dirty reads (dirty)
- **READ COMMITTED** — default, non-repeatable reads possible
- **REPEATABLE READ** — consistent snapshot per transaction
- **SERIALIZABLE** — no phantom reads, strict (may cause serialization failures)

---

## Common SQL Tasks

### Pivot (Cross-tab)
```
SELECT *
FROM (
  SELECT product, month, sales FROM data
) src
PIVOT (
  SUM(sales) FOR month IN ('Jan', 'Feb', 'Mar')
) pvt;
```

### JSON handling (PostgreSQL)
```
SELECT data->>'name' as name, data->'address'->>'city' as city
FROM users;
```

---

## Query Tuning Checklist

- [ ] Use EXPLAIN ANALYZE to see execution plan
- [ ] Look for sequential scans (seq scan) — need index?
- [ ] Check join order (large tables first may be expensive)
- [ ] Avoid SELECT DISTINCT when not needed
- [ ] Use LIMIT with OFFSET for pagination (keyset pagination: WHERE id > last_id)
- [ ] Consider materialized views for complex recurring queries

---

## Resources

- **Books:** "SQL for Data Scientists" (Renée M. P. Teate), "The Art of SQL" (Stephane Faroult)
- **Practice:** LeetCode SQL (medium/hard), HackerRank, Mode Analytics SQL tutorial
- **Documentation:** Postgres docs excellent, "Use The Index, Luke" ( Markus Winand)

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
