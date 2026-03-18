#!/usr/bin/env node

const { Command } = require('commander');
const path = require('path');
const fs = require('fs');

const { generateIcons } = require('./lib/icons');
const { generateScreenshots } = require('./lib/screenshots');
const { generateDescriptions } = require('./lib/descriptions');
const { generatePrivacyPolicy } = require('./lib/privacy-policy');
const { generateMarketingCopy } = require('./lib/marketing-copy');

const program = new Command();

program
  .name('app-store-assets')
  .description('Generate all App Store submission assets')
  .version('1.0.0')
  .requiredOption('--app <name>', 'App name (e.g. picflip)')
  .option('--lang <code>', 'Language code: en, de, or all', 'all')
  .option('--icon <path>', 'Path to base icon (1024x1024 PNG)')
  .option('--out <dir>', 'Output directory', './output')
  .option('--dry-run', 'Show what would be generated without writing files')
  .option('--only <module>', 'Run only: icons, screenshots, descriptions, privacy, marketing');

program.parse();

const opts = program.opts();
const langs = opts.lang === 'all' ? ['en', 'de'] : [opts.lang];
const outDir = path.resolve(opts.out);

async function main() {
  console.log(`\n🎨 App Store Assets Generator`);
  console.log(`   App: ${opts.app}`);
  console.log(`   Languages: ${langs.join(', ')}`);
  console.log(`   Output: ${outDir}`);
  console.log(`   Dry run: ${!!opts.dryRun}\n`);

  if (!opts.dryRun) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const modules = opts.only ? [opts.only] : ['icons', 'screenshots', 'descriptions', 'privacy', 'marketing'];

  for (const mod of modules) {
    switch (mod) {
      case 'icons':
        await generateIcons({ app: opts.app, iconPath: opts.icon, outDir, dryRun: opts.dryRun });
        break;
      case 'screenshots':
        await generateScreenshots({ app: opts.app, langs, outDir, dryRun: opts.dryRun });
        break;
      case 'descriptions':
        await generateDescriptions({ app: opts.app, langs, outDir, dryRun: opts.dryRun });
        break;
      case 'privacy':
        await generatePrivacyPolicy({ app: opts.app, langs, outDir, dryRun: opts.dryRun });
        break;
      case 'marketing':
        await generateMarketingCopy({ app: opts.app, langs, outDir, dryRun: opts.dryRun });
        break;
      default:
        console.warn(`⚠️  Unknown module: ${mod}`);
    }
  }

  console.log(`\n✅ Done! Assets in ${outDir}\n`);
}

main().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
