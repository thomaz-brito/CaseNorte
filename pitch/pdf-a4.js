// Render an A4 PDF from a local HTML file: node pitch/pdf-a4.js <in.html> <out.pdf>
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + require('path').resolve(process.argv[2]), { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  await p.pdf({ path: process.argv[3], format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
