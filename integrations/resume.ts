import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { NodeCompiler } from '@myriaddreamin/typst-ts-node-compiler';

/**
 * Builds /resume.pdf from resume/resume.typ + resume/data.yaml.
 * - `astro build`: writes dist/resume.pdf, so every deploy ships the latest resume.
 * - `astro dev`: serves /resume.pdf compiled on each request, so edits show on refresh.
 * Fonts come from resume/fonts (Tinos, a free Times New Roman metric clone), so output
 * is identical locally and on Vercel.
 */
export default function resume(): AstroIntegration {
  let root: URL;

  const compile = (): Buffer => {
    const dir = fileURLToPath(new URL('resume/', root));
    const compiler = NodeCompiler.create({
      workspace: dir,
      fontArgs: [{ fontPaths: [fileURLToPath(new URL('resume/fonts/', root))] }],
    });
    try {
      const pdf = compiler.pdf({ mainFilePath: fileURLToPath(new URL('resume/resume.typ', root)) });
      return Buffer.from(pdf);
    } finally {
      compiler.evictCache(0);
    }
  };

  return {
    name: 'resume-pdf',
    hooks: {
      'astro:config:setup': ({ config }) => {
        root = config.root;
      },
      'astro:server:setup': ({ server, logger }) => {
        server.middlewares.use('/resume.pdf', (_req, res) => {
          try {
            const pdf = compile();
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Cache-Control', 'no-store');
            res.end(pdf);
          } catch (err) {
            logger.error(`resume compile failed: ${String(err)}`);
            res.statusCode = 500;
            res.end(`Resume compile failed:\n${String(err)}`);
          }
        });
      },
      'astro:build:done': ({ dir, logger }) => {
        writeFileSync(new URL('resume.pdf', dir), compile());
        logger.info('built resume.pdf');
      },
    },
  };
}
