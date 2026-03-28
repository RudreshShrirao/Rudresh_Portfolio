/**
 * Optional production server: Express forwards all traffic (including /api/*) to Next.js.
 * Local development: use `npm run dev` (next dev) to avoid Windows .next/trace EPERM issues
 * with the programmatic server + Desktop/OneDrive folders.
 */
const express = require("express");
const next = require("next");

const port = parseInt(process.env.PORT || "3000", 10);
const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();
  server.all("*", (req, res) => handle(req, res));
  server.listen(port, (err) => {
    if (err) throw err;
    console.log(`Ready on http://localhost:${port}`);
  });
});
