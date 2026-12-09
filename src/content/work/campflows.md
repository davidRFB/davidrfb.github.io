---
title: Campflows
summary: An AI-first workspace for agencies that run their clients’ social media, from proposal to report.
kind: product
order: 1
role: Co-founder & tech lead, Meriggiare Studio
period: Live · early access
url: https://campflows.app/en
urlLabel: campflows.app
stack: [Next.js, LLM pipelines, MCP server, Instagram API, Meta Ads API, TikTok API]
highlights:
  - AI drafts each client’s brand book from their Instagram, website and documents, and cites where every detail came from.
  - Posts are written in the brand’s voice, approved by the client through a link, and only approved posts get scheduled.
  - An MCP server lets Claude read briefs and draft posts inside an agency’s workspace. Drafts only; people publish.
image: ../../assets/work/campflows.png
imageAlt: Campflows homepage, “Your agency, automated with AI”, with a client folder showing a report ready to send.
---

## The problem

A social media agency runs every client across seven tools: the proposal in Canva, the brief in Notion, tasks in Trello, files in Drive, approvals on WhatsApp and numbers in a spreadsheet. Each new client multiplies the jumps, and most of the hours go to moving context between them rather than to the work itself.

## What we built

Campflows gives every client one folder that holds the whole lifecycle:

- **Sales.** Leads, proposals sent by link, and a client folder created the moment a lead is marked as won.
- **Brand.** The AI reads the client’s Instagram, website and documents and drafts a brand book, noting the source of each detail so the account manager can check it.
- **Content studio.** Slides, captions and hashtags drafted in the brand’s voice, including from the client’s own photos. Clients approve by link and comment directly on images.
- **Calendar.** Approved posts are scheduled to Instagram. Anything not approved doesn’t go out.
- **Results.** Daily Instagram and TikTok metrics, competitor comparisons, Meta Ads analysis with recommendations, and reports with an AI-written audio summary.

## Engineering choices

**Human approval is part of the data model.** AI-generated content is labelled as such and has to pass through a person before it reaches a client or a feed. That rule lives in the product, not in a policy document.

**AI where agencies already work.** Campflows exposes an MCP server, so an account manager can ask Claude to read a client’s brief and brand profile and draft posts straight into the workspace. The server can save drafts but can’t publish them.

**Integrations first.** Instagram publishing and metrics and Meta Ads analysis ship today, and TikTok metrics are live. LinkedIn and a Canva handoff are next.
