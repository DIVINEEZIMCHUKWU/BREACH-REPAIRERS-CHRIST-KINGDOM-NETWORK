import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import type { ReadableStream as NodeReadableStream } from 'node:stream/web';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Strict server-side allowlist mapping public broadcast IDs to upstream MP4 files.
 * Keeps third-party URLs completely off the client and avoids open-proxy exposure.
 */
const VIDEO_FILE_IDS: Record<string, string> = {
  'vid-1': '13uIZgsiVrBemOztySq9h9jsEUlmvoIJn',
  'vid-2': '12a-TfHyW2-J9TmGPvtGNXZnI7SQOtSgd',
  'vid-3': '1mPqBxbNyvpMklEedOjONzeweQvlYGtMf',
  'vid-4': '181h21P8xeYtuwLSwqsotdGAZ12zAzw60',
  'vid-5': '1l7DPYEjg8dLE25Z45y2F7AZxRWs_zv4W',
  'vid-6': '1SzJ708ccPxWRnujXz8e40EKij6tCifZa',
};

function buildUpstreamUrl(fileId: string): string {
  return `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=download&confirm=t`;
}

async function handleVideoStream(req: Request, res: Response): Promise<void> {
  const id = String(req.params.id ?? '');
  const fileId = Object.prototype.hasOwnProperty.call(VIDEO_FILE_IDS, id)
    ? VIDEO_FILE_IDS[id]
    : undefined;

  if (!fileId) {
    res.status(404).json({ error: 'Broadcast not found' });
    return;
  }

  const controller = new AbortController();
  const onClose = () => controller.abort();
  req.on('close', onClose);

  try {
    const headers: Record<string, string> = {};
    const range = req.headers.range;
    if (typeof range === 'string' && /^bytes=\d*-\d*$/.test(range.trim())) {
      headers.Range = range.trim();
    }

    const upstream = await fetch(buildUpstreamUrl(fileId), {
      method: req.method === 'HEAD' ? 'HEAD' : 'GET',
      headers,
      redirect: 'follow',
      signal: controller.signal,
    });

    if (!upstream.ok && upstream.status !== 206) {
      res.status(502).json({ error: 'Stream unavailable' });
      return;
    }

    const upstreamType = upstream.headers.get('content-type') ?? '';
    const contentType = upstreamType.startsWith('video/') ? upstreamType : 'video/mp4';

    res.status(upstream.status);
    res.setHeader('Content-Type', contentType);
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'public, max-age=86400');

    const contentLength = upstream.headers.get('content-length');
    if (contentLength) {
      res.setHeader('Content-Length', contentLength);
    }

    const contentRange = upstream.headers.get('content-range');
    if (contentRange && upstream.status === 206) {
      res.setHeader('Content-Range', contentRange);
    }

    if (req.method === 'HEAD' || !upstream.body) {
      res.end();
      return;
    }

    const nodeStream = Readable.fromWeb(upstream.body as unknown as NodeReadableStream);
    nodeStream.on('error', () => {
      if (!res.headersSent) {
        res.status(502).end();
      } else {
        res.end();
      }
    });
    nodeStream.pipe(res);
  } catch (err) {
    if ((err as { name?: string })?.name === 'AbortError') {
      return;
    }
    if (!res.headersSent) {
      res.status(502).json({ error: 'Stream unavailable' });
    } else {
      res.end();
    }
  } finally {
    req.off('close', onClose);
  }
}

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.disable('x-powered-by');

  // Same-origin clean MP4 streaming endpoints (supports HTTP Range seeking & iOS Safari)
  app.get('/api/stream/:id', handleVideoStream);
  app.head('/api/stream/:id', handleVideoStream);

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtml = path.join(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
