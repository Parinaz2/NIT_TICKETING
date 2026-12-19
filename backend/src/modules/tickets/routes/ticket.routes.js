import express from 'express';
import ticketController from '../controllers/ticket.controller.js';
import authenticate from '../../../shared/middlewares/auth.middleware.js';

const router = express.Router();

// ثبت تیکت جدید توسط دانشجو
router.post('/', authenticate, ticketController.createTicket);
router.get('/', authenticate, ticketController.getTickets);
router.get('/:id', authenticate, ticketController.getTicketById);

export default router;