# C-Level Advisory System

AI-powered executive advisory for software projects. Points at any local repo and delivers structured assessments from CTO, CPO, COO, CMO, CFO, and CSO perspectives, grounded in actual code signals and live competitive research.

## Available Commands

| Command | What it does |
|---|---|
| `/assess <repo_path>` | Full pipeline: Ingest → CTO + CPO + COO + CMO + CFO + CSO → Research → Synthesis |
| `/cto <repo_path>` | Standalone CTO review (architecture, tech debt, scalability) |
| `/cpo <repo_path>` | Standalone CPO review (product clarity, onboarding, UX signals) |
| `/coo <repo_path>` | Standalone COO review (CI/CD, observability, ops maturity) |
| `/cmo <repo_path>` | Standalone CMO review (brand, community, growth, distribution) |
| `/cfo <repo_path>` | Standalone CFO review (cost structure, licensing risk, financial sustainability) |
| `/cso <repo_path>` | Standalone CSO review (security posture, threat model, compliance readiness) |
| `/research <product_description>` | Competitive landscape research for a given product |
| `/ingest <repo_path>` | Signal extraction only — produces the Ingestion Report without further analysis |
| `/reports` | List all saved reports in `reports/` |

## Pipeline Architecture

```
[Repo] → Ingestion → ┌─ CTO Analysis ─┐
                      ├─ CPO Analysis ─┤
                      ├─ COO Analysis ─┤ → Research → Synthesis → Report
                      ├─ CMO Analysis ─┤
                      ├─ CFO Analysis ─┤
                      └─ CSO Analysis ─┘
```

1. **Ingestion** — walks the repo, extracts structured signals: stack, docs, CI, tests, deps, product description
2. **CTO** — technical assessment: architecture, debt, scalability, build process
3. **CPO** — product assessment: clarity, onboarding, UX signals, feature gaps
4. **COO** — operational assessment: CI/CD maturity, observability, process hygiene
5. **CMO** — marketing assessment: brand, community, distribution, growth loops
6. **CFO** — financial assessment: cost structure, licensing risk, revenue readiness
7. **CSO** — security assessment: threat model, vulnerability surface, compliance readiness
8. **Research** — web search for competitive products, feature comparison, market positioning
9. **Synthesis** — rolls all findings into a prioritized executive brief (CTO 22% / CPO 22% / CMO 18% / COO 13% / CSO 10% / CFO 10% / Market 5%)

## Prompt Library

All analysis logic lives in `prompts/`. Commands are thin wrappers that load and execute these.

| File | Role |
|---|---|
| `prompts/ingest.md` | Repo signal extraction |
| `prompts/cto.md` | CTO analysis rubric |
| `prompts/cpo.md` | CPO analysis rubric |
| `prompts/coo.md` | COO analysis rubric |
| `prompts/cmo.md` | CMO analysis rubric |
| `prompts/cfo.md` | CFO analysis rubric |
| `prompts/cso.md` | CSO analysis rubric |
| `prompts/research.md` | Competitive research instructions |
| `prompts/synthesize.md` | Executive synthesis rubric |

## Output

Reports are saved to `reports/<repo_name>_YYYY-MM-DD.md` and printed to the conversation. The `reports/` directory is git-ignored by default.

## Scoring

All assessments use a 1–10 scale:
- **1–3** Critical issues. Significant rework needed before this is production-worthy.
- **4–6** Functional but with substantial gaps. Needs focused investment.
- **7–8** Good. Minor improvements and polish needed.
- **9–10** Excellent. Industry-leading in this dimension.

## Usage Notes

- The target repo must be readable on the local filesystem.
- Competitive research requires internet access (WebSearch tool).
- Run `/assess` for a first-time analysis. Use individual commands (`/cto`, `/cpo`, `/cso`) for focused follow-ups.
- The richer the repo's README and docs, the better the CPO and Research outputs.
- Use `/ingest` alone to inspect the raw signals before running analysis.
