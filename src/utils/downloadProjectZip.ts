import { ASSETS } from '../data/birthdayContent';

export async function downloadProjectZip(): Promise<{ ok: boolean; error?: string }> {
  const endpoints = [ASSETS.projectZipApi, ASSETS.projectZip];

  for (const url of endpoints) {
    try {
      const response = await fetch(url, { credentials: 'include' });
      if (!response.ok) continue;

      const buffer = await response.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      // Verify valid PK\x03\x04 ZIP header (prevents saving HTML error/auth pages as .zip)
      if (bytes.length < 100 || bytes[0] !== 0x50 || bytes[1] !== 0x4b) {
        continue;
      }

      const blob = new Blob([buffer], { type: 'application/zip' });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'happy-birthday-react-app.zip';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
      return { ok: true };
    } catch {
      // try next fallback URL
    }
  }

  return {
    ok: false,
    error: 'Download blocked by browser preview. Use AI Studio Download App icon in the top bar.',
  };
}
