Run a standalone CSO security assessment on the repository at: $ARGUMENTS

Follow these steps:

## Step 1: Ingestion (abbreviated)
Run a quick ingestion pass to extract the signals the CSO analysis needs. Read `prompts/ingest.md` and follow it on the target repository. Produce the Ingestion Report.

## Step 2: CSO Analysis
Read `prompts/cso.md` and produce the full CSO Assessment using the Ingestion Report as context.

## Step 3: Save
Save the output to `reports/<repo_name>_cso_<YYYY-MM-DD>.md` and confirm the path.
