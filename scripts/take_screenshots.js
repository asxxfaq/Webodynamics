const { chromium } = require('playwright-core');
const path = require('path');
const fs = require('fs');

const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

const projects = [
  {
    id: "multivendor-ecommerce",
    url: "https://multivendor-frontend-nine.vercel.app",
    fileName: "mockup_multivendor.png",
    mobileFileName: "mockup_multivendor_mobile.png",
  },
  {
    id: "elaria-boutique",
    url: "https://elaria-ten.vercel.app",
    fileName: "mockup_elaria.png",
    mobileFileName: "mockup_elaria_mobile.png",
  },
  {
    id: "vyaparify-suite",
    url: "https://vyaparify-six.vercel.app",
    fileName: "mockup_vyaparify.png",
    mobileFileName: "mockup_vyaparify_mobile.png",
  },
  {
    id: "portfolio-mlnt",
    url: "https://portfolio-mlnt.vercel.app",
    fileName: "mockup_portfolio_mlnt.png",
    mobileFileName: "mockup_portfolio_mlnt_mobile.png",
  },
  {
    id: "weatherpulse-app",
    url: "https://weather-app-ecru-six-50.vercel.app",
    fileName: "mockup_weatherpulse.png",
    mobileFileName: "mockup_weatherpulse_mobile.png",
  },
];

async function capture() {
  const outputDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log('Launching Edge browser...');
  const browser = await chromium.launch({
    executablePath: EDGE_PATH,
    headless: true,
  });

  for (const project of projects) {
    console.log(`\n-----------------------------------`);
    console.log(`Capturing ${project.id} (${project.url})...`);

    // Desktop Screenshot (1440 x 900)
    try {
      const desktopContext = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2,
      });
      const desktopPage = await desktopContext.newPage();
      await desktopPage.goto(project.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await desktopPage.waitForTimeout(4000); // Allow animations & imagery to fully settle
      const desktopPath = path.join(outputDir, project.fileName);
      await desktopPage.screenshot({ path: desktopPath, fullPage: false });
      console.log(`✓ Desktop screenshot saved: ${project.fileName}`);
      await desktopContext.close();
    } catch (err) {
      console.error(`✗ Desktop screenshot failed for ${project.id}:`, err.message);
    }

    // Mobile Screenshot (390 x 844)
    try {
      const mobileContext = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1',
      });
      const mobilePage = await mobileContext.newPage();
      await mobilePage.goto(project.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await mobilePage.waitForTimeout(4000);
      const mobilePath = path.join(outputDir, project.mobileFileName);
      await mobilePage.screenshot({ path: mobilePath, fullPage: false });
      console.log(`✓ Mobile screenshot saved: ${project.mobileFileName}`);
      await mobileContext.close();
    } catch (err) {
      console.error(`✗ Mobile screenshot failed for ${project.id}:`, err.message);
    }
  }

  await browser.close();
  console.log('\n===================================');
  console.log('Finished capturing all website screenshots!');
}

capture().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
