const https = require('https');

function fetchCountries() {

   return new Promise(function(resolve, reject) {
    const API_URL = "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";    
    let req = https.get(API_URL, function(res) {
         let data = "";
          res.on("data", function(chunk) {
           data += chunk;
         });

          res.on("end", function () {
             try {
             const countriesData = JSON.parse(data);
             resolve(countriesData); 
            } catch (error) {
              reject(error);
            }
          });

       });

        req.on("error", function(error) {
          reject(error);
       });

        req.end();

   });

 }

 module.exports = { fetchCountries};