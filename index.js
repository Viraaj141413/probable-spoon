const { chromium } = require("playwright");
const readline = require("readline-sync");
const colors = require("colors");
require("dotenv").config();

// Configuration
const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36 Edg/118.0.0.0'
];

const VIEWPORTS = [
  { width: 1920, height: 1080 },
  { width: 1366, height: 768 },
  { width: 1536, height: 864 },
  { width: 1440, height: 900 }
];

// Utility Functions
function randomDelay(min = 2000, max = 8000) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function loadProxies() {
  const proxyEnv = process.env.PROXY_LIST;
  if (!proxyEnv) return [];

  // Support comma-separated proxy list
  return proxyEnv.split(',').map(p => p.trim()).filter(p => p && !p.includes('user:pass@ip:port'));
}

function getProxyConfig(proxies, index) {
  if (!proxies || proxies.length === 0) return undefined;

  const proxy = proxies[index % proxies.length];

  // Parse proxy URL
  try {
    const url = new URL(proxy);
    return {
      server: `${url.protocol}//${url.host}`,
      username: url.username || undefined,
      password: url.password || undefined
    };
  } catch (e) {
    return { server: proxy };
  }
}

// Human-like behavior simulation
async function humanDelay(min = 2000, max = 5000) {
  await new Promise(resolve => setTimeout(resolve, randomDelay(min, max)));
}

async function randomMouseMovement(page) {
  try {
    const x = Math.floor(Math.random() * 800) + 100;
    const y = Math.floor(Math.random() * 600) + 100;
    await page.mouse.move(x, y, { steps: Math.floor(Math.random() * 20) + 10 });
  } catch (e) {
    // Ignore mouse movement errors
  }
}

async function randomScroll(page) {
  try {
    const scrollAmount = Math.floor(Math.random() * 500) + 200;
    await page.evaluate((amount) => {
      window.scrollBy({
        top: amount,
        behavior: 'smooth'
      });
    }, scrollAmount);
    await humanDelay(1000, 3000);
  } catch (e) {
    // Ignore scroll errors
  }
}

// Main automation functions
async function generateView(videoUrl, instanceId, proxyConfig) {
  const browser = await chromium.launch({
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--window-position=0,0',
      '--ignore-certificate-errors'
    ]
  });

  try {
    const context = await browser.newContext({
      proxy: proxyConfig,
      userAgent: randomChoice(USER_AGENTS),
      viewport: randomChoice(VIEWPORTS),
      locale: 'en-US',
      timezoneId: 'America/New_York',
      permissions: [],
      ignoreHTTPSErrors: true
    });

    const page = await context.newPage();

    // Stealth: Remove webdriver property
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'webdriver', {
        get: () => false
      });
    });

    console.log(colors.cyan(`[Instance ${instanceId}]`) + ` Navigating to video...`);
    await page.goto(videoUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });

    await humanDelay(2000, 4000);
    await randomMouseMovement(page);

    // Try to click play if video is paused
    try {
      const playButton = 'button.ytp-large-play-button, button.ytp-play-button';
      const button = await page.$(playButton);
      if (button) {
        await humanDelay(1000, 2000);
        await button.click();
        console.log(colors.cyan(`[Instance ${instanceId}]`) + ` Clicked play button`);
      }
    } catch (e) {
      // Video might auto-play
    }

    // Simulate watching behavior
    const watchTime = randomDelay(30000, 120000); // 30-120 seconds
    console.log(colors.cyan(`[Instance ${instanceId}]`) + ` Watching for ${Math.floor(watchTime / 1000)} seconds...`);

    const scrollInterval = setInterval(async () => {
      await randomScroll(page);
      await randomMouseMovement(page);
    }, randomDelay(10000, 20000));

    await new Promise(resolve => setTimeout(resolve, watchTime));
    clearInterval(scrollInterval);

    console.log(colors.green(`[Instance ${instanceId}]`) + ` ✓ View completed successfully!`);

    await browser.close();
    return true;
  } catch (error) {
    console.log(colors.red(`[Instance ${instanceId}]`) + ` ✗ Error: ${error.message}`);
    await browser.close();
    return false;
  }
}

async function generateLike(videoUrl, instanceId, proxyConfig) {
  const browser = await chromium.launch({
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--window-position=0,0',
      '--ignore-certificate-errors'
    ]
  });

  try {
    const context = await browser.newContext({
      proxy: proxyConfig,
      userAgent: randomChoice(USER_AGENTS),
      viewport: randomChoice(VIEWPORTS),
      locale: 'en-US',
      timezoneId: 'America/New_York',
      permissions: [],
      ignoreHTTPSErrors: true
    });

    const page = await context.newPage();

    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'webdriver', {
        get: () => false
      });
    });

    console.log(colors.cyan(`[Instance ${instanceId}]`) + ` Navigating to video...`);
    await page.goto(videoUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });

    await humanDelay(3000, 6000);
    await randomMouseMovement(page);
    await randomScroll(page);

    console.log(colors.cyan(`[Instance ${instanceId}]`) + ` Looking for like button...`);

    // Try to find and click like button
    const likeSelectors = [
      'button[aria-label*="like this video"]',
      'like-button-view-model button',
      'ytd-toggle-button-renderer.ytd-menu-renderer button',
      '#top-level-buttons-computed > segmented-like-dislike-button-view-model > yt-smartimation > div > div > like-button-view-model > toggle-button-view-model > button'
    ];

    let liked = false;
    for (const selector of likeSelectors) {
      try {
        const button = await page.$(selector);
        if (button) {
          await humanDelay(1000, 3000);
          await randomMouseMovement(page);
          await button.click();
          console.log(colors.green(`[Instance ${instanceId}]`) + ` ✓ Like button clicked!`);
          liked = true;
          break;
        }
      } catch (e) {
        continue;
      }
    }

    if (!liked) {
      console.log(colors.yellow(`[Instance ${instanceId}]`) + ` ⚠ Could not find like button (may need login)`);
    }

    await humanDelay(2000, 4000);

    await browser.close();
    return liked;
  } catch (error) {
    console.log(colors.red(`[Instance ${instanceId}]`) + ` ✗ Error: ${error.message}`);
    await browser.close();
    return false;
  }
}

// Main CLI Interface
async function main() {
  console.clear();
  console.log(colors.cyan.bold('\n╔════════════════════════════════════════╗'));
  console.log(colors.cyan.bold('║   YouTube Automation Bot - Advanced   ║'));
  console.log(colors.cyan.bold('╚════════════════════════════════════════╝\n'));

  // Load proxies
  const proxies = loadProxies();
  if (proxies.length > 0) {
    console.log(colors.green(`✓ Loaded ${proxies.length} proxy/proxies from PROXY_LIST`));
  } else {
    console.log(colors.yellow('⚠ No proxies configured. Set PROXY_LIST in .env for IP rotation.'));
    console.log(colors.gray('  Format: PROXY_LIST=http://proxy1.com:8080,http://user:pass@proxy2.com:8080\n'));
  }

  // Ask for action type
  console.log(colors.white.bold('\nSelect an action:'));
  console.log(colors.white('1) Generate Views'));
  console.log(colors.white('2) Generate Likes\n'));

  const action = readline.question(colors.yellow('Enter your choice (1 or 2): '));

  if (action !== '1' && action !== '2') {
    console.log(colors.red('\n✗ Invalid choice. Exiting...'));
    process.exit(1);
  }

  const actionType = action === '1' ? 'views' : 'likes';
  console.log(colors.green(`\n✓ Selected: ${actionType.toUpperCase()}\n`));

  // Ask for video URL
  const videoUrl = readline.question(colors.yellow('Enter YouTube video URL: '));

  if (!videoUrl || (!videoUrl.includes('youtube.com') && !videoUrl.includes('youtu.be'))) {
    console.log(colors.red('\n✗ Invalid YouTube URL. Exiting...'));
    process.exit(1);
  }

  console.log(colors.green(`✓ Video URL: ${videoUrl}\n`));

  // Ask for number of instances
  const instancesInput = readline.question(colors.yellow('How many concurrent instances? (1-100): '));
  const numInstances = parseInt(instancesInput) || 1;

  if (numInstances < 1 || numInstances > 100) {
    console.log(colors.red('\n✗ Invalid number. Using 1 instance.'));
  }

  const finalInstances = Math.min(Math.max(numInstances, 1), 100);
  console.log(colors.green(`✓ Running ${finalInstances} concurrent instance(s)\n`));

  // Confirmation
  console.log(colors.white.bold('═══════════════════════════════════════'));
  console.log(colors.white.bold('Summary:'));
  console.log(colors.white(`  Action: ${actionType.toUpperCase()}`));
  console.log(colors.white(`  Video: ${videoUrl}`));
  console.log(colors.white(`  Instances: ${finalInstances}`));
  console.log(colors.white(`  Proxies: ${proxies.length > 0 ? proxies.length + ' configured' : 'None (direct connection)'}`));
  console.log(colors.white.bold('═══════════════════════════════════════\n'));

  const confirm = readline.question(colors.yellow('Start automation? (y/n): '));

  if (confirm.toLowerCase() !== 'y') {
    console.log(colors.red('\n✗ Cancelled by user.'));
    process.exit(0);
  }

  console.log(colors.green.bold('\n▶ Starting automation...\n'));

  // Launch instances in batches of 15
  const batchSize = 15;
  const results = [];

  for (let batchStart = 0; batchStart < finalInstances; batchStart += batchSize) {
    const batchEnd = Math.min(batchStart + batchSize, finalInstances);
    const currentBatch = batchEnd - batchStart;

    if (batchStart > 0) {
      console.log(colors.yellow.bold(`\n⏳ Batch completed. Starting next batch of ${currentBatch} instances...\n`));
    }

    const promises = [];
    for (let i = batchStart; i < batchEnd; i++) {
      const proxyConfig = getProxyConfig(proxies, i);
      const delay = (i - batchStart) * randomDelay(1000, 3000); // Stagger starts within batch

      const promise = new Promise(resolve => setTimeout(resolve, delay))
        .then(() => {
          if (actionType === 'views') {
            return generateView(videoUrl, i + 1, proxyConfig);
          } else {
            return generateLike(videoUrl, i + 1, proxyConfig);
          }
        });

      promises.push(promise);
    }

    // Wait for current batch to complete before starting next batch
    const batchResults = await Promise.allSettled(promises);
    results.push(...batchResults);
  }


  const successful = results.filter(r => r.status === 'fulfilled' && r.value).length;
  const failed = results.length - successful;

  console.log(colors.white.bold('\n═══════════════════════════════════════'));
  console.log(colors.white.bold('Results:'));
  console.log(colors.green(`  ✓ Successful: ${successful}`));
  console.log(colors.red(`  ✗ Failed: ${failed}`));
  console.log(colors.white.bold('═══════════════════════════════════════\n'));

  console.log(colors.green.bold('✓ Automation completed!\n'));
}

// Run the application
main().catch(error => {
  console.error(colors.red('\n✗ Fatal error:'), error.message);
  process.exit(1);
});