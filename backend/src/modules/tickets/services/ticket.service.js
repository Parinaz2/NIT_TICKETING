import { randomUUID } from 'crypto';
import ticketRepository from '../repositories/ticket.repository.js';

const createTicket = async ({ title, description, categoryId }, studentId) => {
  // بررسی اطلاعات ضروری
  if (!title?.trim() || !description?.trim() || !categoryId) {
    throw new Error('عنوان، توضیحات و دسته‌بندی الزامی هستند.');
  }

  // بررسی وجود دسته‌بندی
  const category = await ticketRepository.findCategoryById(categoryId);

  if (!category) {
    throw new Error('دسته‌بندی انتخاب‌شده معتبر نیست.');
  }

  // تولید کد پیگیری
  const trackingCode = `TKT-${randomUUID().slice(0, 8).toUpperCase()}`;

  // ثبت تیکت
  const ticket = await ticketRepository.createTicket({
    trackingCode,
    title: title.trim(),
    description: description.trim(),
    studentId,
    categoryId,
  });

  return ticket;
};
const getTickets = async (user) => {
    let where = {};
  
    if (user.role === 'STUDENT') {
      where.studentId = user.id;
    } else if (user.role === 'EXPERT') {
      where = {
        OR: [
          { assignedExpertId: user.id },
          {
            departmentId: user.departmentId,
            assignedExpertId: null,
          },
        ],
      };
    } else if (user.role !== 'ADMIN') {
      throw new Error('دسترسی غیرمجاز است.');
    }
  
    return ticketRepository.findMany(where);
  };
  const getTicketById = async (id, user) => {
    const ticket = await ticketRepository.findById(id);
  
    if (!ticket) {
      throw new Error('تیکت موردنظر پیدا نشد.');
    }
  
    if (user.role === 'STUDENT' && ticket.studentId !== user.id) {
      throw new Error('دسترسی به این تیکت مجاز نیست.');
    }
  
    if (user.role === 'EXPERT') {
      const isAssignedExpert = ticket.assignedExpertId === user.id;
  
      const isDepartmentExpert =
        ticket.departmentId === user.departmentId &&
        ticket.assignedExpertId === null;
  
      if (!isAssignedExpert && !isDepartmentExpert) {
        throw new Error('دسترسی به این تیکت مجاز نیست.');
      }
    }
  
    if (user.role !== 'STUDENT' && user.role !== 'EXPERT' && user.role !== 'ADMIN') {
      throw new Error('دسترسی غیرمجاز است.');
    }
  
    return ticket;
  };
export default {
  createTicket, getTickets , getTicketById
};