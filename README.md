# Country Explorer REST API

A Node.js application that hosts the Country Explorer web app and gets its country data from [githubusercontent]   "https://raw.githubusercontent.com/mledoze/countries/master/countries.json". Built as a capstone project to implement Back-End Development.

## Features

- Country cards showing flag, name, population, capital and region
- Filters for country name, region and minimum population, with input validation
- "Show More" button to display more countries
- Details page with subregion, currencies and languages for each country
- Node.js HTTP server that serves the web pages and returns 404 and 500 responses for missing files and server errors
- A service layer that fetches country data from external API, following the MVC pattern

## Built with

- Node.js (built-in `http`, `https`, `fs` and `path` modules)
- githubusercontent API
- HTML, CSS and JavaScript
- nodemon (development)

## Getting started

1. Install [Node.js](https://nodejs.org/).
2. Install nodemon globally: `npm install -g nodemon`
3. Clone this repository and open its folder in a terminal:
   ```
   git clone https://github.com/zainabimran-dev/country-explorer-rest-api.git
   cd country-explorer-rest-api
   ```
4. Start the server: `npm start`
5. Open `http://localhost:3000` in your browser.

There are no other dependencies to install.

## Project structure

- `server.js` creates the HTTP server and listens on port 3000
- `controller.js` handles incoming requests and serves files
- `countries-services.js` fetches country data from the external API
- `index.html`, `detail.html`, `style.css`, `script.js`, `detail.js` make up the front end
- `world.png` is the logo

## Notes

The country data comes from a third-party API, so the app depends on that API being available.