import { test, expect } from '@playwright/test';
import { InstagramCrawler } from '../src/crawler.js';

test.describe('Instagram Crawler', () => {
  let crawler: InstagramCrawler;

  test.beforeEach(async () => {
    crawler = new InstagramCrawler({
      headless: true,
      timeout: 30000,
    });
    await crawler.initialize();
  });

  test.afterEach(async () => {
    await crawler.close();
  });

  test('should navigate to Instagram homepage', async () => {
    await crawler.navigateToInstagram();
    const title = await crawler.getPageTitle();
    
    // Instagram's title typically contains "Instagram"
    expect(title).toContain('Instagram');
  });

  test('should initialize browser successfully', async () => {
    // Browser should be initialized in beforeEach
    const title = await crawler.getPageTitle();
    expect(title).toBeDefined();
  });

  test('should be able to take screenshots', async () => {
    await crawler.navigateToInstagram();
    
    // Take screenshot - this should not throw
    await expect(async () => {
      await crawler.takeScreenshot('test-screenshot.png');
    }).not.toThrow();
  });
});
