const http = require("node:http");
const httpProxy = require("http-proxy");

const PORT = Number(process.env.PORT || 8080);
const UPSTREAM = "https://soloveyvpn.pages.dev";

const proxy = httpProxy.createProxyServer({
  target: UPSTREAM,
  changeOrigin: true,
  ws: true,
  xfwd: true,
  secure: true,
  followRedirects: false,
  proxyTimeout: 120000,
  timeout: 120000
});

proxy.on("proxyRes", (proxyRes, req, res) => {
  const location = proxyRes.headers.location;
  if (location) {
    try {
      const redirected = new URL(location, UPSTREAM);
      if (redirected.origin === UPSTREAM) {
        proxyRes.headers.location = redirected.pathname + redirected.search + redirected.hash;
      }
    } catch {}
  }
});

proxy.on("error", (err, req, res) => {
  console.error("Proxy error:", err.message);
  if (res && !res.headersSent) {
    res.writeHead(502, { "content-type": "text/plain; charset=utf-8" });
  }
  if (res && !res.writableEnded) res.end("Bad gateway");
});

const server = http.createServer((req, res) => {
  if (req.url === "/__health") {
    res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
    return res.end("ok");
  }
  proxy.web(req, res);
});

server.on("upgrade", (req, socket, head) => {
  proxy.ws(req, socket, head);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Reverse proxy listening on ${PORT}`);
});