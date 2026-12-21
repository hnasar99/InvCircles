# Discovery Audit Scope

## Repositories and systems

- **InvCircles** — new product repository and target architecture (hnasar99/InvCircles, public, main).
- **ZonaFranca Digital Hub** — shared source system for ZonaFranca and TTN / TokenizaTuNegocio (hnasar99/zonafranca-digital-hub, private, main).
- **Apex.DealFlow / Commodities** — deal-flow source system identified in the accessible GitHub workspace as hnasar99/comapex (private, main). Product/repository naming should be confirmed by the owner, but the application routes and domain code strongly match a commodity deal-flow workflow.

## Initial findings (2026-12-21)

### ZonaFranca Digital Hub / TTN

- Frontend stack: Vite, React 18, TypeScript, Tailwind, shadcn/ui, React Router, TanStack Query.
- Supabase is used for backend/data integration; repository contains Supabase migrations, generated database types, and Edge Functions.
- The app already contains multiple product areas, including TTN, investor, fideicomiso, crowdfunding, funds, commerce, Fluuix, ZonaBank, supply-chain and traceability.
- Existing domain/platform capabilities include marketplace/order-book and matching-engine interfaces, compliance/rule engines and provider adapters, custody interfaces/providers, multichain abstractions, tokenization and Solidity contracts.
- Existing internationalization uses i18next/react-i18next with modular translation dictionaries for Spanish, English, Portuguese, Italian, French, German, and Chinese.
- Existing investment-adjacent routes and modules include investor dashboard routes, TTN marketplace, fideicomiso, crowdfunding, funds, and investor narration. These need deeper schema/workflow review before reuse decisions.
- Repository includes a tracked .env file at its root. Do not read or copy its contents into this project; verify it contains no live secrets and rotate any credentials if necessary.

### Apex.DealFlow / Commodities (hnasar99/comapex candidate)

- Frontend stack: Vite, React 18, TypeScript, Tailwind, shadcn/ui, React Router, TanStack Query.
- Application routes indicate a commodity deal workflow: public landing and deal creation, request access, deal room, trader portal/dashboard, operator console and schedule.
- Domain code includes commodity catalogs, commodity names, geography, pricing references, trade document references, stage rules, and bilingual labels.
- Deal lifecycle code models stages OPEN, DRAFT, LOCKED, SPA, LC, SHIPMENT, and DELIVERED, with role-based blockers and required documents such as LOI, NCNDA, SPA, LC, BL, COO, and invoice.
- Translation assets include large bilingual/multilingual dictionaries and auto-translation-related UI. The source-of-truth/version/review lifecycle requires deeper audit.
- Drizzle schema file is currently a generated placeholder; inspect actual persistence/backend setup and migrations before assuming database ownership.

## Audit checklist

For each source repository/system, document:
- Repository URL, default branch, access level, active branches, recent activity, maintainers.
- Languages, frameworks, runtime versions, package/build tooling.
- Application boundaries, modules, shared libraries, generated code.
- API routes/contracts, events, webhooks, external consumers.
- Database schemas, migrations, tenant model, seed data, data ownership.
- Identity/authentication, roles, permissions, KYC/AML integration points.
- File/document storage, metadata, evidence, versioning, search.
- Business entities and workflows relevant to circles/opportunities/investors.
- Financial rails, wallets, tokenization, custody, signing, chain adapters.
- Localization/i18n and translation mechanisms.
- Tests, CI/CD, hosting, observability, secrets/configuration, operational risks.
- License, dependencies, security posture, technical debt, and maintainability.

## Required outputs

1. System context diagram and bounded-context map.
2. Reuse matrix: reuse as-is, wrap with adapter, refactor, replace, or do not reuse.
3. Canonical domain model and source-of-truth map.
4. API/integration contracts and ownership boundaries.
5. Stack recommendation grounded in repository evidence.
6. Architecture Decision Records (ADRs).
7. Phased implementation backlog with dependencies and acceptance criteria.
8. Risk register and unresolved questions.

## Guardrails

- Do not duplicate Circle Engine concepts inside vertical modules.
- Do not copy sensitive production data or secrets into InvCircles.
- Do not duplicate existing financial/tokenization capabilities until their contracts and limitations are understood.
- Keep legal structuring and regulated investment execution as explicit workflows/integrations, not implicit platform promises.
- Treat repository observations as preliminary until routes, schemas, RLS policies, functions, and integration code are reviewed in depth.

## Current status

Repository access is working. Initial reconnaissance is complete for the two source systems. F0 remains in progress: deeper data/API/security review and a validated reuse matrix are required before stack and scaffolding decisions.
