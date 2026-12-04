const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 4000;

const server = http.createServer((req, res) => {
  // Normalize URL path (ignores query strings like ?id=123)
  const reqUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = reqUrl.pathname;

  let filePath = '';
  let statusCode = 200;

  // Route handling
  switch (pathname) {
    case '/':
      filePath = path.join(__dirname, 'pages', 'index.html');
      break;
    case '/about':
      filePath = path.join(__dirname, 'pages', 'about.html');
      break;
    case '/contact':
      filePath = path.join(__dirname, 'pages', 'contact.html');
      break;
    default:
      filePath = path.join(__dirname, 'pages', '404.html');
      statusCode = 404;
      break;
  }

  // Read and serve the HTML file
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('500 - Internal Server Error');
      return;
    }

    res.writeHead(statusCode, { 'Content-Type': 'text/html' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});