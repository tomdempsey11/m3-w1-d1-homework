// server_task2.js
// NOTE: Instructions say port 5000. This falls back to 3000 if 5000 is busy on this Mac.
const http = require("http");
const url = require("url");
const fs = require("fs");
const path = require("path");

function serveHtml(res, filename) {
  const filePath = path.join(__dirname, filename);
  fs.readFile(filePath, "utf8", (err, html) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("File not found.");
    }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
  });
}

function handler(req, res) {
  const { pathname } = url.parse(req.url, true);

  if (pathname === "/" || pathname === "/home" || pathname === "/home.html") {
    serveHtml(res, "home.html");
  } else if (pathname === "/about" || pathname === "/about.html") {
    serveHtml(res, "about.html");
  } else if (pathname === "/contact" || pathname === "/contact.html") {
    serveHtml(res, "contact.html");
  } else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Invalid Request!");
  }
}

const PORT = 5000;
const server = http.createServer(handler);

server.listen(PORT, () => {
  console.log("The NodeJS server on port 5000 is now running….");
});

server.on("error", (e) => {
  if (e.code === "EADDRINUSE") {
    // fallback for Macs where 5000 is reserved
    http.createServer(handler).listen(3000, () => {
      console.log("Port 5000 busy; started on 3000 for local testing.");
    });
  } else {
    console.error(e);
  }
});
