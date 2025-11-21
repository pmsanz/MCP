# Instagram Crawler

A baseline project using NodeJS, TypeScript, and Playwright for crawling Instagram.

## Features

- ✅ TypeScript support with strict mode enabled
- ✅ Playwright browser automation (Chromium, Firefox, WebKit)
- ✅ ES2022 target with Node16 module system
- ✅ Basic Instagram navigation capabilities
- ✅ Screenshot capture functionality
- ✅ Comprehensive test suite with Playwright Test
- ✅ Multiple browser support

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

3. Build the TypeScript code:
```bash
npm run build
```

## Usage

### Running the Crawler

```bash
npm start
```

This will:
- Initialize a headless Chromium browser
- Navigate to Instagram homepage
- Capture page title
- Take a screenshot (saved as `instagram-homepage.png`)
- Close the browser

### Development Mode

```bash
npm run dev
```

Builds and runs the crawler in one command.

### Running Tests

```bash
# Run all tests
npm test

# Run tests with browser visible
npm run test:headed

# Debug tests interactively
npm run test:debug
```

## Project Structure

```
instagram-crawler/
├── src/
│   ├── index.ts           # Main entry point
│   ├── crawler.ts         # InstagramCrawler class
│   └── types.ts           # TypeScript interfaces
├── tests/
│   └── crawler.spec.ts    # Playwright tests
├── build/                 # Compiled JavaScript (generated)
├── package.json
├── tsconfig.json
├── playwright.config.ts
└── README.md
```

## API Documentation

### InstagramCrawler Class

Main class for Instagram crawling operations.

#### Constructor

```typescript
new InstagramCrawler(config?: Partial<CrawlerConfig>)
```

**Config Options:**
- `headless` (boolean): Run browser in headless mode (default: true)
- `timeout` (number): Default timeout in milliseconds (default: 30000)
- `userAgent` (string): Custom user agent string (optional)

#### Methods

- `async initialize()`: Initialize browser and page
- `async navigateToInstagram()`: Navigate to Instagram homepage
- `async navigateToProfile(username: string)`: Navigate to specific user profile
- `async getPageTitle()`: Get current page title
- `async takeScreenshot(path: string)`: Take a screenshot
- `async close()`: Close browser and cleanup

### Example Usage

```typescript
import { InstagramCrawler } from './crawler.js';

const crawler = new InstagramCrawler({
  headless: false,  // Show browser
  timeout: 60000    // 60 second timeout
});

await crawler.initialize();
await crawler.navigateToInstagram();
const title = await crawler.getPageTitle();
console.log(title);
await crawler.close();
```

## TypeScript Configuration

The project uses:
- Target: ES2022
- Module: Node16
- Strict mode enabled
- ES Module Interop enabled

## Testing

Tests are written using Playwright Test framework and include:
- Browser initialization tests
- Navigation tests
- Screenshot functionality tests

## Extending the Crawler

To add new functionality:

1. Add new methods to `InstagramCrawler` class in `src/crawler.ts`
2. Add corresponding type definitions in `src/types.ts`
3. Create tests in `tests/crawler.spec.ts`
4. Rebuild with `npm run build`

## Troubleshooting

### Missing System Dependencies

If you see warnings about missing system libraries when installing Playwright:
```bash
npx playwright install-deps
```

This installs necessary system dependencies (requires sudo on Linux).

### Build Errors

Ensure TypeScript is installed:
```bash
npm install
```

### Browser Not Found

Reinstall Playwright browsers:
```bash
npx playwright install --force
```

## Notes

- Instagram may implement rate limiting or bot detection
- Consider adding delays and randomization for production use
- Respect Instagram's Terms of Service and robots.txt
- For authenticated actions, you'll need to implement login functionality

## License

ISC
