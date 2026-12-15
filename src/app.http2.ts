import http2 from 'http2';
import fs from 'fs';
import path from 'path';

const PUBLIC_DIRECTORY = path.resolve('public');

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http2.createSecureServer({
  key: fs.readFileSync('./keys/server.key'),
  cert: fs.readFileSync('./keys/server.crt'),
}, (request, response) => {

  console.log(request.url);

  let pathname: string;

  try {
    pathname = decodeURIComponent(new URL(request.url ?? '/', 'https://localhost').pathname);
  }
  catch {
    response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Bad Request');
    return;
  }

  const filePath = path.join(PUBLIC_DIRECTORY, pathname === '/' ? 'index.html' : pathname);

  if (!filePath.startsWith(PUBLIC_DIRECTORY + path.sep)) {
    response.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Forbidden');
    return;
  }

  try {
    const content = fs.readFileSync(filePath);
    const contentType = MIME_TYPES[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream';

    response.writeHead(200, { 'Content-Type': contentType });
    response.end(content);
  }
  catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not Found');
  }
});

const port = 8080;

server.listen(port, () => {

  console.log(`Server running on port ${port}`);
});
