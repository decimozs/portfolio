# marlonmartin.com

Personal site of Marlon Martin. Built with [Astro](https://astro.build) and Tailwind CSS.

## Develop

```sh
bun install
bun run dev      # http://localhost:4321
bun run build    # output in dist/
```

## Structure

```
src/pages/        index, work, about
src/components/   nav, rows, cursor tooltip, SEO
src/layouts/      shared page shell
public/           icons, og image, resume, logos
```

## Deploy

Hosted on Vercel.

```sh
vercel deploy --prod
```
