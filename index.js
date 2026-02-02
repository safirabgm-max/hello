const http = require("http");

http.createServer((req, res) => {
  res.end("Hello Students!" +new Date());
}).listen(3000);

console.log("Server running on port 3000");
