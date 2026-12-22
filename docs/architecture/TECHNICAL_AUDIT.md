# Technical discovery — InvCircles

## Scope and evidence

This discovery covers the files present in the InvCircles workspace on 22 December 2026. The source applications are described in `docs/discovery/audit-scope.md` and `docs/discovery/reuse-matrix.md`. Their findings are historical inputs, not independently verified in this workspace.

## Current baseline

InvCircles contains a README and documentation covering product direction, logical architecture, vertical extensions, localization and the roadmap. No application source, package manifest, database schema, migrations, test suite or deployment configuration is present in the visible project files. No runtime stack can be established from this baseline.

| Capability | Status in InvCircles | Evidence |
|---|---|---|
| Product and architecture direction | IMPLEMENTED as documentation | README and architecture documents |
| Circle lifecycle and membership | PLANNED | overview and roadmap |
| Opportunity registry and publication | PLANNED | overview and roadmap |
| Mining extension | PLANNED | vertical-extensions.md |
| Locale settings and content translation | PLANNED | i18n-ai-translation.md |
| External integrations | UNKNOWN | Source-system references only |
| Application runtime and persistence | MISSING | No application or schema files found |

## Source systems

The owner identifies ZonaFranca Digital Hub as the TTN-related source and comapex as Apex.DealFlow. They describe React, Vite and TypeScript in both systems, Supabase in ZonaFranca and a placeholder Drizzle schema in comapex. Confirm these observations against current source code before selecting a stack or promising reuse.

## Findings

The project has a product direction and proposed boundaries. It has no running Circle Engine in this workspace. The next discovery activity is to map actual source-system business entities, contracts, integration ownership and localization behavior. Repository access and runtime behavior have not been verified in this pass.

## Constraints

No application code, dependencies or migrations were added during this discovery.
