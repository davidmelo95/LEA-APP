import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIST_DIR = path.join(__dirname, 'dist');
const LEGACY_HTML = path.join(__dirname, 'juego-de-aprendizaje-exportable.html');

export function createApp() {
  const app = express();

  app.get(['/legacy', '/juego-de-aprendizaje-exportable.html'], (_req, res) => {
    res.sendFile(LEGACY_HTML);
  });

  if (fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    app.use(express.static(DIST_DIR));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  } else {
    app.get('/', (_req, res) => {
      res.sendFile(LEGACY_HTML);
    });
    app.use(express.static(__dirname));
  }

  return app;
}

const isMainModule =
  process.argv[1] && path.resolve(process.argv[1]) === __filename;

if (isMainModule) {
  const port = Number(process.env.PORT) || 3000;
  const host = '0.0.0.0';
  const app = createApp();
  app.listen(port, host, () => {
    console.log(`LEA 2.0 server running at http://${host}:${port}`);
  });
}
