const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;

// log visitor IPs when they visit the main page
app.get("/", (req, res) => {
    const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;

    const entry = {
        ip: ip,
        time: new Date().toISOString()
    };

    // save to ips.json
    const logs = fs.existsSync("ips.json")
        ? JSON.parse(fs.readFileSync("ips.json"))
        : [];

    logs.push(entry);
    fs.writeFileSync("ips.json", JSON.stringify(logs, null, 2));

    res.send("Site loaded. IP logged.");
});

// admin IP log panel
app.get("/panel", (req, res) => {
    const logs = fs.existsSync("ips.json")
        ? JSON.parse(fs.readFileSync("ips.json"))
        : [];

    let html = "<h1>IP Logs</h1><ul>";
    logs.forEach(l => {
        html += `<li>${l.ip} — ${l.time}</li>`;
    });
    html += "</ul>";

    res.send(html);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
