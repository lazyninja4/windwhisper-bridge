const { WebSocketServer } = require('ws');

// Render will provide the port automatically
const port = process.env.PORT || 3001;
const wss = new WebSocketServer({ port: port });

console.log(`🚀 Bridge is running on port ${port}`);

wss.on('connection', (ws, req) => {
    console.log(`✨ Connection from: ${req.url}`);

    ws.on('message', (data) => {
        wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === 1) {
                client.send(data);
            }
        });
    });

    ws.on('close', () => console.log('❌ Connection closed'));
});

console.log('🚀 WebSocket Bridge is live on port 3001');