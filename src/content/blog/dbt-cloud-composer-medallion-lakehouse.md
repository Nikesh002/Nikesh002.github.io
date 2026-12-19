---
title: "Medallion Architecture on BigQuery with dbt Core and Cloud Composer 3"
description: "Designing Bronze, Silver, and Gold datasets on BigQuery with incremental merge strategies, dbt data contracts, and clean Airflow DAG orchestration on Cloud Composer 3."
pubDate: 2026-10-21
category: "Cloud Composer"
tags: ["dbt", "Cloud Composer", "BigQuery", "Airflow", "Data Modeling"]
readingTime: "11 min read"
featured: true
repoUrl: "https://github.com/Nikesh002"
course:
  slug: "dbt-composer-modern-elt"
  title: "Modern ELT with dbt & Cloud Composer"
  lesson: 3
  totalLessons: 18
  module: "Module 1 of 4 · Free"
---

A well-structured BigQuery warehouse shouldn't feel like a graveyard of `final_v2_fixed` tables. Combining the **Medallion pattern (Bronze → Silver → Gold)** with **dbt Core** and **Cloud Composer 3** gives data teams clear ownership boundaries, automated schema contracts, and predictable incremental compute costs.

## Structuring Datasets Around Ownership Boundaries

Map each Medallion tier to its own BigQuery dataset (or separate GCP project in regulated environments) so IAM permissions stay simple:

| Layer | Dataset | Modeling Style | Typical Consumers |
| --- | --- | --- | --- |
| **Bronze** | `raw_landing` | Append-only raw JSON/Parquet, exact source fidelity | Ingestion jobs & data engineers |
| **Silver** | `core_conformed` | Deduplicated, typed, partitioned incremental entities | Analytics engineers & ML pipelines |
| **Gold** | `mart_revenue` | Star-schema facts, dimensions & pre-aggregated KPIs | Looker, BI dashboards & executives |

## Writing Cost-Aware Incremental dbt Models on BigQuery

The #1 mistake in dbt on BigQuery is running a `merge` incremental model without pruning the **destination** table partitions. Without static or dynamic partition bounds, BigQuery scans the entire target table on every merge!

Use `incremental_strategy='insert_overwrite'` for time-partitioned fact tables:

```sql
{{
  config(
    materialized='incremental',
    incremental_strategy='insert_overwrite',
    partition_by={
      "field": "order_date",
      "data_type": "date",
      "granularity": "day"
    },
    cluster_by=['country_code', 'channel'],
    require_partition_filter=true,
    on_schema_change='fail'
  )
}}

WITH staged AS (
  SELECT
    order_id,
    DATE(created_at) AS order_date,
    customer_id,
    country_code,
    channel,
    CAST(gross_amount_cents AS NUMERIC) / 100 AS gross_revenue_usd,
    updated_at
  FROM {{ ref('stg_orders') }}
  {% if is_incremental() %}
    WHERE DATE(created_at) >= DATE_SUB(CURRENT_DATE(), INTERVAL 3 DAY)
  {% endif %}
)

SELECT *
FROM staged
QUALIFY ROW_NUMBER() OVER (
  PARTITION BY order_id
  ORDER BY updated_at DESC
) = 1
```

Why `insert_overwrite` shines here:
- Replaces only the touched 3-day rolling window of partitions atomically.
- Avoids full-table `MERGE` joins and keeps `QUALIFY` deduplication fast and readable.
- `on_schema_change='fail'` prevents silent breaking schema drift from hitting Looker.

## Orchestrating dbt Cleanly on Cloud Composer 3

On Cloud Composer 3, avoid running heavy `dbt` CLI invocations inside the Airflow scheduler process. Instead, execute your containerized dbt image via `KubernetesPodOperator` (or Cloud Run Jobs) with **Workload Identity** so Python dependencies never clash with Composer's Airflow environment:

```python
from datetime import datetime, timedelta
from airflow import DAG
from airflow.providers.google.cloud.operators.cloud_run import (
    CloudRunExecuteJobOperator,
)

default_args = {
    "owner": "data-platform",
    "retries": 2,
    "retry_delay": timedelta(minutes=5),
}

with DAG(
    dag_id="medallion_daily_dbt_build",
    start_date=datetime(2026, 1, 1),
    schedule="0 4 * * *",
    catchup=False,
    default_args=default_args,
    tags=["dbt", "bigquery", "medallion"],
) as dag:
    run_silver = CloudRunExecuteJobOperator(
        task_id="dbt_build_silver",
        project_id="my-gcp-data-prod",
        region="us-central1",
        job_name="dbt-runner-prod",
        overrides={
            "container_overrides": [
                {"args": ["build", "--select", "path:models/silver"]}
            ]
        },
    )

    run_gold = CloudRunExecuteJobOperator(
        task_id="dbt_build_gold",
        project_id="my-gcp-data-prod",
        region="us-central1",
        job_name="dbt-runner-prod",
        overrides={
            "container_overrides": [
                {"args": ["build", "--select", "path:models/gold"]}
            ]
        },
    )

    run_silver >> run_gold
```

> **Tip:** Delegating dbt execution to Cloud Run Jobs lets you scale down Composer 3 worker sizing while keeping isolated Docker images, exact dbt versions, and clean per-run logs in Cloud Logging.
