const express = require('express');
const app = express();
const PORT = 3000;

// Endpoint 1:
app.get('/', (req, res) => {
   res.json({ message: 'Hello, this is my mini backend!' });
});

// Endpoint 2: 
app.get('/time', (req, res) => {
  res.json({ currentTime: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});