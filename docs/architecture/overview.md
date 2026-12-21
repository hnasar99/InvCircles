# Architecture Overview

## Goal

Build a reusable platform for creating and operating investment circles around real-economy opportunities. Mining is the first vertical, not the platform's domain boundary.

## Logical layers

1. **Circle Engine Core** — circle identity, configuration, lifecycle, membership, roles, permissions, governance primitives, invitations, and activity.
2. **Generic Opportunity Engine** — opportunities/projects, sponsors, evidence, documents, due diligence, valuations, commercial relationships, status, and publication.
3. **Vertical Extensions** — domain-specific schemas, validation, workflows, scoring, and presentation. Mining is the first extension.
4. **Investor Network** — investor profiles, eligibility/KYC integration points, preferences, mandates, access requests, and relationship management.
5. **Investment & Portfolio** — investment expressions, allocations, portfolio composition, commitments, and reporting; legal execution and regulated functions remain behind explicit integrations.
6. **Shared Platform Services** — identity, notifications, document storage, audit trail, search, localization, translation, analytics, and administration.
7. **External Integrations** — adapters for TTN/ZonaFranca Digital Hub, financial rails, tokenization, custody, identity, signing, and blockchain networks.

## Architectural rules

- A vertical may extend generic entities but must not fork or duplicate the Circle Engine.
- Core domain logic must not import vertical-specific packages.
- Integrations are ports/adapters with provider-neutral contracts.
- Public read models and authenticated workflows are separate access surfaces.
- API contracts are first-class and versioned.
- Every material action and sensitive evidence change is auditable.
- Do not assume a token, blockchain, custody model, or legal investment instrument is mandatory for every circle.

## User journeys

- Anonymous visitor: browse published circles and public opportunities.
- Registered member: request access to restricted information, maintain an investor profile, follow opportunities.
- Investor: express interest, review permitted diligence, build individual or diversified portfolio proposals.
- Circle operator: configure circle, curate opportunities, manage members, diligence, publication, and workflows.
- Platform operator: manage verticals, tenants, integrations, policies, and platform-wide services.

## Discovery gate

Do not select framework, database, hosting, or rewrite existing services until F0 audits the source repositories and identifies reusable components, data models, APIs, auth, deployment, and operational constraints.
