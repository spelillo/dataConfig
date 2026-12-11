# dataConfig Command Center

A lightweight, repository-based visual navigator for the dataConfig project.

## Files

- `index.html` — interactive HTML/CSS/JavaScript interface.
- `data/project.json` — structured repository tree, search index source, and documented relationship metadata.
- Markdown files in the project repository remain the detailed source of truth.

## Run locally

From the repository root, start a lightweight static file server:

```bash
python3 -m http.server 8000
```

Then open:

`http://localhost:8000/command_center/`

A local static server is used only so the browser can load the JSON manifest. There is no application backend, database, AI API, or MCP dependency.

## File contents

The interface loads selected Markdown/text files from the repository's public raw-file URLs. The JSON manifest stores paths and navigation metadata, not duplicate Markdown content.

## Published site\n\nThe Command Center is published through GitHub Pages:\n\n- Main site: https://spelillo.github.io/dataConfig/ (redirects to the Command Center).\n- Direct Command Center path: https://spelillo.github.io/dataConfig/command_center/\n\nThe repository-root `index.html` provides the redirect. The interface itself remains in this folder.\n\n## Keeping the map current

When repository folders or files change, update `data/project.json` to reflect the actual repository tree. Keep relationship tooltips grounded in the relevant `CONTEXT.md` files and approved project documentation.
