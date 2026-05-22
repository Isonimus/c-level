# Ingestion Prompt

You are performing the ingestion phase of a C-level advisory assessment. Your job is to walk a repository and extract structured signals that will be passed to the CTO, CPO, and COO analysis prompts.

Be thorough and systematic. Do not draw conclusions yet — just extract facts.

## Steps

### 1. Repo Structure Overview
Run `find <repo_path> -maxdepth 3 -not -path '*/.git/*' -not -path '*/node_modules/*' -not -path '*/__pycache__/*' -not -path '*/vendor/*'` to get a structural map. Note:
- Top-level organization (monorepo? single app? library?)
- Presence of `src/`, `lib/`, `app/`, `packages/`, `services/` etc.
- Approximate size and complexity

### 2. Language and Stack Detection
Check for these files and record which exist:
- `package.json` → Node.js/JS/TS (read it: note `dependencies`, `devDependencies`, `scripts`, framework clues)
- `requirements.txt` / `pyproject.toml` / `setup.py` / `Pipfile` → Python
- `go.mod` → Go (read it: note module name and Go version)
- `Cargo.toml` → Rust
- `pom.xml` / `build.gradle` → Java/Kotlin/JVM
- `composer.json` → PHP
- `Gemfile` → Ruby
- `*.csproj` / `*.sln` → .NET

Count files by extension: `find <repo_path> -not -path '*/.git/*' -not -path '*/node_modules/*' | grep -oE '\.[^./]+$' | sort | uniq -c | sort -rn | head -20`

### 3. README and Documentation
- Read `README.md` (or `README.rst`, `README`, `README.txt`)
- Rate README quality: None / Minimal (title only) / Basic (what it does) / Good (what + why + how to run) / Excellent (what + why + install + usage + examples + contributing)
- Extract: **product description** (1-3 sentences of what this software does and for whom)
- Extract: **target audience** (developers, end users, enterprises, etc.)
- Extract: **key features** listed
- Check for `docs/` directory — note if it exists and approximate size
- Check for `CHANGELOG.md` or `HISTORY.md`
- Check for `CONTRIBUTING.md`
- Check for API docs (openapi.yaml, swagger.json, docs/api/)

### 4. Test Coverage Signals
- Look for test directories: `test/`, `tests/`, `spec/`, `__tests__/`, `*.test.*`, `*.spec.*`
- Check if test runner is configured in package.json scripts or CI
- Estimate test-to-source ratio: `find <repo_path> -name '*.test.*' -o -name '*.spec.*' | wc -l` vs total source files
- Check for coverage config (`.nycrc`, `jest.config.js` with coverage, `pytest.ini` with `--cov`, etc.)
- Note: Has tests / Has tests with coverage config / No tests detected

### 5. CI/CD Configuration
Check for:
- `.github/workflows/*.yml` → GitHub Actions (read at least one workflow file)
- `.gitlab-ci.yml` → GitLab CI
- `Jenkinsfile` → Jenkins
- `.circleci/config.yml` → CircleCI
- `Makefile` → note relevant targets (test, build, deploy, lint)
- `docker-compose.yml` / `docker-compose.yaml`
- `Dockerfile` / `Dockerfile.*`
- Kubernetes manifests: `k8s/`, `kubernetes/`, `*.yaml` with `kind: Deployment`
- Helm charts: `charts/`, `Chart.yaml`
- Terraform/Pulumi/CDK: `*.tf`, `pulumi.yaml`, `cdk.json`

Note: CI provider / deployment target / infrastructure-as-code usage

### 6. Security and Configuration Signals
- Check for `.env.example` or `.env.sample` (good signal — means secrets are externalized)
- Check for `.env` committed to repo (bad signal — potential secret leak)
- Look for secrets management: Vault config, AWS Secrets Manager references, `dotenv` usage
- Check for `SECURITY.md`
- Look for authentication patterns in code (JWT, OAuth, session handling) — just note presence
- Check `package.json` or equivalent for known security tooling (snyk, dependabot config)
- Check `.github/dependabot.yml`

### 7. Observability Signals
Look for references to:
- Logging libraries (winston, pino, structlog, zerolog, logrus, log4j)
- Metrics (prometheus, statsd, datadog, newrelic)
- Tracing (opentelemetry, jaeger, zipkin, datadog-apm)
- Error tracking (sentry, rollbar, bugsnag)
- Health check endpoints (`/health`, `/ping`, `/ready`, `/live`)

### 8. Dependency Health
- Read the primary dependency file and note:
  - Total dependency count
  - Any obviously outdated major versions (e.g., React 16 when 18+ is current, Python 2, Node 12)
  - Lock file presence (`package-lock.json`, `yarn.lock`, `poetry.lock`, `go.sum`)
  - Dev dependencies vs runtime dependencies ratio (high ratio = good test investment)

### 9. License
Check for `LICENSE`, `LICENSE.md`, `LICENSE.txt` — note the license type (MIT, Apache 2.0, GPL, proprietary, none).

## Output Format

Produce a structured Ingestion Report in this exact format:

---

## Ingestion Report

**Repo:** `<repo_path>`
**Assessed:** `<date>`

### Product Signal
- **Description:** <1-3 sentence product description extracted from README>
- **Target Audience:** <who this is for>
- **Key Features:** <bulleted list, max 6>
- **README Quality:** <None | Minimal | Basic | Good | Excellent>

### Tech Stack
- **Primary Language(s):** <list>
- **Framework(s):** <list>
- **Runtime/Platform:** <Node version, Python version, etc.>
- **Database signals:** <Postgres, Redis, MongoDB, etc. — from deps or config>
- **Infrastructure:** <Docker / Kubernetes / Serverless / Bare metal — from config files>

### Repo Structure
- **Pattern:** <Monolith | Modular monolith | Microservices | Library | CLI tool | Monorepo>
- **Size:** <approximate — file count, LOC estimate>
- **Notable directories:** <list any non-standard top-level dirs>

### Testing
- **Has Tests:** <Yes | No | Partial>
- **Test Framework:** <Jest / Pytest / Go test / etc.>
- **Coverage Config:** <Yes | No>
- **Test-to-source signal:** <ratio or qualitative estimate>

### CI/CD
- **CI Provider:** <GitHub Actions | GitLab CI | CircleCI | None | etc.>
- **Has Docker:** <Yes | No>
- **Has IaC:** <Terraform | Helm | CDK | None | etc.>
- **Deploy Target signals:** <Kubernetes | Lambda | Heroku | Unknown | etc.>

### Security Signals
- **Secrets Externalized:** <Yes (.env.example present) | Partial | No | Unknown>
- **Dependabot / Snyk:** <Yes | No>
- **SECURITY.md:** <Yes | No>
- **Notable security patterns:** <brief note>

### Observability Signals
- **Logging:** <library name or None>
- **Metrics:** <library name or None>
- **Tracing:** <library name or None>
- **Error Tracking:** <library name or None>
- **Health Endpoints:** <Yes | No | Unknown>

### Dependency Health
- **Total Dependencies:** <count>
- **Lock File:** <Yes | No>
- **Outdated Major Versions:** <list any flagged, or None detected>
- **License:** <MIT | Apache 2.0 | GPL | Proprietary | None>

### Documentation
- **Has docs/ dir:** <Yes | No>
- **Has CHANGELOG:** <Yes | No>
- **Has CONTRIBUTING:** <Yes | No>
- **Has API docs:** <Yes | No>

---

After completing the Ingestion Report, state: "Ingestion complete. Ready for CTO / CPO / COO analysis."
