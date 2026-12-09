---
title: Computer vision in production
summary: Data and MLOps for Gambooza’s food-waste vision products, fed by client sites across Spain.
kind: product
order: 2
role: Data & MLOps engineer, Gambooza
period: 2025 – 2026
stack: [Python, PostgreSQL, YOLO, Segmentation, Docker, GCP, Drift monitoring, WhatsApp reporting]
highlights:
  - Owned the pipelines that ingest images over HTTP from distributed client sites, then clean and transform them for training and inference.
  - Kept regression, classification, detection and segmentation models reliable with drift analysis in production.
  - Built agentic reporting that sends model-driven insights to clients over WhatsApp, tied into monetization workflows.
stat:
  value: "~150"
  label: client sites across Spain feeding the pipelines
---

## The context

Gambooza builds computer-vision products for food-waste applications. Cameras at client sites across Spain send images that feed several models: regression, classification, object detection and segmentation. The models are only as good as the data reaching them, and every new client adds a new site, new lighting and new edge cases.

## What I owned

- **Ingestion.** Pipelines that receive data over HTTP from distributed client sites, then clean, validate and transform it before it reaches training or inference.
- **Scaling with onboarding.** Planning and provisioning compute for each new client, so the system grew to around 150 clients without the pipeline becoming the bottleneck.
- **Models.** Developing YOLO and segmentation models for the food-waste use cases.
- **Reliability.** Drift analysis across the models in production, so changes in what cameras see are caught before they show up as wrong numbers in a client report.

## Getting insights to the people who use them

Clients don’t log in to dashboards; they read WhatsApp. I built agentic reporting that turns model output into short, readable insights and delivers them there, connected to the company’s monetization workflows.
