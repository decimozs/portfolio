# Resume

Source of truth for `/resume.pdf`.

- `data.yaml`: all content (experience, projects, skills, education). Edit this.
- `resume.typ`: layout only. No need to touch it for content changes.

## Local build

Requires [Typst](https://typst.app) (`brew install typst`).

```sh
bun run resume:build   # compile to public/resume.pdf
bun run resume:watch   # recompile on save
```

## Auto-rebuild

Pushing a change under `resume/**` to `main` runs `.github/workflows/resume.yml`,
which recompiles `public/resume.pdf` and opens a PR with the updated PDF.
Merge it, then deploy (`vercel deploy --prod`) to publish.
