# Weather App

This is a small weather website I made with React for my university course. You choose a city and it shows you the temperature, humidity and what the weather is like right now.

## What you can do in the app

- See the weather for a city as soon as the app opens. It starts with Kathmandu.
- Pick another city from the list and the weather updates by itself. The cities are Kathmandu, London, New York, Tokyo, Sydney and Cairo.
- Switch between Celsius and Fahrenheit.
- Switch between light mode and dark mode.
- Move between the Home, About and Contact pages from the menu at the top.
- Send a message using the contact form. It only shows a thank-you note and does not really send anything.

The app remembers your temperature unit and your light or dark choice. If you refresh the page or close and reopen your browser, your choices are still there.

## Where the weather comes from

I used a free website called Open-Meteo (https://open-meteo.com). I chose it because it is free and you do not need to sign up or get a secret key. That means anyone can download this project and run it straight away.

## How to run it on your computer

1. Install Node.js from https://nodejs.org if you do not have it yet.
2. Download this project and open its folder in a terminal.
3. Type this and press Enter (it downloads what the project needs):

   ```
   npm install
   ```

4. Then type this and press Enter (it starts the app):

   ```
   npm run dev
   ```

5. The terminal will show a link, usually http://localhost:5173. Open that link in your browser and the app will be there.

You need an internet connection, because the weather is loaded live.

## Do I need an API key?

No. Open-Meteo does not ask for one, so there is nothing to set up and no secret settings are needed.

## What the pages are

- **Home** is the weather page where you pick a city.
- **About** tells you what the app is made with.
- **Contact** has a simple form with name, email and message.

## What I used to build it

React, React Router (for the pages), Vite (to run the project) and the Open-Meteo weather service.

## Things it does not do yet

- You can only choose from the 6 cities in the list.
- It shows today's weather only, not a forecast.
- The contact form does not actually send messages.

## About me

Made by Salim Awal for CSE 230, 2026.
