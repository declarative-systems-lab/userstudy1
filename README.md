# SpecLens User Study 1

Live study: https://declarative-systems-lab.github.io/userstudy1/

Static snapshot of the current userstudy_1 interface. No build or server-side dependencies are needed. GitHub Pages serves the main branch from the repository root; `.nojekyll` keeps the files unchanged.

## Local preview

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/.

## Update

Copy the latest `index.html`, `style.css`, `app.js`, `data.js`, `q2_path_data.js`, `q4_path_data.js`, and `q4_annotations.js` from the study source into this repository, then commit and push to main. GitHub Pages redeploys automatically. The deployed data scripts are pre-generated; historical exports and local backups are excluded.
