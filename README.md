# MCP
MPC Server POC

## Instagram Crawler

A baseline project using NodeJS, TypeScript, and Playwright for crawling Instagram.

### Setup

1. Navigate to the instagram-crawler directory:
```bash
cd instagram-crawler
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

4. Build the TypeScript code:
```bash
npm run build
```

### Usage

Run the crawler:
```bash
npm start
```

Run in development mode:
```bash
npm run dev
```

Run tests:
```bash
npm test
```

Run tests with browser visible:
```bash
npm run test:headed
```

Debug tests:
```bash
npm run test:debug
```

### Project Structure

```
instagram-crawler/
├── src/
│   ├── index.ts       # Main entry point
│   ├── crawler.ts     # Crawler implementation with Playwright
│   └── types.ts       # TypeScript type definitions
├── tests/
│   └── crawler.spec.ts # Playwright tests
├── build/             # Compiled JavaScript output
├── package.json       # Project dependencies and scripts
├── tsconfig.json      # TypeScript configuration
└── playwright.config.ts # Playwright configuration
```

### Features

- ✅ TypeScript support with strict mode
- ✅ Playwright browser automation
- ✅ ES2022 target with Node16 module system
- ✅ Basic Instagram navigation
- ✅ Screenshot capability
- ✅ Test suite with Playwright Test
- ✅ Multiple browser support (Chromium, Firefox, WebKit)
