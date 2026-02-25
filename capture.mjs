import { chromium } from 'playwright';
import fs from 'fs';

const captureScreenshots = async () => {
  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  if (!fs.existsSync('./public/screenshots')) {
    fs.mkdirSync('./public/screenshots', { recursive: true });
  }

  const routes = [
    { path: '/', name: 'home' },
    { path: '/pameran', name: 'pameran' },
    { path: '/tentang', name: 'tentang' },
    { path: '/kontak', name: 'kontak' }
  ];

  for (const route of routes) {
    console.log(`Navigating to ${route.path}...`);
    await page.goto(`http://localhost:3000${route.path}`, { waitUntil: 'networkidle' });

    // Wait for GSAP animations to mostly settle
    await page.waitForTimeout(4000);

    console.log(`Capturing screenshot for ${route.name}...`);
    await page.screenshot({ path: `./public/screenshots/${route.name}.png`, fullPage: false });
  }

  await browser.close();
  console.log('Screenshots captured successfully.');
};

captureScreenshots().catch(console.error);
