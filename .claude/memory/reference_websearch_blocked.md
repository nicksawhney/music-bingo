---
name: reference_websearch_blocked
description: WebSearch was blocked on the old GCP VM; it works on the Mac (since 2026-12-16). Still cross-check facts on two sources
metadata: 
  node_type: memory
  type: reference
  modified: 2026-08-26T20:27:20.331Z
  originSessionId: 4608ed91-410b-4f28-bc52-fb13dc22121b
---

WebSearch works on Nick's Mac, the current machine. On the old GCP VM it failed with a Vertex AI org-policy error:
`constraints/vertexai.allowedPartnerModelFeatures ... disallowed feature web_search for
Partner model claude-opus-5`. Retrying there didn't help.

**Why:** EvolutionIQ routes Claude through Vertex AI (see the HIPAA/Vertex rules in the
global CLAUDE.md), and the org policy allowlist doesn't include `web_search`.

**How to apply:** Use WebSearch normally. Only if that policy error returns, go to `WebFetch`
against a URL you can name — Wikipedia, a news front page, a docs site. Fetching two
independent sources is a good substitute for a search when the claim matters (this is how
Dolly Parton's death was confirmed on 2026-08-26, via NPR + Wikipedia).

**Update 2026-12-16:** Nick moved to his Mac and WebSearch works there (used to find GTA VI
radio tracklists). The VM restriction no longer applies. The two-source habit still does:
the GTA round was confirmed on gtaboss.gg + KeenGamer before anything was built.
