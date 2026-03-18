const fs = require('fs');
const path = require('path');

const POLICIES = {
  picflip: {
    en: `# Privacy Policy for Picflip AI

**Last Updated: ${new Date().toISOString().split('T')[0]}**

## Introduction

Picflip AI ("we", "our", "the app") is committed to protecting your privacy. This policy explains how we handle your data when you use our photo style transfer application.

## Data Collection

### Photos
- **We do NOT collect, upload, or store your photos.**
- All AI/ML processing happens entirely on your device using Apple's Core ML framework.
- Photos are processed in memory and never transmitted to any server.

### Personal Information
- We do not require account creation.
- We do not collect names, emails, or any personally identifiable information.

### Analytics
- We may collect anonymous, aggregated usage statistics (e.g., which styles are popular) through Apple's built-in App Analytics.
- No personally identifiable information is included in analytics.

### Purchases
- In-app purchases are processed entirely by Apple. We do not have access to your payment information.

## Data Storage
- No user data is stored on our servers.
- Style preferences and app settings are stored locally on your device.

## Third-Party Services
- **Apple App Store** — For app distribution and in-app purchases
- **Apple Core ML** — For on-device AI processing
- No third-party advertising or tracking SDKs are used.

## Children's Privacy
Picflip AI does not knowingly collect data from children under 13. The app is suitable for all ages as no personal data is collected.

## Your Rights
Since we don't collect personal data, there is no data to access, modify, or delete. Your photos remain entirely under your control on your device.

## Changes to This Policy
We may update this policy from time to time. Changes will be posted within the app and on our website.

## Contact
If you have questions about this privacy policy, contact us at:
- Email: privacy@picflip.ai

---
*This privacy policy is effective as of the date listed above.*`,

    de: `# Datenschutzerklärung für Picflip AI

**Zuletzt aktualisiert: ${new Date().toISOString().split('T')[0]}**

## Einleitung

Picflip AI ("wir", "unsere", "die App") verpflichtet sich zum Schutz Ihrer Privatsphäre. Diese Richtlinie erklärt, wie wir mit Ihren Daten umgehen.

## Datenerhebung

### Fotos
- **Wir erfassen, laden oder speichern Ihre Fotos NICHT.**
- Die gesamte KI/ML-Verarbeitung erfolgt ausschließlich auf Ihrem Gerät mit Apples Core ML Framework.
- Fotos werden im Arbeitsspeicher verarbeitet und nie an einen Server übertragen.

### Persönliche Informationen
- Wir erfordern keine Kontoerstellung.
- Wir erfassen keine Namen, E-Mail-Adressen oder persönlich identifizierbare Informationen.

### Analytik
- Wir können anonyme, aggregierte Nutzungsstatistiken über Apples integrierte App Analytics erfassen.
- Keine persönlich identifizierbaren Informationen sind in der Analytik enthalten.

### Käufe
- In-App-Käufe werden vollständig von Apple abgewickelt. Wir haben keinen Zugriff auf Ihre Zahlungsinformationen.

## Datenspeicherung
- Keine Benutzerdaten werden auf unseren Servern gespeichert.
- Stilpräferenzen und App-Einstellungen werden lokal auf Ihrem Gerät gespeichert.

## Drittanbieterdienste
- **Apple App Store** — Für App-Vertrieb und In-App-Käufe
- **Apple Core ML** — Für KI-Verarbeitung auf dem Gerät
- Keine Drittanbieter-Werbe- oder Tracking-SDKs werden verwendet.

## Datenschutz für Kinder
Picflip AI erfasst wissentlich keine Daten von Kindern unter 13 Jahren. Die App ist für alle Altersgruppen geeignet, da keine persönlichen Daten erfasst werden.

## Ihre Rechte
Da wir keine persönlichen Daten erfassen, gibt es keine Daten zum Zugreifen, Ändern oder Löschen. Ihre Fotos bleiben vollständig unter Ihrer Kontrolle auf Ihrem Gerät.

## Änderungen dieser Richtlinie
Wir können diese Richtlinie von Zeit zu Zeit aktualisieren. Änderungen werden in der App und auf unserer Website veröffentlicht.

## Kontakt
Bei Fragen zu dieser Datenschutzerklärung kontaktieren Sie uns unter:
- E-Mail: privacy@picflip.ai

---
*Diese Datenschutzerklärung gilt ab dem oben genannten Datum.*`
  }
};

async function generatePrivacyPolicy({ app, langs, outDir, dryRun }) {
  console.log('🔒 Generating Privacy Policy...');

  const appPolicy = POLICIES[app];
  if (!appPolicy) {
    console.log(`   ⚠️  No policy template for "${app}"`);
    return;
  }

  for (const lang of langs) {
    const policy = appPolicy[lang] || appPolicy.en;
    const dir = path.join(outDir, 'legal', lang);

    if (!dryRun) {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'privacy-policy.md'), policy);
      // Also generate HTML version
      const html = `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Privacy Policy - Picflip AI</title><style>body{font-family:-apple-system,system-ui,sans-serif;max-width:800px;margin:0 auto;padding:20px;line-height:1.6;color:#333}h1{color:#6366F1}h2{color:#4F46E5;border-bottom:1px solid #E5E7EB;padding-bottom:8px}h3{color:#6B7280}</style></head><body>${markdownToHtml(policy)}</body></html>`;
      fs.writeFileSync(path.join(dir, 'privacy-policy.html'), html);
    }

    console.log(`   ✓ ${lang}: privacy-policy.md, privacy-policy.html`);
  }
  console.log('');
}

function markdownToHtml(md) {
  return md
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^/, '<p>').replace(/$/, '</p>');
}

module.exports = { generatePrivacyPolicy, POLICIES };
