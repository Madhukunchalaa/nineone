const http = require('http');
const fs = require('fs');
const path = require('path');

let port = 3000;

function startServer(p) {
  const server = http.createServer((req, res) => {
    let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);
    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
      } else {
        let ext = path.extname(filePath);
        let contentType = 'text/html';
        if (ext === '.js') contentType = 'text/javascript';
        else if (ext === '.css') contentType = 'text/css';
        else if (ext === '.svg') contentType = 'image/svg+xml';
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content);
      }
    });
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${p} is busy, trying ${p + 1}...`);
      startServer(p + 1);
    } else {
      console.error(err);
    }
  });

  server.listen(p, () => {
    console.log(`Server running at http://localhost:${p}/`);
  });
}

startServer(port);
