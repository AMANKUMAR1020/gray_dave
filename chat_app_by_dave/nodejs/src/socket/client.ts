// client.ts
const ws = new WebSocket('ws://localhost:8080');

ws.addEventListener('open', () => {
  console.log('Connected to WebSocket server');
  ws.send('Hello from Node.js client!');
});

ws.addEventListener('message', (event) => {
  console.log(`Received from server: ${event.data}`);
});

ws.addEventListener('error', (event) => {
  console.error('Error:', event);
});

ws.addEventListener('close', () => {
  console.log('Disconnected from WebSocket server');
});