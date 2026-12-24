const http = require("node:http");

const message = "Version 2";
const color = "#862e9c";

http
  .createServer((request, response) => {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end(`<!doctype html>
<title>TIR demo site</title>
<body style="margin:0;height:100vh;display:grid;place-items:center;background:${color};color:#fff;font:600 48px system-ui">
<h1>${message}</h1>`);
  })
  .listen(process.env.PORT || 3000);
