const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {
   res.end('Hello, world!');  
});

server.listen(port, () => {
   console.log("server is listening");
});

// DO NOT EDIT BELOW THIS LINE

module.exports = { server }
