# Internationalization and AI translation

## Baseline

Support Spanish and English initially. Store the user's preferred locale and each circle's default and enabled locales. Format dates, numbers, currencies and units according to explicit locale settings. Keep monetary amounts and units in their original structured form.

## Content lifecycle

Store original content with its locale and version. Store each translation separately with target locale, source version, status, provider and creation time. A source edit marks dependent translations stale. Human corrections retain provenance and can be approved for publication.

## AI-assisted workflow

1. Select source content and target locale.
2. Send eligible content and the relevant glossary to a provider-neutral translation adapter.
3. Store the result as machine-translated and record its source version.
4. Route material technical, legal and financial content for human review.
5. Publish approved translations and retain the original.

Use asynchronous processing for long documents. Display machine translation labels and provide access to the original. Official documents retain their original status. Informational translations do not acquire official validity.

## Delivery

The first usable release includes interface localization and locale preferences. Add versioned marketplace translations next. Introduce AI translation after choosing a provider and reviewing the handling of source content. Multilingual question answering is a later capability.
