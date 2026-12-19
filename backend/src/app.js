import express from 'express';
import authRoutes from './modules/auth/routes/auth.routes.js';
import ticketRoutes from './modules/tickets/routes/ticket.routes.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'NIT Ticketing API is running!',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/tickets', ticketRoutes);

export default app;