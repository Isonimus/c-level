Run a full C-level assessment on the repository at: $ARGUMENTS

Follow these steps in order. Do not skip steps or summarize early — complete each phase fully before moving to the next.

---

## Phase 1: Ingestion

Read the prompt at `prompts/ingest.md` and follow it exactly on the target repository. Produce the full Ingestion Report before continuing.

---

## Phase 2: Specialist Analysis (run all six)

Once the Ingestion Report is complete, run all six specialist analyses. Use the Ingestion Report as shared context for all six.

**2a. CTO Analysis**
Read `prompts/cto.md` and produce the full CTO Assessment.

**2b. CPO Analysis**
Read `prompts/cpo.md` and produce the full CPO Assessment.

**2c. COO Analysis**
Read `prompts/coo.md` and produce the full COO Assessment.

**2d. CMO Analysis**
Read `prompts/cmo.md` and produce the full CMO Assessment. Use WebSearch to look up community signals (stars, downloads, community discussions) where relevant.

**2e. CFO Analysis**
Read `prompts/cfo.md` and produce the full CFO Assessment. Cross-reference findings from the CTO and COO assessments where relevant.

**2f. CSO Analysis**
Read `prompts/cso.md` and produce the full CSO Assessment. Cross-reference findings from the CTO assessment where relevant.

---

## Phase 3: Competitive Research

Read `prompts/research.md` and use the product description from the Ingestion Report to conduct competitive research. Produce the full Market Research Report.

---

## Phase 4: Synthesis

Read `prompts/synthesize.md` and synthesize all reports (CTO, CPO, COO, CMO, CFO, CSO, Research) into the Executive Assessment.

---

## Phase 5: Save Report

Save the complete report (all phases combined) to:
`reports/<repo_name>_<YYYY-MM-DD>.md`

Where `<repo_name>` is the last segment of the repo path and `<YYYY-MM-DD>` is today's date.

Confirm the report path when done.
