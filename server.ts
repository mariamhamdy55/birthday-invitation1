import express from 'express';
import fs from 'fs/promises';
import os from 'os';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';
import { fileURLToPath } from 'url';

const execFileAsync = promisify(execFile);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = 3000;

  app.post(
    '/api/convert-mp4',
    express.raw({ type: 'application/octet-stream', limit: '90mb' }),
    async (req, res) => {
      const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'mvite-'));
      const inputPath = path.join(tempDir, 'input.webm');
      const outputPath = path.join(tempDir, 'output.mp4');

      try {
        if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
          res.status(400).json({ error: 'Empty video payload.' });
          return;
        }

        await fs.writeFile(inputPath, req.body);

        await execFileAsync(
          'ffmpeg',
          [
            '-y',
            '-i',
            inputPath,
            '-c:v',
            'libx264',
            '-preset',
            'veryfast',
            '-crf',
            '18',
            '-pix_fmt',
            'yuv420p',
            '-r',
            '30',
            '-s',
            '1080x1920',
            '-c:a',
            'aac',
            '-b:a',
            '192k',
            '-movflags',
            '+faststart',
            outputPath,
          ],
          { timeout: 60_000 }
        );

        const mp4Buffer = await fs.readFile(outputPath);
        res.setHeader('Content-Type', 'video/mp4');
        res.setHeader('Content-Disposition', 'attachment; filename="mvite-signature-tiktok-1080x1920.mp4"');
        res.send(mp4Buffer);
      } catch (err) {
        console.error('FFmpeg conversion error:', err);
        res.status(500).json({ error: 'MP4 conversion failed.' });
      } finally {
        await fs.rm(tempDir, { recursive: true, force: true }).catch(() => {});
      }
    }
  );

  app.get('/api/download-project-zip', async (_req, res) => {
    const candidates = [
      path.resolve(__dirname, 'public', 'downloads', 'happy-birthday-react-app.zip'),
      path.resolve(__dirname, 'dist', 'downloads', 'happy-birthday-react-app.zip'),
    ];
    for (const filePath of candidates) {
      try {
        await fs.access(filePath);
        res.setHeader('Content-Type', 'application/zip');
        res.setHeader(
          'Content-Disposition',
          'attachment; filename="happy-birthday-react-app.zip"'
        );
        res.setHeader('Cache-Control', 'no-store');
        res.sendFile(filePath);
        return;
      } catch {
        // try next candidate
      }
    }
    res.status(404).json({ error: 'Project zip not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer();
