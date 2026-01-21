// Minimal Next.js production server for cPanel Node.js app
// Uses the port provided by cPanel (process.env.PORT)
// and binds to 0.0.0.0 so Passenger can proxy requests correctly.

const { createServer } = require('http');
const next = require('next');

const dev = false;
const hostname = process.env.HOST || '0.0.0.0';
const port = parseInt(process.env.PORT, 10) || 3001;

const app = next({ dev });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((req, res) => {
      handle(req, res);
    }).listen(port, hostname, () => {
      console.log(`> Next.js app ready on http://${hostname}:${port}`);
    });
  })
  .catch((err) => {
    console.error('Error starting Next.js server:', err);
    process.exit(1);
  });


