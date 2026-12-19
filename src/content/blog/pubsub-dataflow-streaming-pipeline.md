---
title: "Building an Exactly-Once Streaming Pipeline with Pub/Sub, Dataflow, and BigQuery Storage Write API"
description: "How to eliminate duplicate rows, route malformed JSON cleanly to dead-letter queues, and cut streaming ingestion costs by switching from legacy insertAll to Storage Write API."
pubDate: 2026-11-04
category: "Dataflow"
tags: ["Dataflow", "Apache Beam", "Pub/Sub", "Streaming", "BigQuery"]
readingTime: "14 min read"
featured: true
repoUrl: "https://github.com/Nikesh002"
course:
  slug: "dataflow-apache-beam-handbook"
  title: "Streaming Pipelines with Pub/Sub & Dataflow"
  lesson: 9
  totalLessons: 22
  module: "Module 3 of 4 · Free"
---

When teams move from nightly batch loads to real-time analytics on Google Cloud, two issues show up in the first week: **duplicate records** during worker retries and **unexpected streaming insert bills** from BigQuery's legacy `tabledata.insertAll` endpoint.

By pairing **Cloud Pub/Sub** with **Apache Beam on Dataflow** and BigQuery's **Storage Write API (`STORAGE_WRITE_API`)**, you get end-to-end exactly-once semantics at half the ingestion cost—plus built-in schema validation.

## Reference Streaming Architecture

A resilient GCP streaming topology separates happy-path ingestion from poison-pill recovery:

1. **Ingress (`Pub/Sub`):** Producers publish Avro or JSON payloads to a schema-enforced topic with an explicit `event_id` attribute.
2. **Processing (`Dataflow Streaming Engine`):** Apache Beam parses payloads, validates business invariants, enriches metadata, and splits invalid events into a tagged side output.
3. **Sink (`BigQuery Storage Write API`):** Valid rows commit via multiplexed gRPC streams using `STORAGE_WRITE_API` with `num_storage_write_api_streams` and `triggering_frequency`.
4. **Dead-Letter Queue (`Pub/Sub DLQ` + `GCS`):** Malformed payloads land in a dedicated dead-letter topic and raw error table for replay without stalling the main pipeline.

## Why Storage Write API Beats Legacy `STREAMING_INSERTS`

| Feature | Legacy `STREAMING_INSERTS` | `STORAGE_WRITE_API` (Exactly-Once) |
| --- | --- | --- |
| Protocol | REST JSON (`insertAll`) | Bidirectional gRPC Protobuf |
| Duplicate protection | Best-effort `insertId` (~1 min window) | Deterministic Beam state + offset commits |
| Cost profile | Higher per-GB streaming surcharge | ~50% lower + 2 TiB/month free tier |
| Throughput scaling | Per-table quota ceilings | High-throughput multiplexed streams |

> **Watch out for triggering frequency:** With `STORAGE_WRITE_API` in Python or Java Beam, setting `triggering_frequency=5` seconds balances low end-to-end latency with healthy batch sizes on the gRPC stream.

## Apache Beam Python Implementation with Dead-Letter Routing

Here is a clean, production-shaped `DoFn` using tagged outputs so bad JSON never triggers an infinite worker retry loop:

```python
import json
from datetime import datetime, timezone
import apache_beam as beam
from apache_beam.io.gcp.bigquery import WriteToBigQuery, BigQueryDisposition
from apache_beam.options.pipeline_options import PipelineOptions


class ParseAndValidateEvent(beam.DoFn):
    DEAD_LETTER_TAG = "dead_letter"

    def process(self, element: bytes):
        try:
            record = json.loads(element.decode("utf-8"))
            if "event_id" not in record or "event_ts" not in record:
                raise ValueError("Missing required keys: event_id or event_ts")

            yield {
                "event_id": str(record["event_id"]),
                "event_ts": record["event_ts"],
                "tenant_id": record.get("tenant_id", "unknown"),
                "event_name": record.get("event_name", "unspecified"),
                "ingested_at": datetime.now(timezone.utc).isoformat(),
            }
        except Exception as exc:
            yield beam.pvalue.TaggedOutput(
                self.DEAD_LETTER_TAG,
                {
                    "raw_payload": element.decode("utf-8", errors="replace"),
                    "error_message": str(exc),
                    "failed_at": datetime.now(timezone.utc).isoformat(),
                },
            )


def run(argv=None):
    options = PipelineOptions(argv, streaming=True, save_main_session=True)
    with beam.Pipeline(options=options) as p:
        parsed = (
            p
            | "ReadPubSub" >> beam.io.ReadFromPubSub(
                subscription="projects/my-gcp-proj/subscriptions/events-sub"
            )
            | "ParseValidate" >> beam.ParDo(ParseAndValidateEvent()).with_outputs(
                ParseAndValidateEvent.DEAD_LETTER_TAG, main="valid"
            )
        )

        (
            parsed.valid
            | "WriteBigQuery" >> WriteToBigQuery(
                table="my-gcp-proj:analytics_prod.web_events",
                method="STORAGE_WRITE_API",
                triggering_frequency=5,
                write_disposition=BigQueryDisposition.WRITE_APPEND,
                create_disposition=BigQueryDisposition.CREATE_NEVER,
            )
        )

        (
            parsed.dead_letter
            | "WriteDeadLetter" >> WriteToBigQuery(
                table="my-gcp-proj:analytics_prod.web_events_dlq",
                method="STORAGE_WRITE_API",
                triggering_frequency=15,
                write_disposition=BigQueryDisposition.WRITE_APPEND,
                create_disposition=BigQueryDisposition.CREATE_NEVER,
            )
        )
```

## Operational Guardrails for Streaming Engine

- **Enable Streaming Engine (`--enable_streaming_engine`)**: Offloads shuffle and persistent state to Google-managed backend storage so worker VMs stay small and autoscale smoothly.
- **Set `--max_num_workers` explicitly**: Prevents runaway autoscaling during downstream quota errors or sudden replay bursts.
- **Alert on `data_watermark_age` and DLQ count**: A growing watermark age is your earliest signal of backpressure or stuck user code.
