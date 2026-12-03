export default async function handler(req, res) {
  const { kabar = '', site = 'https://pojok-warga.vercel.app' } = req.query;
  const API_URL = 'https://script.google.com/macros/s/AKfycbzcDf1tBiWBiLlInkP3VpFTmYeuOUmN2f8BngGSZgUGkkACVPt-5j2e-fwAqSDG5vHE/exec';

  let title = 'POJOK WARGA — Suara Kampung, Kabar Nyata Untuk Dunia';
  let desc = 'Portal berita warga menyajikan info kampung, peristiwa lokal, dan ekonomi rakyat.';
  let image = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1000&q=80';

  try {
    const response = await fetch(`${API_URL}?action=getAll`);
    const data = await response.json();
    if (data.status === 'success' && Array.isArray(data.berita)) {
      const found = data.berita.find((item) => String(item.id) === String(kabar));
      if (found) {
        title = found.title || title;
        desc = found.excerpt || desc;
        image = found.image || image;
      }
    }
  } catch (e) {}

  const targetUrl = kabar ? `${site}/?kabar=${encodeURIComponent(kabar)}` : site;
  const esc = (str) => String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>${esc(title)}</title>
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="POJOK WARGA" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:image" content="${esc(image)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${esc(image)}" />
  <meta http-equiv="refresh" content="0;url=${esc(targetUrl)}" />
</head>
<body>
  <script>window.location.replace(${JSON.stringify(targetUrl)});</script>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(html);
}
