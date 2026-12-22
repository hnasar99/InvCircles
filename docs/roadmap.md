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

## Reuse from ZonaFranca / TTN

See [the local component comparison](discovery/zonafranca-reuse.md). Prioritize the existing i18next pattern and language selector in F1. Adapt translation workflows for versioned project content in F2. Marketplace, investor and portfolio interfaces are candidates for selective adaptation in later phases. TTN integrations require explicit contracts in F6.

## Estado de implementación

F1 iniciado con un prototipo de dominio en Python sin dependencias externas. Incluye creación, configuración inicial, idiomas y transiciones de estado con pruebas unitarias. Quedan pendientes persistencia, interfaz de administración, membresías y la decisión del stack de aplicación. El prototipo no define el stack de producción.

F2 incorpora publicación de oportunidades. F3 incorpora la ficha minera. La ejecución de inversiones y las integraciones financieras corresponden a fases posteriores.

### Avance F1

El prototipo local permite crear, consultar, activar y cerrar círculos, y registrar y consultar membresías. Los datos persisten en JSON. Se verificaron las pruebas unitarias y el flujo de terminal. Quedan pendientes la interfaz web, las traducciones de interfaz y la elección de persistencia de producción.

### Incorporación de inversores

Contemplar KYC para personas y KYB para entidades según la actividad y la política aplicable. La membresía puede comenzar pendiente. Ver [incorporación de inversores](architecture/INVESTOR_ONBOARDING.md).

## App móvil del inversor

Recomendación Flutter basada en AW y TreasuryBox Mobile. La app empieza en F5 y se conecta con TTN en F6. Ver [referencias y alcance](architecture/MOBILE_APP.md).

### Prototipo visual

Se incorporó una interfaz web local con atlas, fichas, filtros, creación de círculos y proyectos, intereses y propuestas de cartera. La identidad Circa es provisional. La interfaz utiliza datos ficticios en el navegador. La integración con el backend y Flutter permanece pendiente. Ver [modelo multipaís](architecture/COUNTRY_MODEL.md).
