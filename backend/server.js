const express = require('express');
const cors = require('cors');
const app = express();
const port = 8080;

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.get('/api/message', (req, res) => {
    res.json({ content: 'Hello from Node.js/Express!' });
});

app.listen(port, () => {
    console.log(`Backend listening at http://localhost:${port}`);
});
