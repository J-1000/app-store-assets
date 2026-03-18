# App Store Assets Generator

Generate all assets needed for App Store submission in minutes.

## Quick Start

```bash
npm install
node generate.js --app picflip --lang all
```

## Usage

```bash
# Generate everything (EN + DE)
node generate.js --app picflip

# German only
node generate.js --app picflip --lang de

# Only icons with custom source
node generate.js --app picflip --only icons --icon ./my-icon.png

# Dry run (preview without generating)
node generate.js --app picflip --dry-run

# Specific module
node generate.js --app picflip --only marketing
```

## What's Generated

```
output/
├── AppIcon.appiconset/     # All iOS icon sizes + Contents.json
│   ├── icon-20x20@2x.png
│   ├── icon-20x20@3x.png
│   └── ...
├── screenshots/            # Marketing screenshots per device
│   ├── en/
│   │   ├── iPhone-6.7/
│   │   ├── iPhone-6.5/
│   │   ├── iPhone-5.5/
│   │   └── iPad-12.9/
│   └── de/
├── metadata/               # App Store Connect text fields
│   ├── en/
│   │   ├── name.txt
│   │   ├── subtitle.txt
│   │   ├── description.txt
│   │   ├── keywords.txt
│   │   ├── promotional_text.txt
│   │   └── whats_new.txt
│   └── de/
├── legal/                  # Privacy policy (MD + HTML)
│   ├── en/
│   └── de/
└── marketing/              # A/B test copy variants
    ├── en/
    │   ├── ai-photo-editor.md
    │   ├── photo-style-transform.md
    │   ├── art-generator.md
    │   └── all-variants.json
    └── de/
```

## Modules

| Module | Flag | Description |
|--------|------|-------------|
| Icons | `--only icons` | All iOS icon sizes from a base 1024x1024 |
| Screenshots | `--only screenshots` | Marketing screenshots for all device sizes |
| Descriptions | `--only descriptions` | ASO-optimized App Store text |
| Privacy | `--only privacy` | GDPR/privacy-compliant policy |
| Marketing | `--only marketing` | A/B test copy variants |

## Adding Custom Icon

Provide a 1024x1024 PNG as the base icon:

```bash
node generate.js --app picflip --icon ./assets/picflip-icon.png
```

## Customizing Screenshots

Replace the placeholder screenshots with actual app UI by placing screenshots in `assets/screens/` and updating `lib/screenshots.js` templates.

## License

MIT
