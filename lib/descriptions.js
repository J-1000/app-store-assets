const fs = require('fs');
const path = require('path');

const ASO_KEYWORDS = {
  en: ['ai photo editor', 'photo style transfer', 'art filter', 'photo to painting', 'ai art generator',
       'photo effects', 'artistic photo', 'digital art', 'photo transformation', 'style transfer app'],
  de: ['KI Foto Editor', 'Foto Stilübertragung', 'Kunstfilter', 'Foto zu Gemälde', 'KI Kunst Generator',
       'Foto Effekte', 'Künstlerisches Foto', 'Digitale Kunst', 'Foto Verwandlung', 'Stil Transfer App'],
};

const DESCRIPTIONS = {
  picflip: {
    en: {
      name: 'Picflip AI — Photo Style Transfer',
      subtitle: 'Transform Photos into Art with AI',
      promotionalText: 'NEW: 50+ art styles including Watercolor, Oil Paint, Anime & more!',
      description: `Transform your photos into stunning works of art with Picflip AI — the most powerful AI photo style transfer app.

🎨 WHAT IS PICFLIP AI?
Picflip AI uses advanced neural style transfer to transform your everyday photos into breathtaking artistic masterpieces. Choose from 50+ curated art styles and watch your photos come alive.

✨ KEY FEATURES
• 50+ Art Styles — From classic oil painting to modern anime
• One-Tap Transform — Select a style, tap transform, done
• Before & After — Swipe to compare original and styled photos
• HD Export — Full resolution output, no watermarks
• On-Device Processing — Your photos never leave your device
• No Account Required — Start creating immediately

🖼️ POPULAR STYLES
• Oil Painting • Watercolor • Pencil Sketch
• Pop Art • Anime/Manga • Impressionist
• Cubist • Gothic • Vintage Film
• Neon Glow • Pixel Art • And many more!

🔒 PRIVACY FIRST
All AI processing happens on your device. We never upload, store, or access your photos. Your memories stay yours.

⭐ PICFLIP PRO
Unlock all 50+ styles, batch processing, and 4K export with Picflip Pro.

Perfect for social media content, gifts, wall art, or just having fun with your photos!

Keywords: ${ASO_KEYWORDS.en.join(', ')}`,
      keywords: ASO_KEYWORDS.en.join(','),
      whatsNew: 'Initial release! Transform your photos into art with 50+ AI styles.',
    },
    de: {
      name: 'Picflip AI — Foto Stil Transfer',
      subtitle: 'Verwandle Fotos in Kunst mit KI',
      promotionalText: 'NEU: 50+ Kunststile inkl. Aquarell, Ölgemälde, Anime & mehr!',
      description: `Verwandle deine Fotos in atemberaubende Kunstwerke mit Picflip AI — der leistungsstärksten KI Foto Stil Transfer App.

🎨 WAS IST PICFLIP AI?
Picflip AI nutzt fortschrittlichen neuronalen Stiltransfer, um deine Alltagsfotos in beeindruckende künstlerische Meisterwerke zu verwandeln. Wähle aus 50+ kuratierten Kunststilen.

✨ HAUPTFUNKTIONEN
• 50+ Kunststile — Von klassischem Ölgemälde bis modernem Anime
• Ein-Tipp-Verwandlung — Stil wählen, tippen, fertig
• Vorher & Nachher — Wische zum Vergleichen
• HD Export — Volle Auflösung, keine Wasserzeichen
• Verarbeitung auf dem Gerät — Deine Fotos verlassen nie dein Gerät
• Kein Konto nötig — Sofort loslegen

🖼️ BELIEBTE STILE
• Ölgemälde • Aquarell • Bleistiftzeichnung
• Pop Art • Anime/Manga • Impressionismus
• Kubismus • Gotik • Vintage Film
• Neon Glow • Pixel Art • Und viele mehr!

🔒 DATENSCHUTZ ZUERST
Alle KI-Verarbeitung findet auf deinem Gerät statt. Wir laden, speichern oder greifen nie auf deine Fotos zu.

⭐ PICFLIP PRO
Schalte alle 50+ Stile, Stapelverarbeitung und 4K Export frei.

Perfekt für Social Media, Geschenke, Wandkunst oder einfach Spaß mit deinen Fotos!

Keywords: ${ASO_KEYWORDS.de.join(', ')}`,
      keywords: ASO_KEYWORDS.de.join(','),
      whatsNew: 'Erstveröffentlichung! Verwandle deine Fotos in Kunst mit 50+ KI-Stilen.',
    }
  }
};

async function generateDescriptions({ app, langs, outDir, dryRun }) {
  console.log('📝 Generating App Store Descriptions...');

  const appData = DESCRIPTIONS[app];
  if (!appData) {
    console.log(`   ⚠️  No descriptions for app "${app}"`);
    return;
  }

  for (const lang of langs) {
    const data = appData[lang] || appData.en;
    const dir = path.join(outDir, 'metadata', lang);

    if (!dryRun) {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'name.txt'), data.name);
      fs.writeFileSync(path.join(dir, 'subtitle.txt'), data.subtitle);
      fs.writeFileSync(path.join(dir, 'promotional_text.txt'), data.promotionalText);
      fs.writeFileSync(path.join(dir, 'description.txt'), data.description);
      fs.writeFileSync(path.join(dir, 'keywords.txt'), data.keywords);
      fs.writeFileSync(path.join(dir, 'whats_new.txt'), data.whatsNew);
    }

    console.log(`   ✓ ${lang}: name, subtitle, description, keywords, promotional_text, whats_new`);
  }
  console.log('');
}

module.exports = { generateDescriptions, DESCRIPTIONS, ASO_KEYWORDS };
