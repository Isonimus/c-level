List all saved reports in the reports directory.

Run: `ls -lt reports/*.md 2>/dev/null | grep -v '.gitkeep'`

For each report file found, show the filename and date. Group by repo name if multiple reports exist for the same project (a repo name is the part before the first `_` or before `_cto_`, `_cpo_`, etc.). Summarize how many total reports exist and which repos have been assessed.

If no reports are found, say so and remind the user to run `/assess <repo_path>` to generate one.
