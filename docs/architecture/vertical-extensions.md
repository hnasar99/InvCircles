# Vertical Extensions

## Principle

The Circle Engine is sector-agnostic. A vertical package contributes domain vocabulary and behavior through explicit extension points; it does not own circle membership, investor identity, generic opportunities, permissions, or platform services.

## Extension contract

A vertical may register:
- Opportunity/project field groups and validation rules.
- Evidence/document types and metadata.
- Due-diligence checklists and workflow steps.
- Domain-specific metrics, valuation inputs, and risk dimensions.
- Search facets, filters, and presentation components.
- Optional integrations through provider-neutral adapters.

A vertical must not:
- Fork core entities or lifecycle logic.
- Create its own parallel user, member, role, or permission system.
- Couple generic investment workflows to one chain, token standard, wallet, custodian, or provider.
- Put sector-specific columns or assumptions into generic core tables unless explicitly justified by the architecture review.

## First vertical: Mining

Candidate mining-specific information includes:
- Mineral, commodity, deposit, location, concessions, and ownership/titular information.
- Geological and technical reports, including NI 43-101 or equivalent certifications where applicable.
- Mineral existence certificates, resource/reserve classifications, valuation reports, and their issuer/date/validity.
- Maps, photographs, videos, historical production, infrastructure, and operating status.
- Offtake and supply contracts, buyers, logistics, permits, and other commercial evidence.
- Due-diligence status, reviewer, provenance, objections, and version history.

Evidence must distinguish verified facts, issuer-provided claims, third-party reports, and pending review. Standards and classifications are recorded with jurisdiction, standard/version, effective date, and source; never normalize unlike standards into a false equivalence.

## Second-vertical test

The architecture is successful when a second vertical can be added by registering its schema, workflows, evidence types, and UI extension while reusing the same Circle Engine, generic opportunity model, identity, access, and platform services.
