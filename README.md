# Multi-Page Weather App

A responsive React app with three routes (Home, About, Contact), live weather
data, and preferences saved in Local Storage.

## API choice
**Open-Meteo** (https://open-meteo.com) - a free REST API that needs **no API
key**, so the app runs immediately. Each city is queried by latitude and
longitude, returning temperature, humidity and a weather code.

## Features
- React Router routes: `/`, `/about`, `/contact` with a shared Navbar (no page reloads)
- Default city loads on mount with `useEffect`; changing the `<select>` refetches
- Temperature unit (C/F) and theme (light/dark) saved to Local Storage
- Accessible contact form with paired `<label>` tags

## Setup
```bash
npm install
npm run dev      # open the URL shown (usually http://localhost:5173)
npm run build    # production build
```

## Environment variables
None required. See `.env.example` if you swap to an API that needs a key.

## Structure
```
src/
  main.jsx            entry + BrowserRouter
  App.jsx             routes + theme/unit state
  components/Navbar.jsx
  pages/Home.jsx  About.jsx  Contact.jsx
  hooks/useLocalStorage.js
  App.css
```
