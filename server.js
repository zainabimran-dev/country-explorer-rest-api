const http = require('http');

const {handleRequest} = require('./controller')

const server = http.createServer(handleRequest);

const PORT = 3000;

server.listen(PORT, function(){
    console.log('Server running at http://localhost:'+PORT+ '/');
});
