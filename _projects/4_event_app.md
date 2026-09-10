---
layout: page
title: Caju Social Club
description: Multi-platform community & event platform (web, Android, iOS) — designed and built end to end
importance: 1
img: assets/img/caju.png
category: software
---

## Caju Social Club

**Live**: [cajusocialclub.com](https://cajusocialclub.com) · Android · iOS

### Overview

I founded, designed and built Caju Social Club as the sole full-stack developer: a community and event platform where members create profiles, pick their interests, discover events and register for them. It runs as a responsive web app and as native apps on Android and iOS, all backed by a single PostgreSQL data model.

### Architecture

- **Clients**: Web (JavaScript, responsive UI), Android app, iOS app
- **Backend**: Supabase (PostgreSQL + Auth + REST) shared across all clients
- **Database**: PostgreSQL with Row-Level Security (RLS) policies for per-user data isolation
- **Auth**: Supabase Auth with secure session management on every platform

### Data Engineering

- Architected the relational schema for users, interests, events and registrations
- Wrote RLS policies so every query is scoped to the authenticated user at the database layer
- Designed efficient queries for event filtering, interest-based recommendations and user matching
- Built the analytics layer (attendance, engagement, growth) used to make product decisions
- Kept one schema and one API contract serving three clients, so features ship to web and mobile together

### Technologies

`JavaScript` `Supabase` `PostgreSQL` `SQL` `Row-Level Security` `REST APIs` `Android` `iOS`
