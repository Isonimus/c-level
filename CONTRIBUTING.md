# Contributing

The highest-leverage contribution is improving the prompt rubrics. Each prompt file is self-contained and directly determines output quality.

## Adding a new C-level perspective

1. **Create the prompt** — copy an existing rubric from `prompts/` as a starting point. Structure it with:
   - A role framing paragraph ("You are acting as a...")
   - A scoring rubric (1–3 / 4–6 / 7–8 / 9–10 definitions)
   - 6–8 analysis dimensions with specific grep commands or file patterns to check
   - A fixed output format with a score table, findings list, and recommendations

2. **Add a standalone command** — create `.claude/commands/<role>.md` following the pattern in any existing command file. Use relative paths (`prompts/<role>.md`, `reports/`).

3. **Wire into `/assess`** — add a new phase step in `.claude/commands/assess.md` under "Phase 2: Specialist Analysis."

4. **Update synthesis** — add the new dimension to `prompts/synthesize.md`:
   - Add it to the "Read all reports" list
   - Add a weight in the scoring section (adjust other weights so they still sum to 100%)
   - Add a row to the Score Breakdown table

5. **Update docs** — add the new command to the tables in `CLAUDE.md` and `README.md`.

## Adding a new AI assistant adapter

Each adapter lives in `adapters/<id>/` and teaches the CLI how to install for a specific tool.

1. **Create the adapter directory** — `adapters/<id>/config.json` with these fields:
   ```json
   {
     "id": "your-tool",
     "name": "Display Name",
     "description": "One line about the target tool",
     "commandsSource": null,
     "commandsTarget": ".target/directory",
     "status": "coming-soon"
   }
   ```

2. **Write the command files** — Create the adapter's command equivalents in `adapters/<id>/commands/`. These are translations of `.claude/commands/` into the target tool's format (e.g. `.mdc` rules for Cursor, a single flat markdown for Copilot).

3. **Wire the installer** — In `bin/c-level.js`, add the adapter to the `ADAPTERS` array (set `available: true`) and add an `install<AdapterName>` function following the same pattern as `installClaudeCode`.

4. **Update `config.json`** — Change `status` to `"available"`.

## Tuning an existing rubric

Edit the relevant file in `prompts/` directly. Validate by running the command against a real repo you know well and checking whether the output matches your expectations.

## Validating changes

Run `/assess .` on this repo itself — it's a reasonable smoke test since the project has a clear purpose, no dependencies, and known gaps.
