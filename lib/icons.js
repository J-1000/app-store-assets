const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

// All required iOS app icon sizes
const IOS_ICON_SIZES = [
  { size: 20, scales: [2, 3], usage: 'iPhone Notification' },
  { size: 29, scales: [2, 3], usage: 'iPhone Settings' },
  { size: 40, scales: [2, 3], usage: 'iPhone Spotlight' },
  { size: 60, scales: [2, 3], usage: 'iPhone App' },
  { size: 20, scales: [1, 2], usage: 'iPad Notification' },
  { size: 29, scales: [1, 2], usage: 'iPad Settings' },
  { size: 40, scales: [1, 2], usage: 'iPad Spotlight' },
  { size: 76, scales: [1, 2], usage: 'iPad App' },
  { size: 83.5, scales: [2], usage: 'iPad Pro App' },
  { size: 1024, scales: [1], usage: 'App Store' },
];

async function generateIcons({ app, iconPath, outDir, dryRun }) {
  console.log('📱 Generating App Icons...');
  
  const iconDir = path.join(outDir, 'AppIcon.appiconset');
  const contents = { images: [], info: { version: 1, author: 'app-store-assets' } };

  // Generate a placeholder icon if no source provided
  let sourceBuffer;
  if (iconPath && fs.existsSync(iconPath)) {
    sourceBuffer = fs.readFileSync(iconPath);
  } else {
    console.log('   ℹ️  No icon source provided, generating placeholder');
    sourceBuffer = await sharp({
      create: { width: 1024, height: 1024, channels: 4, background: { r: 99, g: 102, b: 241, alpha: 1 } }
    }).png().toBuffer();
  }

  if (!dryRun) {
    fs.mkdirSync(iconDir, { recursive: true });
  }

  const seen = new Set();
  for (const entry of IOS_ICON_SIZES) {
    for (const scale of entry.scales) {
      const px = Math.round(entry.size * scale);
      const filename = `icon-${entry.size}x${entry.size}@${scale}x.png`;
      const key = filename;
      if (seen.has(key)) continue;
      seen.add(key);

      contents.images.push({
        size: `${entry.size}x${entry.size}`,
        idiom: entry.size >= 76 ? 'ipad' : 'iphone',
        filename,
        scale: `${scale}x`
      });

      if (!dryRun) {
        await sharp(sourceBuffer)
          .resize(px, px, { fit: 'cover' })
          .png()
          .toFile(path.join(iconDir, filename));
      }
      console.log(`   ✓ ${filename} (${px}x${px}) — ${entry.usage}`);
    }
  }

  if (!dryRun) {
    fs.writeFileSync(
      path.join(iconDir, 'Contents.json'),
      JSON.stringify(contents, null, 2)
    );
  }

  console.log(`   📁 ${seen.size} icons generated\n`);
}

module.exports = { generateIcons, IOS_ICON_SIZES };
