import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

app.use("/", createProxyMiddleware({
    target: "http://casapmo.ddns.net:10101",
    changeOrigin: true,
    ws: true, // Soporte para WebSockets si el destino los usa
    onProxyReq: (proxyReq, req, res) => {
        proxyReq.setHeader("X-Forwarded-Proto", "https");
    }
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Proxy escuchando en puerto ${PORT}`);
});
