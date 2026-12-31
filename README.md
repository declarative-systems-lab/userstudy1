# SpecLens User Study 1

Live study: https://declarative-systems-lab.github.io/userstudy1/

Static snapshot of the current userstudy_1 interface. No build or server-side dependencies are needed. GitHub Pages serves the main branch from the repository root; `.nojekyll` keeps the files unchanged.

## Local preview

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/.

## Update

Keep the four root HTML entry points and the runtime files in `formal/`, `candidates/`, and `shared/` together. Preserve the directory structure. Edit the formal questions in the source project: Q1 in `userstudy_1/formal/Q1/question.js` and Q2 in `userstudy_1/formal/Q3/question.js`. The former Q2 is retained but excluded from the formal flow. The browser uses generated JavaScript data. Source JSON, scripts, backups and raw exports stay in the source project.
