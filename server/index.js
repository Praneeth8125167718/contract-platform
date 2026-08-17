const express = require('express');
const app = express();

app.get('/health', (req, res) => {
    res.json({ status: "Backend Service Running Successfully" });
});

app.listen(5000, () => {
    console.log("Server listening on port 5000");
});