Run a standalone CTO technical assessment on the repository at: $ARGUMENTS

Follow these steps:

## Step 1: Ingestion (abbreviated)
Run a quick ingestion pass to extract the signals the CTO analysis needs. Read `prompts/ingest.md` and follow it on the target repository. Produce the Ingestion Report.

## Step 2: CTO Analysis
Read `prompts/cto.md` and produce the full CTO Assessment using the Ingestion Report as context.

## Step 3: Save
Save the output to `reports/<repo_name>_cto_<YYYY-MM-DD>.md` and confirm the path.
