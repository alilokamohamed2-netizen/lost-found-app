const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  let filePath = req.url === '/' ? 'index.html' : req.url.slice(1);
  let ext = path.extname(filePath);
  let types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript' };

  fs.readFile(path.join(__dirname, filePath), (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
    } else {
      res.writeHead(200, { 'Content-Type': types[ext] || 'text/plain' });
      res.end(content);
    }
  });
});

server.listen(8080, '0.0.0.0', () => {
  console.log('Server running on port 8080');
});