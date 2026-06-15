# CaseDraft

CaseDraft is an interactive proof of concept for converting a subject name and a small set of source URLs into a source-backed WordPress draft. It mirrors the editorial workflow of a WordPress custom post type using Secure Custom Fields (SCF).

## Demo workflow

1. Enter a subject name and source URLs.
2. Analyze the sources.
3. Review and edit extracted profile fields.
4. Inspect field-level citations and conflicting claims.
5. Save the result as a simulated WordPress draft.

The public demo uses seeded data and simulated processing so it works without credentials.

## Production WordPress architecture

- A small WordPress plugin adds a dedicated admin screen.
- A nonce-protected REST endpoint accepts the subject and source URLs.
- Server-side code fetches approved public pages with SSRF protection, response limits, MIME validation, and timeouts.
- An AI model returns strict JSON matching a fixed field schema.
- PHP validates and normalizes every value before mapping it to explicit SCF field keys.
- The plugin creates a custom post with `post_status` set to `draft`.
- Source URLs, supporting evidence, conflicts, warnings, schema version, and extraction timestamp are retained for editorial review.
- Publishing always remains a human action.

## Fields represented

Gender, DOB, convictions, accomplices, date of crime, location, date of arrest, details, confirmed victims, suspected victims, method, motive, sentence, current whereabouts, case summary, number of victims, and race.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Important safeguards

- Facts must cite one or more submitted sources.
- Unsupported values remain blank rather than being inferred.
- Conflicting claims remain visible.
- Allegations and convictions must be represented separately in a production schema.
- Remote URL fetching must block private networks, local hosts, unsupported protocols, unsafe redirects, and oversized responses.
- Page content is untrusted input and cannot override extraction instructions.
- The generated post is always saved as a draft.
