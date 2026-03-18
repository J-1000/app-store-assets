const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

// App Store Connect screenshot sizes
const SCREENSHOT_SPECS = {
  'iPhone-6.7': { width: 1290, height: 2796, label: 'iPhone 6.7" (15 Pro Max)' },
  'iPhone-6.5': { width: 1284, height: 2778, label: 'iPhone 6.5" (14 Plus)' },
  'iPhone-5.5': { width: 1242, height: 2208, label: 'iPhone 5.5" (8 Plus)' },
  'iPad-12.9':  { width: 2048, height: 2732, label: 'iPad 12.9" Pro' },
};

const SCREEN_TEMPLATES = {
  picflip: [
    { id: 'hero',       headline: { en: 'Transform Photos with AI', de: 'Fotos mit KI verwandeln' }, subtitle: { en: 'One tap. Stunning results.', de: 'Ein Tipp. Atemberaubend.' }, bg: '#6366F1' },
    { id: 'styles',     headline: { en: 'Unlimited Art Styles',     de: 'Unbegrenzte Kunststile' },    subtitle: { en: '50+ curated styles',       de: '50+ kuratierte Stile' },        bg: '#8B5CF6' },
    { id: 'before-after', headline: { en: 'Before & After Magic',   de: 'Vorher & Nachher Magie' },   subtitle: { en: 'See the transformation',    de: 'Sieh die Verwandlung' },        bg: '#EC4899' },
    { id: 'export',     headline: { en: 'Share Everywhere',         de: 'Überall teilen' },            subtitle: { en: 'HD export, no watermark',   de: 'HD Export, kein Wasserzeichen' }, bg: '#10B981' },
    { id: 'privacy',    headline: { en: 'Your Photos Stay Yours',   de: 'Deine Fotos bleiben deine' }, subtitle: { en: 'On-device processing',      de: 'Verarbeitung auf dem Gerät' },   bg: '#3B82F6' },
  ]
};

async function generateScreenshots({ app, langs, outDir, dryRun }) {
  console.log('📸 Generating Screenshots...');

  const templates = SCREEN_TEMPLATES[app];
  if (!templates) {
    console.log(`   ⚠️  No templates for app "${app}", skipping`);
    return;
  }

  for (const lang of langs) {
    for (const [device, spec] of Object.entries(SCREENSHOT_SPECS)) {
      const dir = path.join(outDir, 'screenshots', lang, device);
      if (!dryRun) fs.mkdirSync(dir, { recursive: true });

      for (let i = 0; i < templates.length; i++) {
        const t = templates[i];
        const headline = t.headline[lang] || t.headline.en;
        const subtitle = t.subtitle[lang] || t.subtitle.en;
        const filename = `${String(i + 1).padStart(2, '0')}-${t.id}.png`;

        if (!dryRun) {
          // Create marketing screenshot with SVG overlay
          const svg = `
            <svg width="${spec.width}" height="${spec.height}" xmlns="http://www.w3.org/2000/svg">
              <rect width="100%" height="100%" fill="${t.bg}"/>
              <text x="50%" y="35%" text-anchor="middle" font-family="SF Pro Display, Helvetica, Arial" 
                    font-size="${Math.round(spec.width * 0.06)}" font-weight="bold" fill="white">${escapeXml(headline)}</text>
              <text x="50%" y="42%" text-anchor="middle" font-family="SF Pro Display, Helvetica, Arial" 
                    font-size="${Math.round(spec.width * 0.035)}" fill="rgba(255,255,255,0.8)">${escapeXml(subtitle)}</text>
              <rect x="${spec.width * 0.1}" y="${spec.height * 0.48}" width="${spec.width * 0.8}" height="${spec.height * 0.45}" 
                    rx="20" fill="rgba(0,0,0,0.2)"/>
              <text x="50%" y="${spec.height * 0.72}" text-anchor="middle" font-family="SF Pro Display, Helvetica, Arial" 
                    font-size="${Math.round(spec.width * 0.05)}" fill="rgba(255,255,255,0.4)">[App UI Placeholder]</text>
            </svg>`;

          await sharp(Buffer.from(svg))
            .resize(spec.width, spec.height)
            .png()
            .toFile(path.join(dir, filename));
        }

        console.log(`   ✓ ${lang}/${device}/${filename} (${spec.width}x${spec.height})`);
      }
    }
  }
  console.log(`   📁 ${langs.length * Object.keys(SCREENSHOT_SPECS).length * templates.length} screenshots generated\n`);
}

function escapeXml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

module.exports = { generateScreenshots, SCREENSHOT_SPECS, SCREEN_TEMPLATES };
