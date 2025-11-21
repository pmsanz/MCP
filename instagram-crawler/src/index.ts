import { InstagramCrawler } from './crawler.js';

/**
 * Main entry point for Instagram crawler
 */
async function main() {
  console.log('🚀 Starting Instagram Crawler...');

  const crawler = new InstagramCrawler({
    headless: true,
    timeout: 30000,
  });

  try {
    // Initialize browser
    await crawler.initialize();
    console.log('✅ Browser initialized');

    // Navigate to Instagram
    await crawler.navigateToInstagram();
    console.log('✅ Navigated to Instagram');

    // Get page title
    const title = await crawler.getPageTitle();
    console.log(`📄 Page title: ${title}`);

    // Take a screenshot (optional)
    await crawler.takeScreenshot('instagram-homepage.png');
    console.log('📸 Screenshot saved: instagram-homepage.png');

    console.log('✨ Crawler completed successfully');
  } catch (error) {
    console.error('❌ Error during crawling:', error);
    throw error;
  } finally {
    // Always close the browser
    await crawler.close();
    console.log('🔚 Browser closed');
  }
}

// Run the crawler
main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
