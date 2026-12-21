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

Foundation and discovery. Existing systems must be audited before choosing the implementation stack or generating application scaffolding.
