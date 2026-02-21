//code  module
const http = require('http');

//Local Module
const {handler} = require('./RequestHandler');

const server = http.createServer(requestHandler);
const PORT = 30032;
server.listen(PORT, () => {
    console.log(`Server running at : http://localhost:${PORT}`);
});


