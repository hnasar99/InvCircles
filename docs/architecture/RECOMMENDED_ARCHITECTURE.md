# Recommended target architecture

## Direction

Start with a modular application whose boundaries follow business responsibilities. Choose the runtime, database and hosting after validating integration requirements and documenting the decision. A single deployable application is the initial recommendation, subject to that decision.

```text
Public marketplace / Member workspace / Operator workspace
                         |
                  Application API
                         |
       Circle Engine ---- Opportunity Engine
             |                   |
       Memberships          Mining extension
             |                   |
       Shared localization, documents and activity
                         |
               Integration adapters
                /                 \
        ZonaFranca / TTN       comapex
```

## Ownership

- Circle Engine owns circles, configuration, membership and lifecycle.
- Opportunity Engine owns project descriptions, publication and evidence references. Add domain fields only when needed by a vertical.
- Mining owns mineral vocabulary, project stages, geological evidence and mining-specific validation.
- Localization owns source-language metadata, translation versions, review status and locale formatting.
- External systems retain ownership of their original records and operations. Establish explicit contracts before synchronization.

## First milestone

F1 delivers circle configuration, lifecycle and membership. A second circle can be configured without duplicating application code. Spanish and English interface labels belong to F1. Publishing opportunities belongs to F2, with mining-specific fields in F3.

## Decisions pending

Choose the application stack, persistence approach and identity integration after validating source-system contracts. Decide which system owns each shared business record. Keep financial execution and token issuance outside the initial milestone.
