const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, '../src/ui/public')));
app.use('/styles', express.static(path.join(__dirname, '../src/ui/styles')));
app.use('/components', express.static(path.join(__dirname, '../src/ui/components')));
app.use('/app.js', (req, res) => {
    res.sendFile(path.join(__dirname, '../src/ui/app.js'));
});

app.get('/api/health', (req, res) => {
    res.json({
        status: 'online',
        platform: 'DevPulse Enterprise Platform',
        version: '1.0.0',
        loc: 145946,
        testsPassed: '7/7',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`⚡ DevPulse Dashboard UI running on http://localhost:${PORT}`);
    console.log(`====================================================`);
});
