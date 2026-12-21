# Internationalization and AI-Assisted Translation

Internationalization is a baseline platform requirement, not a later enhancement.

## Product requirements

- Support locale-aware UI, dates, numbers, currencies, and formatting.
- Keep source content distinct from translated content.
- Each translatable field/document records source locale and source version.
- Translations record target locale, provider/model, creation time, source version, status, and reviewer where applicable.
- A source edit marks dependent translations as stale.
- Support statuses such as draft, machine-translated, needs-review, approved, and rejected.
- Allow human correction and approval without losing translation provenance.
- Keep translation providers interchangeable behind an adapter.
- Do not automatically machine-translate legally material, financial, technical, or safety-critical content into an approved/published state without configured review policy.
- Preserve original source documents and show the original language where appropriate.

## AI translation workflow

1. Detect translatable content and source locale.
2. Create translation job for requested target locale.
3. Send content and domain glossary/context to configured provider adapter.
4. Store translated result with provider/model and source version.
5. Run quality/terminology checks where available.
6. Route to human review based on content class and policy.
7. Publish approved translation; retain version history.
8. Mark translation stale when the source changes.

## Architecture requirements

- Provider-neutral TranslationProvider interface.
- Async jobs for long-running translation.
- Retry, rate-limit, and failure handling.
- Glossaries and protected terms per circle/vertical.
- Tenant/circle data isolation.
- Audit events for generation, edits, approvals, and publication.
- Configurable locale fallback behavior.

## Initial language policy

Spanish and English should be supported from the first usable release. The data model must allow additional locales without schema changes.
