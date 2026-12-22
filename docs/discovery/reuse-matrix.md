# Preliminary Reuse Matrix

Status: initial repository reconnaissance only. Each candidate below requires code-level and runtime validation before implementation.

| Capability | Source | Preliminary disposition | Rationale / next validation |
|---|---|---|---|
| Circle configuration, lifecycle, membership and governance | InvCircles | Build in Circle Engine | No existing circle engine has yet been established as canonical. Keep this reusable and sector-neutral. |
| Generic opportunity/project registry | ZonaFranca Digital Hub + Apex.DealFlow | Canonicalize in InvCircles; integrate/import through adapters | Existing investment-adjacent and deal records differ by purpose. Map entities and ownership before deciding whether to reuse a model. |
| Mining-specific project data and diligence | Apex.DealFlow + new Mining extension | Build as vertical extension | Commodity trading deals are not the same domain as mine/project investment. Reuse evidence/document primitives, not trade-stage semantics. |
| Commodity catalog, commodity codes, trade references | Apex.DealFlow | Reuse selectively through reference-data adapter/package | Valuable domain catalogs, but avoid making commodity-trade assumptions mandatory in the generic opportunity model. |
| Deal room, counterparty access, trade workflow | Apex.DealFlow | Reuse patterns; do not embed directly in Circle Core | Its trade lifecycle is transaction-specific, not a universal investment-circle lifecycle. |
| Investor/member journeys and narration | ZonaFranca Digital Hub | Reuse selectively after schema/API review | Existing investor routes, investor narration and TTN/fideicomiso/funds modules may contain useful UX and domain primitives. |
| Identity, authentication and authorization | Both source systems | Integrate/standardize behind identity port | Inspect Supabase auth, role models, RLS policies and cross-app identity constraints. Do not create parallel accounts casually. |
| Document/evidence storage and provenance | Both source systems | Reuse storage/integration patterns; define canonical evidence model | Need compare upload, access control, metadata, versioning, signatures, NFT anchoring and retention. |
| Compliance/KYC provider adapters and jurisdiction rules | ZonaFranca Digital Hub | Integrate via adapter; reuse where legally appropriate | Existing compliance engine and provider adapters are significant assets. Review policies, supported jurisdictions, security and licensing. |
| Tokenization, contracts, custody and multichain | ZonaFranca Digital Hub | Integrate via adapters; do not rebuild in InvCircles | Existing multichain, custody, tokenization and Solidity code should remain in its source bounded context unless a deliberate extraction is justified. |
| Marketplace/order matching | ZonaFranca Digital Hub | Defer; optional integration | Secondary trading/order-book capability is not required for initial project discovery and investor-circle workflows. |
| Translation dictionaries and i18n | Both source systems | Reuse architecture/patterns, not necessarily all dictionaries | i18next and extensive locale assets exist. Add content versioning, stale translation detection and review metadata at the platform content layer. |
| AI-assisted translation | Both source systems | Audit before reuse; provider-neutral adapter in InvCircles | Existing UI/assets suggest translation automation, but provider, prompt, provenance and approval behavior need inspection. |
| Commodity project/deal information | Apex.DealFlow | Import/adapter candidate | Preserve source identifiers and provenance; distinguish trade deals from investable mining projects. |
| Analytics/reporting | Both source systems | Reuse selectively | Map metrics and authorization before sharing investor-facing numbers. |

## Architectural boundary

InvCircles owns circles, generic opportunities, investor/member relationships, diligence orchestration, portfolios and the experience layer. ZonaFranca Digital Hub remains the source for TTN, tokenization, compliance, custody and financial/blockchain capabilities. Apex.DealFlow remains the source for commodity trade deal-flow and its trade-specific workflows. Integrations should be explicit, versioned, least-privilege and auditable.

## Open validation items

- Apex.DealFlow repository identity confirmed by the owner: https://github.com/hnasar99/comapex.
- Inspect Supabase schema, RLS, Edge Functions, storage policies and API consumers in ZonaFranca Digital Hub.
- Inspect actual persistence and backend services in comapex; drizzle/schema.ts is currently a placeholder.
- Establish canonical identity and document/evidence ownership.
- Validate whether project investment workflows already exist in ZonaFranca's investor/fideicomiso/funds areas and what can be safely reused.

## Local follow-up

See [ZonaFranca reuse](zonafranca-reuse.md) for specific source paths, roadmap mapping and limitations of the static review.
