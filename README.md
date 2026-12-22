# Investment Circles

Reusable infrastructure to create and operate investment circles around real-economy opportunities.

## Product direction

Investment Circles is a reusable platform, not a mining-only application. Mining is the first vertical; the same Circle Engine should later support agriculture, energy, infrastructure, and other sectors without rebuilding the core.

## Architecture principles

- **Reusable Circle Engine:** circle lifecycle, membership, governance, access, workflows, and configuration belong to the core.
- **Generic opportunity engine:** projects, opportunities, due diligence, documents, valuations, and investment theses are modeled independently of any vertical.
- **Vertical extensions:** mining-specific data and workflows live in a Mining module, not in the core.
- **API-first:** public pages, investor experiences, administration, and integrations consume stable APIs.
- **Internationalization from day one:** locale-aware content and UI, with source-language content separated from translations.
- **AI-assisted translation:** provider-independent translation workflow, version tracking, stale-translation detection, and human review.
- **Integration boundaries:** financial, custody, tokenization, identity, and blockchain capabilities are accessed through adapters. The core must not depend on a specific chain, wallet, or provider.

## Initial experience

- Public opportunity/project pages can be explored without an account.
- Authentication is required for confidential information requests and investment workflows.
- Members may evaluate an individual opportunity or a diversified portfolio.
- Due-diligence evidence, legal structure, valuations, certifications, and commercial relationships are represented with provenance and review status.

## Roadmap

See [docs/roadmap.md](docs/roadmap.md).

## Architecture

See [docs/architecture/overview.md](docs/architecture/overview.md) and [docs/architecture/vertical-extensions.md](docs/architecture/vertical-extensions.md).

## Status

F1 has started with a dependency-free Python domain prototype for circle configuration and lifecycle. The production application stack and integration contracts remain undecided.

Run domain tests with `python3 -m unittest discover -s tests -v`. The Python prototype uses local JSON persistence. A separate visual prototype is available below.

## Probar el prototipo local

```bash
python3 -m invcircles create --name "Mining Investment Circle" --vertical mining
python3 -m invcircles list
python3 -m invcircles activate ID_DEL_CIRCULO
python3 -m invcircles member-add ID_DEL_CIRCULO empresa-demo --type sponsor
python3 -m invcircles members ID_DEL_CIRCULO
```

También están disponibles `show`, `close` y `member-leave`. Los datos se guardan en `.data/`. Use `--data RUTA` antes del comando para elegir otro archivo.

Este prototipo de terminal usa archivos JSON locales y referencias de miembros proporcionadas manualmente. Está pensado para una sola sesión de trabajo. La interfaz web, la persistencia de producción y la integración de identidades siguen pendientes.

## Prototipo visual Circa

Ejecute `python3 serve.py` y abra http://127.0.0.1:8765. Puede cambiar el puerto con `--port`.

La interfaz permite explorar fichas, filtrar por país, crear círculos y proyectos de muestra, guardar intereses y editar una propuesta de cartera. El selector ES/EN cambia el idioma de la interfaz. Los datos se conservan en el navegador mediante localStorage.

Circa es un nombre visual provisional. Los datos son ficticios. La interfaz web mantiene su propio almacenamiento local. Incluye landing, atlas, mesas de trabajo, fideicomisos y tokenomics. El intercambio TTN funciona mediante archivos de muestra. No hay conexión en vivo con TTN o Supabase ni operaciones de inversión. Los perfiles son vistas de demostración.

El modelo territorial está descrito en [COUNTRY_MODEL.md](docs/architecture/COUNTRY_MODEL.md).

La ficha ampliada y la mesa de cartera están disponibles desde **Ver ficha** y **Mis carteras**. Los medios cargados desde el dispositivo solo permanecen durante la sesión de la página. Consultá [la trazabilidad de la experiencia](docs/architecture/PROJECT_EXPERIENCE.md).

El visor admite grillas de elevación y capas GeoJSON locales. Consultá [GIS_VIEWER.md](docs/architecture/GIS_VIEWER.md) para convertir un GeoTIFF y ver los formatos admitidos.

Ver [mesas del círculo](docs/architecture/mining-business-workspaces.md), [intercambio TTN](docs/architecture/ttn-business-exchange.md) y [plan de datos Supabase](docs/architecture/supabase-data-plan.md).
