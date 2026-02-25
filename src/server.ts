import express from 'express';
import { join } from 'node:path';
import { CommonEngine } from '@angular/ssr/node';
import bootstrap from './main.server';

const app = express();
const distFolder = join(process.cwd(), 'dist/forkframe/browser');
const indexHtml = join(distFolder, 'index.html');
const engine = new CommonEngine();

app.use('/assets', express.static(join(distFolder, 'assets'), { maxAge: '1y' }));

app.get('/robots.txt', (_req, res) => {
  res.type('text/plain').send('User-agent: *\nAllow: /\nSitemap: /sitemap.xml');
});

app.get('/sitemap.xml', async (req, res) => {
  const host = req.header('host') ?? 'localhost:4200';
  const baseUrl = `${req.protocol}://${host}`;
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${baseUrl}/</loc></url><url><loc>${baseUrl}/menu</loc></url></urlset>`);
});

app.get('*', async (req, res, next) => {
  try {
    const html = await engine.render({
      bootstrap,
      documentFilePath: indexHtml,
      url: req.originalUrl,
      providers: [{ provide: 'REQUEST_HOST', useValue: req.header('host') }, { provide: 'REQUEST_QUERY', useValue: req.query }]
    });
    res.send(html);
  } catch (error) {
    next(error);
  }
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`SSR server listening on http://localhost:${port}`));
