# CitePress AI

CitePress AI is a polished interactive demo of a source-backed WordPress content drafting workflow. It turns a topic and trusted reference URLs into an editable editorial brief with SEO fields, citations, evidence states, and a simulated WordPress draft handoff.

## Complete demo workflow

1. Define a working title and add reference URLs.
2. Generate a structured content brief.
3. Review editable SEO, outline, claim, and copy fields.
4. Filter fields by supported, conflicting, or missing evidence.
5. Save the completed result as a simulated WordPress draft.

The public demo uses seeded data and simulated processing so it works without credentials. Production delivery can connect the interface to a WordPress plugin, a server-side AI endpoint, and explicit custom-field mappings.

## Optional image planning boundary

CitePress AI models the source-backed content brief and simulated WordPress
draft handoff. A production publishing workflow may still need a separate step
for selecting images, checking licenses and attribution, reviewing alt
text/captions, and deciding Gutenberg image placement before a post is handed
to WordPress.

[Pictovap](https://github.com/yoldaolmak/Pictovap) is a compatible CLI-first
framework for that adjacent step: Markdown article → visual brief → image
candidate scoring → provenance pack → editor report → CMS placement plan.

## Included experience

- Responsive WordPress-style administration interface
- Controlled source and content fields
- Loading, empty, review, and saved states
- Field-level citations and evidence filters
- Human-review guardrails
- Keyboard-visible focus states and reduced-motion support
- Desktop, tablet, and mobile layouts

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Production integration boundaries

This repository is a client-facing product demo. A live WordPress implementation should add authenticated REST endpoints, nonce verification, SSRF-safe URL fetching, schema validation, explicit custom-field keys, rate limiting, secure credential storage, and server-side draft creation. Publishing should remain a human action.
