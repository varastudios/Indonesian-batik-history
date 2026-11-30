import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveServerPort(): number {
  const envPort = process.env.PORT;
  const nginxPort = process.env.NGINX_PORT;
  if (envPort && nginxPort && envPort === nginxPort) {
    return Number(process.env.DEFAULT_APP_PORT) || 3000;
  }
  return Number(envPort) || 3000;
}

const PORT = resolveServerPort();
const DIST_DIR = path.resolve(__dirname, 'dist');
const DIST_INDEX = path.resolve(DIST_DIR, 'index.html');
const RUNNING_VIA_TSX = process.execArgv.some((arg) => arg.includes('tsx'));
const IS_PROD =
  process.env.NODE_ENV === 'production' ||
  (fs.existsSync(DIST_INDEX) && !RUNNING_VIA_TSX && process.env.npm_lifecycle_event !== 'dev');

const SECTION_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Pusaka Batik — Indonesian Batik Heritage & Botanical Archive',
    description:
      'Explore traditional Indonesian batik motifs, regional origins across the archipelago, natural dye symbolism, and centuries of canting craftsmanship.'
  },
  '/encyclopedia': {
    title: 'Batik Encyclopedia & Motif Index — Pusaka Batik',
    description:
      'Search and filter 18 iconic Indonesian batik motifs across Java, Sumatra, Bali, Madura, Kalimantan, and Papua by region, pattern family, and natural dye.'
  },
  '/map': {
    title: 'Indonesian Archipelago Batik Map — Pusaka Batik',
    description:
      'Explore our interactive map of 14 Indonesian batik regions, discovering local techniques, botanical palettes, and iconic regional patterns.'
  },
  '/recognition': {
    title: 'Visual Batik Pattern Recognition Lab — Pusaka Batik',
    description:
      'Learn how to identify and distinguish classic Indonesian batik motifs like Parang vs. Lereng, Kawung vs. Nitik, and microscopic isen-isen details.'
  },
  '/compare': {
    title: 'Side-by-Side Batik Comparison Studio — Pusaka Batik',
    description:
      'Compare traditional Indonesian batik motifs side by side across regional origin, cultural symbolism, pattern structure, and botanical dye palettes.'
  },
  '/craft-colors': {
    title: 'Batik Classification & Natural Dye Colors — Pusaka Batik',
    description:
      'Understand the differences between Batik Tulis, Batik Cap, Batik Kombinasi, and printed cloth alongside Indonesia’s traditional botanical dye meanings.'
  },
  '/history-heritage': {
    title: 'Batik History, UNESCO 2009 & Artisans — Pusaka Batik',
    description:
      'Trace Indonesian batik from 13th-century temple reliefs to UNESCO Intangible Cultural Heritage recognition in 2009 and living artisan villages.'
  },
  '/journal': {
    title: 'Pusaka Batik Cultural Journal & Essays',
    description:
      'Read curated essays on Indonesian beeswax canting philosophy, natural botanical dye chemistry, bridal textiles, and outer-archipelago batik traditions.'
  },
  '/quiz': {
    title: 'Batik Knowledge & Pattern Quiz — Pusaka Batik',
    description:
      'Test your ability to recognize Indonesian batik motifs, regional origins, and UNESCO heritage traditions in our interactive 8-question challenge.'
  },
  '/saved': {
    title: 'Saved Batik Discovery Collection — Pusaka Batik',
    description:
      'Review your bookmarked Indonesian batik motifs and revisit their regional origins, cultural meanings, and dye palettes.'
  },
  '/about': {
    title: 'About Pusaka Batik Cultural Archive',
    description:
      'Learn about Pusaka Batik, a non-commercial educational archive preserving Indonesia’s traditional wax-resist motifs and botanical heritage.'
  }
};

const MOTIF_META: Record<string, { title: string; description: string; image: string }> = {
  'parang-rusak': {
    title: 'Parang Rusak Batik Motif — Yogyakarta & Solo',
    description:
      'Discover Parang Rusak, the sacred diagonal Javanese Keraton motif symbolizing moral fortitude, inner mastery, and unbroken perseverance.',
    image: '/src/assets/images/motif_parang_rusak_1796043492148.jpg'
  },
  kawung: {
    title: 'Kawung Batik Motif — Royal Four-Lobed Geometry',
    description:
      'Explore Batik Kawung from Yogyakarta, an ancient four-lobed sugar-palm geometric pattern symbolizing purity of heart and cosmic balance.',
    image: '/src/assets/images/motif_kawung_sekar_1796043493245.jpg'
  },
  'mega-mendung': {
    title: 'Mega Mendung Batik Motif — Cirebon Cloud Heritage',
    description:
      'Explore Cirebon’s iconic seven-layered Mega Mendung cloud batik, symbolizing patience, emotional composure, and maritime cultural exchange.',
    image: '/src/assets/images/motif_mega_mendung_1796043493155.jpg'
  },
  'pekalongan-buketan': {
    title: 'Buketan Pekalongan Batik — Coastal Botanical Art',
    description:
      'Discover Pekalongan Pesisir Batik Buketan, celebrated for delicate floral bouquets, songbirds, and pastel botanical craftsmanship.',
    image: '/src/assets/images/motif_pekalongan_buketan_1796043493656.jpg'
  },
  truntum: {
    title: 'Truntum Batik Motif — Surakarta Bridal Heritage',
    description:
      'Learn the story of Surakarta’s starry Truntum jasmine motif, traditionally worn by parents at Javanese weddings to bless newlyweds with love.',
    image: '/src/assets/images/hero_batik_garden_1796043493207.jpg'
  },
  sidomukti: {
    title: 'Sidomukti Batik Motif — Solo Prosperity Cloth',
    description:
      'Explore Batik Sidomukti from Surakarta, a golden-sogan ceremonial wedding pattern expressing prayers for dignity and enduring prosperity.',
    image: '/src/assets/images/hero_batik_garden_1796043493207.jpg'
  },
  'sekar-jagad': {
    title: 'Sekar Jagad Batik Motif — Flower of the World',
    description:
      'Discover Sekar Jagad, a mosaic batik of rounded island-like cells celebrating cultural diversity, wisdom, and universal human harmony.',
    image: '/src/assets/images/hero_batik_garden_1796043493207.jpg'
  },
  tambal: {
    title: 'Tambal Batik Motif — Sacred Patchwork Renewal',
    description:
      'Explore Yogyakarta’s Batik Tambal, a geometric triangular patchwork motif historically symbolizing spiritual healing, humility, and renewal.',
    image: '/src/assets/images/hero_batik_garden_1796043493207.jpg'
  },
  'lereng-garut': {
    title: 'Lereng Garutan Batik — Priangan Mountain Slopes',
    description:
      'Discover Batik Lereng Garutan from West Java, pairing gentle unhooked diagonal ribbons with luminous gumading ivory backgrounds.',
    image: '/src/assets/images/hero_batik_garden_1796043493207.jpg'
  },
  'ceplok-grompol': {
    title: 'Ceplok Grompol Batik — Auspicious Rosettes',
    description:
      'Explore Yogyakarta’s Ceplok Grompol motif, an orthogonal rosette grid invoking the gathering of harmony, blessings, and family unity.',
    image: '/src/assets/images/motif_kawung_sekar_1796043493245.jpg'
  },
  nitik: {
    title: 'Nitik Batik Motif — Woven Square-Dot Patola Art',
    description:
      'Discover Yogyakarta’s Batik Nitik, crafted from thousands of square wax dots echoing ancient Indian Patola silk weaves.',
    image: '/src/assets/images/motif_kawung_sekar_1796043493245.jpg'
  },
  sidoasih: {
    title: 'Sidoasih Batik Motif — Surakarta Bridal Compassion',
    description:
      'Explore Batik Sidoasih from Surakarta, a tender floral diamond lattice worn at weddings to invoke lifelong empathy and affection.',
    image: '/src/assets/images/hero_batik_garden_1796043493207.jpg'
  },
  gringsing: {
    title: 'Gringsing Batik Motif — Protective Sacred Scales',
    description:
      'Discover Batik Gringsing of Tuban and Bali, an ancient Majapahit-era fish-scale motif symbolizing protection from illness and balance.',
    image: '/src/assets/images/hero_batik_garden_1796043493207.jpg'
  },
  'tiga-negeri': {
    title: 'Lasem Tiga Negeri Batik — Three-City Masterwork',
    description:
      'Explore Lasem’s legendary Batik Tiga Negeri, historically dyed across three Javanese cities for crimson, indigo, and sogan brown.',
    image: '/src/assets/images/motif_pekalongan_buketan_1796043493656.jpg'
  },
  gentongan: {
    title: 'Gentongan Madura Batik — Clay-Vat Botanical Dyes',
    description:
      'Discover Madura’s Batik Gentongan from Tanjung Bumi, matured for months inside buried terracotta jars for luminous natural hues.',
    image: '/src/assets/images/motif_pekalongan_buketan_1796043493656.jpg'
  },
  'pring-sedapur': {
    title: 'Pring Sedapur Batik — Magetan Bamboo Resilience',
    description:
      'Explore Batik Pring Sedapur from East Java, depicting clumped bamboo groves symbolizing communal solidarity and quiet resilience.',
    image: '/src/assets/images/hero_batik_garden_1796043493207.jpg'
  },
  besurek: {
    title: 'Besurek Bengkulu Batik — Calligraphy & Rafflesia',
    description:
      'Discover Sumatra’s Batik Besurek from Bengkulu, uniting rhythmic calligraphic-style strokes with the giant Rafflesia arnoldii flower.',
    image: '/src/assets/images/hero_batik_garden_1796043493207.jpg'
  },
  cendrawasih: {
    title: 'Batik Cendrawasih Papua — Bird of Paradise',
    description:
      'Explore Batik Cendrawasih from Papua, blending sacred Bird of Paradise plumes with Sentani spirals and Tifa drum geometry.',
    image: '/src/assets/images/hero_batik_garden_1796043493207.jpg'
  }
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL;
  if (configured && configured !== 'MY_APP_URL' && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() || req.protocol || 'https';
  const host = (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim() || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function resolvePageMeta(pathname: string): {
  title: string;
  description: string;
  image: string;
  isMotif: boolean;
} {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (normalized.startsWith('/motif/')) {
    const motifId = decodeURIComponent(normalized.replace('/motif/', ''));
    const motif = MOTIF_META[motifId];
    if (motif) {
      return { ...motif, isMotif: true };
    }
  }
  const sec = SECTION_META[normalized] || SECTION_META['/'];
  return {
    ...sec,
    image: '/src/assets/images/hero_batik_garden_1796043493207.jpg',
    isMotif: false
  };
}

function injectRouteMeta(html: string, pathname: string, baseUrl: string): string {
  const meta = resolvePageMeta(pathname);
  const safeTitle = escapeHtml(meta.title);
  const safeDesc = escapeHtml(meta.description);
  const canonicalPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const fullUrl = escapeHtml(`${baseUrl}${canonicalPath}`);
  const fullImage = escapeHtml(`${baseUrl}${meta.image}`);

  const jsonLd = meta.isMotif
    ? {
        '@context': 'https://schema.org',
        '@type': 'VisualArtwork',
        name: meta.title,
        description: meta.description,
        url: `${baseUrl}${canonicalPath}`,
        image: `${baseUrl}${meta.image}`,
        artform: 'Batik Textile Art',
        isPartOf: {
          '@type': 'WebSite',
          name: 'Pusaka Batik',
          url: baseUrl
        }
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: meta.title,
        description: meta.description,
        url: `${baseUrl}${canonicalPath}`,
        isPartOf: {
          '@type': 'WebSite',
          name: 'Pusaka Batik',
          url: baseUrl
        },
        about: {
          '@type': 'Thing',
          name: 'Indonesian Batik Intangible Cultural Heritage'
        }
      };

  const jsonLdString = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

  let updated = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${fullUrl}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${fullImage}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${fullImage}" />`
    )
    .replace(
      /<script\s+type="application\/ld\+json"\s+id="pusaka-jsonld">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" id="pusaka-jsonld">${jsonLdString}</script>`
    );

  if (/<link\s+rel="canonical"/i.test(updated)) {
    updated = updated.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${fullUrl}" />`
    );
  } else {
    updated = updated.replace(/<\/head>/i, `  <link rel="canonical" href="${fullUrl}" />\n  </head>`);
  }

  return updated;
}

async function startServer() {
  const app = express();

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'pusaka-batik', mode: IS_PROD ? 'production' : 'development' });
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const robots = [
      'User-agent: *',
      'Allow: /',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`
    ].join('\n');
    res.type('text/plain').send(robots);
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const sectionRoutes = Object.keys(SECTION_META);
    const motifRoutes = Object.keys(MOTIF_META).map((id) => `/motif/${id}`);
    const allRoutes = [...sectionRoutes, ...motifRoutes];
    const today = new Date().toISOString().split('T')[0];

    const urlEntries = allRoutes
      .map((routePath) => {
        const priority = routePath === '/' ? '1.0' : routePath.startsWith('/motif/') ? '0.8' : '0.9';
        return `  <url>\n    <loc>${escapeHtml(`${baseUrl}${routePath}`)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
      })
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom'
    });

    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const pathname = url.split('?')[0];
        const baseUrl = getBaseUrl(req);
        let template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        template = injectRouteMeta(template, pathname, baseUrl);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    app.use(express.static(DIST_DIR, { index: false }));

    app.use('*', (req, res) => {
      const pathname = req.originalUrl.split('?')[0];
      const baseUrl = getBaseUrl(req);
      let template = fs.readFileSync(DIST_INDEX, 'utf-8');
      template = injectRouteMeta(template, pathname, baseUrl);
      res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Pusaka Batik server (${IS_PROD ? 'production' : 'development'}) listening on http://0.0.0.0:${PORT}`
    );
  });
}

startServer();
