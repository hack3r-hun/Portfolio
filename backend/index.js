const http = require('http');
const contactHandler = require('./api/contact');
const resumeHandler = require('./api/resume');
const { sendJson } = require('./lib/cors');

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/api/resume') {
    return resumeHandler(req, res);
  }

  if (url.pathname === '/api/contact') {
    return contactHandler(req, res);
  }

  return sendJson(res, 404, { error: 'Not Found' });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Backend server is listening on port ${PORT}`);
});
