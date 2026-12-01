/* global process */
import http from "node:http";
import { handlePaymobApiRequest, loadEnvFile } from "./paymobService.js";

loadEnvFile();

const PORT = Number(process.env.PORT) || 5000;

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.url?.startsWith("/api/paymob")) {
    handlePaymobApiRequest(req, res);
    return;
  }

  res.statusCode = 404;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ error: "Route not found" }));
});

server.listen(PORT, () => {
  console.log(`Paymob API server listening on http://localhost:${PORT}`);
});
