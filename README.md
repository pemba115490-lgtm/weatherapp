# Nepal Weather

A responsive, client-side React weather app with Home, About, and Contact pages. Choose from Nepalese cities to see current weather, and switch between Celsius and Fahrenheit. Unit and light/dark theme preferences are stored in browser local storage.

## Weather API

The app uses the [Open-Meteo Forecast API](https://open-meteo.com/en/docs) with preset coordinates for cities and places in Nepal. It returns current temperature, apparent temperature, humidity, wind, precipitation, and conditions. No API key or environment variables are required.

## Local setup

Requires Node.js and npm.

```bash
npm install
npm run dev
```

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Routes

- `/` — current conditions, city selector, and temperature-unit switch
- `/about` — data source and app details
- `/contact` — contact form demo (not connected to email delivery)
