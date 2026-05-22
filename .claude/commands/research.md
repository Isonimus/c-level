Run competitive market research for the following product or product description: $ARGUMENTS

Follow these steps:

## Step 1: Parse the input
The argument may be:
- A repo path (e.g. `/path/to/repo`) → run ingestion first to extract the product description
- A free-text product description (e.g. "open source time-series database for IoT") → use it directly

If it looks like a file path, read `prompts/ingest.md` and run ingestion to extract the product description. Otherwise, treat the argument as the product description directly.

## Step 2: Competitive Research
Read `prompts/research.md` and produce the full Market Research Report.

## Step 3: Save
Save the output to `reports/research_<YYYY-MM-DD>.md` and confirm the path.
