# C-Level Advisory System

AI-powered executive advisory for software projects. Point it at any local repository and get structured assessments from CTO, CPO, COO, CMO, CFO, and CSO perspectives — grounded in actual code signals and live competitive research.

## What It Does

The system walks a repository, extracts structured signals (stack, docs, CI/CD, tests, dependencies, security), then runs six specialist analyses before synthesizing them into a prioritized executive brief.

```
[Repo] → Ingestion → ┌─ CTO Analysis ─┐
                      ├─ CPO Analysis ─┤
                      ├─ COO Analysis ─┤ → Research → Synthesis → Report
                      ├─ CMO Analysis ─┤
                      ├─ CFO Analysis ─┤
                      └─ CSO Analysis ─┘
```

## Installation

```bash
npx c-level init
```

The CLI will ask which AI assistant you use and scaffold the right files into the current directory. To install into a specific path:

```bash
npx c-level init /path/to/my-project
```

Non-interactive:

```bash
npx c-level init --adapter claude-code
```

**Prerequisites:**
- [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) CLI installed and authenticated
- Internet access required for `/research` and the research phase of `/assess`
- Target repository must be readable on the local filesystem

## Usage

Once installed, open Claude Code in the repo and run:

```
# Full assessment — recommended for first-time analysis
/assess /path/to/your/repo

# Focused follow-ups
/cto /path/to/your/repo        # Architecture, tech debt, scalability
/cpo /path/to/your/repo        # Product clarity, onboarding, UX
/coo /path/to/your/repo        # CI/CD, observability, ops maturity
/cmo /path/to/your/repo        # Brand, community, growth
/cfo /path/to/your/repo        # Cost structure, licensing risk
/cso /path/to/your/repo        # Security posture, threat model, compliance
/research <description>         # Competitive landscape only
/ingest /path/to/your/repo     # Raw signal extraction, no analysis
/reports                        # List all saved reports
```

## Commands

| Command | What it does |
|---|---|
| `/assess <repo>` | Full pipeline: Ingest → 6 analyses → Research → Synthesis |
| `/cto <repo>` | Standalone CTO review (architecture, tech debt, security) |
| `/cpo <repo>` | Standalone CPO review (product clarity, onboarding, UX signals) |
| `/coo <repo>` | Standalone COO review (CI/CD, observability, ops maturity) |
| `/cmo <repo>` | Standalone CMO review (brand, community, growth, distribution) |
| `/cfo <repo>` | Standalone CFO review (cost structure, licensing risk, financial sustainability) |
| `/cso <repo>` | Standalone CSO review (security posture, threat model, compliance readiness) |
| `/research <description>` | Competitive landscape research for a given product |
| `/ingest <repo>` | Signal extraction only — produces the Ingestion Report without further analysis |
| `/reports` | List all saved reports in `reports/` |

## Scoring

All assessments use a 1–10 scale:

| Range | Meaning |
|---|---|
| 1–3 | Critical issues. Significant rework needed before production-worthy. |
| 4–6 | Functional but with substantial gaps. Needs focused investment. |
| 7–8 | Good. Minor improvements and polish needed. |
| 9–10 | Excellent. Industry-leading in this dimension. |

## Output

Reports are saved to `reports/<repo_name>_<YYYY-MM-DD>.md`. The `reports/` directory is git-ignored by default — reports often contain proprietary analysis of private codebases. To commit a report, remove it from `.gitignore` or force-add it.

## How It Works

1. **Ingestion** — walks the repo, extracts structured signals: stack, docs, CI, tests, deps, security
2. **CTO** — technical assessment: architecture, debt, scalability, build process
3. **CPO** — product assessment: clarity, onboarding, UX signals, feature gaps
4. **COO** — operational assessment: CI/CD maturity, observability, process hygiene
5. **CMO** — marketing assessment: brand, community, distribution, growth loops
6. **CFO** — financial assessment: cost structure, licensing risk, revenue readiness
7. **CSO** — security assessment: threat model, vulnerability surface, compliance readiness
8. **Research** — web search for competitive products, feature comparison, market positioning
9. **Synthesis** — rolls all findings into a prioritized executive brief

The synthesis weights each dimension: CTO 22% / CPO 22% / CMO 18% / COO 13% / CSO 10% / CFO 10% / Market 5%.

## Prompt Library

All analysis logic lives in `prompts/`. Commands in `.claude/commands/` are thin orchestration wrappers — edit the prompts to tune the rubrics.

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

## Contributing

Improvements to the prompt rubrics are the highest-leverage contribution. Each prompt file is self-contained — read, edit, and validate against a real repository with `/assess`.
