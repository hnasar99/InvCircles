# Discovery Audit Scope

## Repositories and systems

- **InvCircles** — new product repository and target architecture.
- **ZonaFranca Digital Hub** — also the existing TTN / TokenizaTuNegocio foundation, per project owner.
- **Apex.DealFlow** — Commodities / deal-flow source system, per project owner.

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

- Do not assume that repository names map to GitHub owner/repo slugs.
- Do not infer implementation details from product descriptions alone.
- Do not copy sensitive production data into InvCircles.
- Do not duplicate existing financial/tokenization capabilities until their contracts and limitations are understood.
- Keep legal structuring and regulated investment execution as explicit workflows/integrations, not implicit platform promises.

## Current access status

Repository URLs for ZonaFranca Digital Hub and Apex.DealFlow are still required to perform the code-level audit. The project owner has identified these as the correct source systems, but their GitHub owner/repository slugs have not yet been confirmed.
