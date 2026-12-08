const fs = require('fs');
const path = require('path');
const { fetchCountries } = require('./countries-services');

function handleRequest(req, res){
    let filePath = "." + req.url;
    if (filePath === "./"){
        filePath = "./index.html";
    } else if (filePath.startsWith("./detail.html")){
        filePath = "./detail.html";
    } else if (filePath === "./countries" && req.method === "GET") {
        fetchCountries()
    .then(function (data) {
        if (data) {
            res.writeHead(200, {"Content-Type": "application/json"});
            res.end(JSON.stringify(data));
        } else {
            res.writeHead (500, {"Content-Type": "text/plain"});
            res.end("Response data is null");
        }
    })
    .catch(function (error) {
        console.error(error);
        res.writeHead (500, {"Content-Type": "text/plain"});
        res.end("Failed to fetch data");
    });
    }

    const extname = path.extname(filePath);

    if (extname) {
        readAndServe(filePath, extname, res);
    }
}

function getContentType(extname){
    let ContentType = "";
    switch (extname) {
    case ".html":
        ContentType = "text/html";
        break;
    case ".js":
        ContentType = "text/javascript";
        break;
    case ".css":
        ContentType = "text/css";
        break;
    case ".png":
        ContentType = "image/png";
        break;
    case ".svg":
        ContentType = "image/svg+xml";
        break;
    case ".json":
        ContentType = "application/json";
        break;
    }
    return ContentType;
}

function readAndServe(filePath, extname, res){

    filePath = decodeURIComponent(filePath);
       
    if (!fs.existsSync(filePath)) {
         res.writeHead(404, { "Content-Type": "text/plain" });
         res.end("File not found");
         return;
     }
    
    fs.readFile(filePath, function (error, content) {

          if (error) {
             res.writeHead(500, { "Content-Type": "text/plain" });
             res.end("Server error: " + error.code);
           }
          else {
             let contentType = getContentType(extname);
             res.writeHead(200, { "Content-Type": contentType });
             res.end(content, "utf-8");
          }

        });
}

module.exports = {handleRequest};