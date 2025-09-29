// server_task1.js
const http = require("http");
const url = require("url");

// ----- request handler -----
function handler(req, res) {
  const { pathname } = url.parse(req.url, true);

  if (pathname === "/" || pathname === "/home") {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "X-Route": "home"
    });
    res.end("<h1>Welcome</h1><p>Try /hello or /time</p>");

  } else if (pathname === "/hello") {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Route": "hello"
    });
    res.end("Hello from Node!");

  } else if (pathname === "/time") {
    res.writeHead(200, {
      "Content-Type": "application/json",
      "X-Route": "time"
    });
    res.end(JSON.stringify({ now: new Date().toISOString() }, null, 2));

  } else {
    res.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Error": "Invalid"
    });
    res.end("Invalid Request!");
  }
}

// ----- start server on 5000 (with graceful fallback) -----
const PORT = 5000;
const server = http.createServer(handler);

server.listen(PORT, () => {
  console.log("The NodeJS server on port 5000 is now running….");
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is in use. Falling back to 3000 for local testing.`);
    http.createServer(handler).listen(3000, () => {
      console.log("The NodeJS server on port 3000 is now running (fallback).");
      console.log("Submit a note if port 5000 is reserved on your machine.");
    });
  } else {
    console.error(err);
  }
});
