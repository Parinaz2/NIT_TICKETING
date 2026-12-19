import ticketService from '../services/ticket.service.js';

const createTicket = async (req, res) => {
  try {
    // فقط دانشجو اجازه ثبت تیکت دارد
    if (req.user.role !== 'STUDENT') {
      return res.status(403).json({
        message: 'فقط دانشجویان مجاز به ثبت تیکت هستند.',
      });
    }

    const ticket = await ticketService.createTicket(
      req.body,
      req.user.id
    );

    return res.status(201).json({
      message: 'تیکت با موفقیت ثبت شد.',
      data: ticket,
    });
  } catch (error) {
    console.error('Create ticket error:', error.message);

    const isValidationError =
      error.message.includes('الزامی') ||
      error.message.includes('معتبر نیست');

    return res.status(isValidationError ? 400 : 500).json({
      message: isValidationError
        ? error.message
        : 'خطای داخلی سرور رخ داده است.',
    });
  }
};
const getTickets = async (req, res) => {
    try {
      const tickets = await ticketService.getTickets(req.user);
  
      return res.status(200).json({
        message: 'لیست تیکت‌ها با موفقیت دریافت شد.',
        data: tickets,
      });
    } catch (error) {
      console.error('Get tickets error:', error.message);
  
      return res.status(500).json({
        message: 'خطای داخلی سرور رخ داده است.',
      });
    }
  };
  const getTicketById = async (req, res) => {
    try {
      const ticket = await ticketService.getTicketById(
        req.params.id,
        req.user
      );
  
      return res.status(200).json({
        message: 'جزئیات تیکت با موفقیت دریافت شد.',
        data: ticket,
      });
    } catch (error) {
      console.error('Get ticket by ID error:', error.message);
  
      if (error.message.includes('پیدا نشد')) {
        return res.status(404).json({
          message: error.message,
        });
      }
  
      if (error.message.includes('مجاز نیست')) {
        return res.status(403).json({
          message: error.message,
        });
      }
  
      return res.status(500).json({
        message: 'خطای داخلی سرور رخ داده است.',
      });
    }
  };
export default {
  createTicket, getTickets, getTicketById
};