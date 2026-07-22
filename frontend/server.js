const express = require('express');
const path = require('path');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// PROXY: Forward /api/* requests to backend service
app.use('/api', createProxyMiddleware({ 
    target: 'http://backend-service:3001', // Kubernetes DNS name
    changeOrigin: true,
    pathRewrite: { '^/api': '/api' }
}));

// Serve index.html for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(3000, () => console.log('Frontend running on port 3000'));