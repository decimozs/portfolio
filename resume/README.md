# Resume

Source of truth for `/resume.pdf`.

- `data.yaml`: all content (experience, projects, skills, education). Edit this.
- `resume.typ`: layout only.
- `fonts/`: Tinos, a free metric clone of Times New Roman (SIL OFL).

The PDF is generated automatically by `integrations/resume.ts`:

- `bun run dev`: open `/resume.pdf`, edits show on refresh.
- `bun run build` / `vercel deploy --prod`: writes `dist/resume.pdf`.
