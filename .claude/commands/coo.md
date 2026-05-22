Run a standalone COO operational assessment on the repository at: $ARGUMENTS

Follow these steps:

## Step 1: Ingestion (abbreviated)
Read `prompts/ingest.md` and follow it on the target repository. The COO analysis relies heavily on CI/CD config, Docker/IaC files, observability setup, and process documentation — pay extra attention to those signals.

## Step 2: COO Analysis
Read `prompts/coo.md` and produce the full COO Assessment using the Ingestion Report as context.

## Step 3: Save
Save the output to `reports/<repo_name>_coo_<YYYY-MM-DD>.md` and confirm the path.
