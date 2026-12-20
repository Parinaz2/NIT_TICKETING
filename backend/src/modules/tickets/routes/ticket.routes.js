import express from 'express';
import ticketController from '../controllers/ticket.controller.js';
import authenticate from '../../../shared/middlewares/auth.middleware.js';

const router = express.Router();

// ثبت تیکت جدید توسط دانشجو
router.post('/', authenticate, ticketController.createTicket);
router.get('/', authenticate, ticketController.getTickets);
router.get('/:id', authenticate, ticketController.getTicketById);
router.patch('/:id/status', authenticate, ticketController.updateTicketStatus);
router.patch('/:id/assign', authenticate, ticketController.assignTicket);
router.patch('/:id/clarification', authenticate, ticketController.submitClarification);
router.patch('/:id/close', authenticate, ticketController.closeTicket);
router.patch('/:id/reopen', authenticate, ticketController.reopenTicket);

export default router;