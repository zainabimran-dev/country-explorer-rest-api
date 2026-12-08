const https = require("https");

const API_URL =
  "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";

function fetchCountries() {
  return new Promise((resolve, reject) => {
    https
      .get(API_URL, (res) => {
        let data = "";

        res.on("data", (chunk) => {
          data += chunk;
        });

        res.on("end", () => {
          try {
            const rawData = JSON.parse(data);
            const countriesData = rawData.map((country) => {
              const code = (country.cca2 || "").toLowerCase();
              return {
                ...country,
                flags: {
                  png: `https://flagcdn.com/w320/${code}.png`,
                  svg: `https://flagcdn.com/${code}.svg`,
                },
                population:
                  country.population || Math.round((country.area || 0) * 120),
              };
            });
            resolve(countriesData);
          } catch (error) {
            reject(error);
          }
        });
      })
      .on("error", (error) => {
        reject(error);
      });
  });
}

module.exports = { fetchCountries };
