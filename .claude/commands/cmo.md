Run a standalone CMO marketing assessment on the repository at: $ARGUMENTS

Follow these steps:

## Step 1: Ingestion (abbreviated)
Read `prompts/ingest.md` and follow it on the target repository. The CMO analysis relies on README quality, project description, badges, and distribution signals — pay extra attention to those.

## Step 2: CMO Analysis
Read `prompts/cmo.md` and produce the full CMO Assessment using the Ingestion Report as context. Use WebSearch to look up community signals (GitHub stars if public, npm downloads, community discussions) where relevant.

## Step 3: Save
Save the output to `reports/<repo_name>_cmo_<YYYY-MM-DD>.md` and confirm the path.
