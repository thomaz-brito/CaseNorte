const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 900, height: 1200 } });
  await p.goto('file://' + process.argv[2], { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  await p.emulateMedia({ media: 'screen' });
  const h = await p.evaluate(() => Math.ceil(document.documentElement.scrollHeight));
  await p.addStyleTag({ content: '@page{margin:0} html,body{background:#0f1420}' });
  await p.pdf({ path: process.argv[3], width: '900px', height: (h + 2) + 'px', printBackground: true, margin: {top:'0',bottom:'0',left:'0',right:'0'} });
  await b.close();
})();
