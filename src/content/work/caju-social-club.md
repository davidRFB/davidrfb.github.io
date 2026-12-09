---
title: Caju Social Club
summary: A community for Brazilian women in Europe, on the web, iOS and Android, in three languages.
kind: product
order: 3
role: Founder & full-stack developer
period: 2025 – now
url: https://cajusocialclub.com
urlLabel: cajusocialclub.com
stack: [Vite, JavaScript, Supabase, PostgreSQL, Row-Level Security, Android, iOS]
highlights:
  - One PostgreSQL data model on Supabase serves the web app and the native Android and iOS apps.
  - Row-Level Security policies scope every query to the signed-in member at the database layer.
  - Events, cities, partners and member profiles in Portuguese, Spanish and English.
image: ../../assets/work/caju.png
imageAlt: Caju Social Club homepage, “sua embaixada afetiva na europa”, listing Madrid, Barcelona and Paris.
---

## The idea

Caju creates offline connection for Brazilian women living in Europe: events in Madrid, Barcelona and Paris, a partner network, trips, and a community that starts on WhatsApp and continues in person. I founded it and built the whole platform on my own.

## Architecture

- **Clients.** A responsive web app plus native Android and iOS apps.
- **Backend.** Supabase (PostgreSQL, Auth and REST) shared by all three clients, so a feature ships to web and mobile from one schema and one API contract.
- **Security.** Row-Level Security policies on every table that holds member data, so isolation is enforced by the database, not by each client remembering to filter.
- **Auth.** Supabase Auth with session handling on every platform.

## Data

I designed the relational schema for members, interests, events and registrations, and the queries behind event filtering and interest-based recommendations. On top of it sits an analytics layer covering attendance, engagement and growth, which decides what the community does next.
