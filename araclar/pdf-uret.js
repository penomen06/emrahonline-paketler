// Rehber sayfalarından rehberler/pdf/ içindeki PDF'leri üretir.
// Bir rehberi değiştirince ya da yenisini ekleyince çalıştır: node araclar/pdf-uret.js
// Gereken: npm i playwright && npx playwright install chromium
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

(async () => {
  const kok = path.join(__dirname, '..');
  const hedef = path.join(kok, 'rehberler', 'pdf');
  fs.mkdirSync(hedef, { recursive: true });
  const tarayici = await chromium.launch();
  const sayfa = await tarayici.newPage();
  for (const ad of fs.readdirSync(kok).filter(f => /-(paketi|rehberi)\.html$/.test(f))) {
    await sayfa.goto(pathToFileURL(path.join(kok, ad)).href, { waitUntil: 'networkidle' });
    await sayfa.evaluate(() => document.fonts.ready);
    await sayfa.pdf({
      path: path.join(hedef, ad.replace('.html', '.pdf')),
      format: 'A4', printBackground: true, scale: 0.8,
      margin: { top: '12mm', bottom: '14mm', left: '8mm', right: '8mm' },
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#4b5563">Emrahonline · youtube.com/@emrah-online · <span class="pageNumber"></span>/<span class="totalPages"></span></div>',
    });
    console.log(ad);
  }
  await tarayici.close();
})();
