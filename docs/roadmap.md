# Product and Engineering Roadmap

## F0 — Discovery & Architecture Audit
- Inspect InvCircles baseline and source systems.
- Audit ZonaFranca Digital Hub / TTN and Apex.DealFlow.
- Inventory repositories, runtime stack, APIs, data models, auth, tenancy, documents, workflows, financial/tokenization integrations, deployments, and operational constraints.
- Produce reuse matrix, context map, target architecture, ADRs, risks, and implementation backlog.
- **Exit:** architecture and stack decisions are evidence-based and approved.

## F1 — Circle Engine Core
- Circle configuration, lifecycle, membership, roles, invitations, permissions, audit events.
- Multi-tenant boundaries and circle-level settings.
- API contracts and admin primitives.

## F2 — Generic Business & Opportunity Engine
- Generic opportunity/project model, sponsors, evidence, documents, diligence, valuations, publication, access requests.
- Public read models and authenticated workflows.

## F3 — Mining Vertical
- Mining schemas, evidence taxonomy, diligence workflows, valuation inputs, search facets, and project presentation.
- Integrate certificate/report provenance and commercial/offtake evidence.

## F4 — Members & Business Office
- Operator workspace, member relationship management, diligence operations, tasks, and communication.

## F5 — Investor Network & Portfolio
- Investor profiles, mandates/preferences, opportunity matching, individual and diversified portfolio construction, reporting.

## F6 — TTN / Financial / Tokenization Integrations
- Integrate through adapters and explicit legal/operational boundaries.
- Reuse existing TTN/ZonaFranca capabilities rather than reimplementing them.

## F7 — Second Vertical
- Prove extension architecture with another sector without forking core.

## F8 — White-label Platform
- Tenant branding, domain configuration, configurable onboarding, localization, vertical packaging, and operator tooling.

## Cross-cutting from F0
- Multilingual architecture and Spanish/English support.
- AI-assisted translation with provider abstraction and human review.
- Security, privacy, auditability, observability, accessibility, and API versioning.
- Automated tests and CI/CD.

Phases may overlap only when dependencies and F0 findings support it. No production stack or application scaffolding is preselected before the audit.
