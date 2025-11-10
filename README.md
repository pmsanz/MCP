# Weather MCP Server

A Model Context Protocol (MCP) server that provides weather information tools using the National Weather Service API. This server exposes weather alerts and forecast data for US locations through standardized MCP tools.

## Overview

This MCP server provides two main weather-related tools:
- **get_alerts**: Retrieve active weather alerts for any US state
- **get_forecast**: Get detailed weather forecasts for specific coordinates

The server is built using the MCP SDK and integrates with the National Weather Service (NWS) API to provide reliable, government-sourced weather data.

## Architecture

- **Entry Point**: `server/weather/src/index.ts` - Main MCP server implementation
- **Helpers**: `server/weather/src/helpers.ts` - Shared utilities and TypeScript interfaces
- **Dependencies**: MCP SDK for server functionality, Zod for input validation

## Quick Start

### Prerequisites
- Node.js (ES2022+ support)
- TypeScript compiler
- Network access to api.weather.gov

### Installation

```bash
cd server/weather
npm install
```

### Build

```bash
npm run build
```

### Usage

The server runs as an MCP server and communicates via stdio transport. It's designed to be used by MCP-compatible clients.

```bash
./build/index.js
```

## API Documentation

### Tools

#### get_alerts

Retrieves active weather alerts for a specified US state.

**Input Schema:**
- `state` (string, required): Two-letter state code (e.g., "CA", "NY")
  - Must be exactly 2 characters
  - Case insensitive (automatically converted to uppercase)

**Example Usage:**
```typescript
// Request active alerts for California
{
  "state": "CA"
}
```

**Response Format:**
Returns formatted text containing:
- Event type (e.g., "Winter Storm Warning")
- Affected area description
- Severity level
- Alert status
- Headline information

**Example Response:**
```
Active alerts for CA:

Event: Winter Storm Warning
Area: San Bernardino County Mountains
Severity: Moderate
Status: Actual
Headline: Winter Storm Warning remains in effect until 4 AM PST Thursday
---
```

**Error Handling:**
- Invalid state codes return appropriate error messages
- Network failures return "Failed to retrieve alerts data"
- No active alerts return "No active alerts for [STATE]"

#### get_forecast

Retrieves weather forecast data for specific geographic coordinates.

**Input Schema:**
- `latitude` (number, required): Latitude coordinate
  - Range: -90 to 90
  - Precision: Rounded to 4 decimal places
- `longitude` (number, required): Longitude coordinate  
  - Range: -180 to 180
  - Precision: Rounded to 4 decimal places

**Example Usage:**
```typescript
// Request forecast for San Francisco, CA
{
  "latitude": 37.7749,
  "longitude": -122.4194
}
```

**Response Format:**
Returns formatted text containing forecast periods with:
- Period name (e.g., "Tonight", "Thursday")
- Temperature and unit
- Wind speed and direction
- Short forecast description

**Example Response:**
```
Forecast for 37.7749, -122.4194:

Tonight:
Temperature: 52°F
Wind: 5 mph W
Partly cloudy with patchy fog after midnight
---

Thursday:
Temperature: 65°F
Wind: 10 mph W
Mostly sunny
---
```

**Error Handling:**
- Invalid coordinates return validation errors
- Unsupported locations (non-US) return location-specific error messages
- Network failures return appropriate error descriptions
- Missing forecast data returns "No forecast periods available"

### Helper Functions and Types

#### makeNWSRequest<T>(url: string): Promise<T | null>

Generic function for making authenticated requests to the National Weather Service API.

**Features:**
- Automatic User-Agent header (`weather-app/1.0`)
- GeoJSON content type acceptance
- Error handling with console logging
- Type-safe response parsing

**Example Usage:**
```typescript
import { makeNWSRequest, AlertsResponse } from './helpers.js';

const alertsData = await makeNWSRequest<AlertsResponse>(
  'https://api.weather.gov/alerts?area=CA'
);
```

#### formatAlert(feature: AlertFeature): string

Formats raw NWS alert data into human-readable text.

**Example Usage:**
```typescript
import { formatAlert, AlertFeature } from './helpers.js';

const alertFeature: AlertFeature = {
  properties: {
    event: "Winter Storm Warning",
    areaDesc: "San Bernardino County Mountains",
    severity: "Moderate",
    status: "Actual",
    headline: "Winter Storm Warning remains in effect until 4 AM PST Thursday"
  }
};

const formatted = formatAlert(alertFeature);
console.log(formatted);
```

### TypeScript Interfaces

#### AlertFeature
```typescript
interface AlertFeature {
  properties: {
    event?: string;
    areaDesc?: string;
    severity?: string;
    status?: string;
    headline?: string;
  };
}
```

#### ForecastPeriod
```typescript
interface ForecastPeriod {
  name?: string;
  temperature?: number;
  temperatureUnit?: string;
  windSpeed?: string;
  windDirection?: string;
  shortForecast?: string;
}
```

#### API Response Types
```typescript
interface AlertsResponse {
  features: AlertFeature[];
}

interface PointsResponse {
  properties: {
    forecast?: string;
  };
}

interface ForecastResponse {
  properties: {
    periods: ForecastPeriod[];
  };
}
```

## Limitations

- **Geographic Coverage**: Only supports US locations (NWS API limitation)
- **Rate Limits**: Subject to NWS API rate limiting
- **Network Dependency**: Requires internet access to api.weather.gov
- **Data Freshness**: Dependent on NWS data update frequency

## Troubleshooting

### Common Issues

**"Failed to retrieve grid point data"**
- Ensure coordinates are within the United States
- Check network connectivity to api.weather.gov
- Verify coordinates are valid decimal degrees

**"No active alerts"**
- This is normal when no weather alerts are active
- Verify state code is a valid 2-letter US state abbreviation

**Network Errors**
- Check internet connectivity
- Verify api.weather.gov is accessible
- Consider firewall or proxy restrictions

### Development

**Build Issues**
```bash
# Clean build
rm -rf build/
npm run build
```

**TypeScript Errors**
- Ensure TypeScript version compatibility (5.9.3+)
- Check Node.js types are installed (@types/node)

## Dependencies

- **@modelcontextprotocol/sdk**: ^1.21.1 - MCP server framework
- **zod**: ^3.25.76 - Runtime type validation
- **@types/node**: ^24.10.0 - Node.js TypeScript definitions
- **typescript**: ^5.9.3 - TypeScript compiler

## License

ISC
