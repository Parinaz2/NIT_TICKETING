import express from 'express';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'NIT Ticketing API is running!'
  });
});

export default app;