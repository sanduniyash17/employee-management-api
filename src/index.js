const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

app.get('/employees', (req, res) => {
  res.json({ message: 'Get all employees' });
});

app.post('/employees', (req, res) => {
  res.status(201).json({ message: 'Employee created' });
});

app.get('/employees/:id', (req, res) => {
  res.json({ message: `Get employee ${req.params.id}` });
});

app.put('/employees/:id', (req, res) => {
  res.json({ message: `Update employee ${req.params.id}` });
});

app.delete('/employees/:id', (req, res) => {
  res.status(204).send();
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
