const fs = require('fs');
const path = require('path');

const MARKETING_ANGLES = {
  picflip: {
    'ai-photo-editor': {
      en: {
        headline: 'The AI Photo Editor That Actually Wows',
        tagline: 'Transform any photo into gallery-worthy art in seconds',
        hook: 'Tired of basic filters? Picflip AI uses real neural style transfer — not just overlays.',
        cta: 'Download Free — Start Creating',
        adCopy: 'Your photos deserve better than Instagram filters. Picflip AI transforms them into real art using advanced AI. 50+ styles. One tap. No watermarks. Try it free.',
      },
      de: {
        headline: 'Der KI Foto-Editor der wirklich begeistert',
        tagline: 'Verwandle jedes Foto in galeriereife Kunst — in Sekunden',
        hook: 'Genug von einfachen Filtern? Picflip AI nutzt echten neuronalen Stiltransfer.',
        cta: 'Kostenlos laden — Jetzt kreieren',
        adCopy: 'Deine Fotos verdienen mehr als Instagram-Filter. Picflip AI verwandelt sie in echte Kunst mit fortschrittlicher KI. 50+ Stile. Ein Tipp. Keine Wasserzeichen. Jetzt kostenlos testen.',
      }
    },
    'photo-style-transform': {
      en: {
        headline: 'Photo → Masterpiece in One Tap',
        tagline: 'Neural style transfer that turns memories into art',
        hook: 'What if every photo you took could look like it was painted by a master artist?',
        cta: 'Transform Your First Photo Free',
        adCopy: 'Oil painting. Watercolor. Anime. Picflip AI applies real artistic styles to your photos using on-device AI. Private. Fast. Beautiful. Download now.',
      },
      de: {
        headline: 'Foto → Meisterwerk in einem Tipp',
        tagline: 'Neuronaler Stiltransfer verwandelt Erinnerungen in Kunst',
        hook: 'Was wäre, wenn jedes deiner Fotos wie von einem Meisterkünstler gemalt aussehen könnte?',
        cta: 'Erstes Foto kostenlos verwandeln',
        adCopy: 'Ölgemälde. Aquarell. Anime. Picflip AI wendet echte Kunststile auf deine Fotos an — direkt auf dem Gerät. Privat. Schnell. Wunderschön.',
      }
    },
    'art-generator': {
      en: {
        headline: 'Turn Your Camera Roll Into an Art Gallery',
        tagline: 'AI-powered art from your own photos',
        hook: 'You don\'t need to be an artist. You just need Picflip AI.',
        cta: 'Create Art From Your Photos',
        adCopy: 'No drawing skills needed. Picflip AI transforms your photos into stunning art — oil paintings, watercolors, anime, and 50+ more styles. All processed on your device. Your photos stay private.',
      },
      de: {
        headline: 'Verwandle deine Kamerarolle in eine Kunstgalerie',
        tagline: 'KI-gestützte Kunst aus deinen eigenen Fotos',
        hook: 'Du musst kein Künstler sein. Du brauchst nur Picflip AI.',
        cta: 'Erstelle Kunst aus deinen Fotos',
        adCopy: 'Keine Zeichenkenntnisse nötig. Picflip AI verwandelt deine Fotos in atemberaubende Kunst — Ölgemälde, Aquarelle, Anime und 50+ weitere Stile. Alles auf deinem Gerät verarbeitet.',
      }
    }
  }
};

async function generateMarketingCopy({ app, langs, outDir, dryRun }) {
  console.log('📣 Generating Marketing Copy Variants...');

  const angles = MARKETING_ANGLES[app];
  if (!angles) {
    console.log(`   ⚠️  No marketing copy for "${app}"`);
    return;
  }

  for (const lang of langs) {
    const dir = path.join(outDir, 'marketing', lang);
    if (!dryRun) fs.mkdirSync(dir, { recursive: true });

    const allCopy = [];
    for (const [angle, data] of Object.entries(angles)) {
      const copy = data[lang] || data.en;
      allCopy.push({ angle, ...copy });

      if (!dryRun) {
        const content = `# ${copy.headline}\n\n**Tagline:** ${copy.tagline}\n\n**Hook:** ${copy.hook}\n\n**CTA:** ${copy.cta}\n\n**Ad Copy:**\n${copy.adCopy}\n`;
        fs.writeFileSync(path.join(dir, `${angle}.md`), content);
      }
      console.log(`   ✓ ${lang}/${angle}: "${copy.headline}"`);
    }

    if (!dryRun) {
      fs.writeFileSync(path.join(dir, 'all-variants.json'), JSON.stringify(allCopy, null, 2));
    }
  }
  console.log('');
}

module.exports = { generateMarketingCopy, MARKETING_ANGLES };
