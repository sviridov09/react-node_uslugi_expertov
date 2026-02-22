// src/server.js
const express = require('express');
const cors = require('cors');
const cardsRouter = require('./routes/card.js');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/cards', cardsRouter);

app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`🚀 Backend на http://localhost:${PORT}`);
});
