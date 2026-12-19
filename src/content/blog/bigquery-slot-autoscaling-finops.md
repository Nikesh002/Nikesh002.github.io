---
title: "BigQuery On-Demand vs Enterprise Slot Autoscaling: A Real FinOps Decision Matrix"
description: "When should you move off per-TiB on-demand pricing onto BigQuery Editions autoscaling? A step-by-step framework using historical slot-ms metrics."
pubDate: 2026-10-08
category: "BigQuery"
tags: ["BigQuery", "FinOps", "SQL", "Architecture"]
readingTime: "10 min read"
featured: false
repoUrl: "https://github.com/Nikesh002"
---

Switching BigQuery from **on-demand ($6.25/TiB)** to **capacity-based Editions (Standard, Enterprise, Enterprise Plus)** is one of the highest-leverage FinOps decisions a Google Cloud Data Engineer makes—and also one of the easiest to miscalculate if you only look at total monthly spend.

## Understanding What Actually Drives Slot Economics

On-demand pricing bills purely on **bytes scanned** (with up to 2,000 shared slots). Editions pricing bills on **slot-hours consumed**, with autoscaling stepping up in 50-slot increments and a 1-minute minimum charge per scale event.

| Workload Profile | Better Fit | Why |
| --- | --- | --- |
| Spiky ad-hoc exploration, low scan volume | **On-Demand** | Paying per TiB avoids idle slot minimums |
| Heavy scheduled ELT / dbt / ML SQL with large scans | **Enterprise Autoscaling** | Complex joins scan TBs cheaply when slot-bounded |
| Strict SLA interactive BI dashboards | **Enterprise + Baseline Slots** | Eliminates cold autoscaling lag & adds BI Engine |
| Multi-region DR + CMEK + compliance | **Enterprise Plus** | Required for managed disaster recovery & Assured Workloads |

## Calculating Your Break-Even Point from `INFORMATION_SCHEMA`

Before committing a single dollar, compute your **bytes-per-slot-hour ratio** over the last 30 days:

```sql
WITH daily_usage AS (
  SELECT
    DATE(creation_time) AS usage_date,
    SUM(total_bytes_billed) / POW(1024, 4) AS tb_billed,
    SUM(total_slot_ms) / 3600000 AS slot_hours
  FROM `region-us`.INFORMATION_SCHEMA.JOBS_BY_PROJECT
  WHERE creation_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
    AND job_type = 'QUERY'
    AND state = 'DONE'
  GROUP BY 1
)
SELECT
  ROUND(AVG(tb_billed), 2) AS avg_daily_tb,
  ROUND(AVG(slot_hours), 1) AS avg_daily_slot_hours,
  ROUND(SUM(tb_billed) * 6.25, 2) AS est_ondemand_usd_30d,
  ROUND(SUM(slot_hours) * 0.06, 2) AS est_enterprise_payg_usd_30d
FROM daily_usage;
```

> **Key insight:** You don't have to move the entire organization to one billing model! Put heavy scheduled **dbt / ETL projects** into a dedicated **Enterprise autoscaling reservation**, while keeping exploratory analyst sandboxes on **On-Demand** with strict `maximum_bytes_billed` guardrails.

## Setting Safe Reservation Guardrails

1. **Isolate ETL from BI**: Create separate reservations (`etl-res`, `bi-res`) so a runaway backfill never starves executive Looker dashboards.
2. **Start with `baseline = 0` and `max_slots = 400`** for batch ETL reservations; observe P95 concurrency for two weeks before buying 1-year commitments.
3. **Enable idle slot sharing** across reservations in the same admin project so unused BI slots automatically accelerate overnight dbt builds.
