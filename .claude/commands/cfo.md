Run a standalone CFO financial sustainability assessment on the repository at: $ARGUMENTS

Follow these steps:

## Step 1: Ingestion (abbreviated)
Read `prompts/ingest.md` and follow it on the target repository. The CFO analysis relies on dependency files, license files, infrastructure configs, and architecture signals — pay extra attention to those.

## Step 2: CFO Analysis
Read `prompts/cfo.md` and produce the full CFO Assessment using the Ingestion Report as context. Cross-reference with any CTO or COO findings if they are available in the conversation.

## Step 3: Save
Save the output to `reports/<repo_name>_cfo_<YYYY-MM-DD>.md` and confirm the path.
