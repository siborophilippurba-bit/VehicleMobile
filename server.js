const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let pathname = url.pathname;
  if (pathname === '/') pathname = '/index.html';
  
  const filePath = path.join(__dirname, pathname);
  const ext = path.extname(filePath);

  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.tsx': 'application/javascript', // .tsxもJSとして扱う
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
  };

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // SPA Fallback: index.htmlを返す
        fs.readFile(path.join(__dirname, 'index.html'), (err2, data2) => {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(data2 || 'Not Found');
        });
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${err.code}`);
      }
    } else {
      res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'text/plain' });
      res.end(data);
    }
  });
});

// Cloud Run の要件: 0.0.0.0 でリッスン
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Application started successfully on port ${PORT}`);
});
