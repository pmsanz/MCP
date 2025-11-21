import { chromium, Browser, Page } from 'playwright';
import type { CrawlerConfig, InstagramProfile, InstagramPost } from './types.js';

/**
 * Instagram Crawler class using Playwright
 */
export class InstagramCrawler {
  private browser: Browser | null = null;
  private page: Page | null = null;
  private config: CrawlerConfig;

  constructor(config: Partial<CrawlerConfig> = {}) {
    this.config = {
      headless: config.headless ?? true,
      timeout: config.timeout ?? 30000,
      userAgent: config.userAgent,
    };
  }

  /**
   * Initialize the browser and page
   */
  async initialize(): Promise<void> {
    this.browser = await chromium.launch({
      headless: this.config.headless,
    });

    const context = await this.browser.newContext({
      userAgent: this.config.userAgent,
    });

    this.page = await context.newPage();
    this.page.setDefaultTimeout(this.config.timeout);
  }

  /**
   * Navigate to Instagram homepage
   */
  async navigateToInstagram(): Promise<void> {
    if (!this.page) {
      throw new Error('Browser not initialized. Call initialize() first.');
    }
    await this.page.goto('https://www.instagram.com/');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Navigate to a specific Instagram profile
   */
  async navigateToProfile(username: string): Promise<void> {
    if (!this.page) {
      throw new Error('Browser not initialized. Call initialize() first.');
    }
    await this.page.goto(`https://www.instagram.com/${username}/`);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get current page title
   */
  async getPageTitle(): Promise<string> {
    if (!this.page) {
      throw new Error('Browser not initialized. Call initialize() first.');
    }
    return await this.page.title();
  }

  /**
   * Take a screenshot
   */
  async takeScreenshot(path: string): Promise<void> {
    if (!this.page) {
      throw new Error('Browser not initialized. Call initialize() first.');
    }
    await this.page.screenshot({ path, fullPage: true });
  }

  /**
   * Close the browser
   */
  async close(): Promise<void> {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      this.page = null;
    }
  }
}
