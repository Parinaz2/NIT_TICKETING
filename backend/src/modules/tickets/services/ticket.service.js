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
          ...(user.departmentId
            ? [
                {
                  departmentId: user.departmentId,
                  assignedExpertId: null,
                },
              ]
            : []),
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
        Boolean(user.departmentId) &&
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
  const updateTicketStatus = async (id, status, data, user) => {
    if (user.role !== 'EXPERT' && user.role !== 'ADMIN') {
      throw new Error('فقط کارشناس و مدیر مجاز به تغییر وضعیت هستند.');
    }
  
    const ticket = await ticketRepository.findById(id);
  
    if (!ticket) {
      throw new Error('تیکت موردنظر پیدا نشد.');
    }
  
    if (user.role === 'EXPERT') {
      const isAssignedExpert = ticket.assignedExpertId === user.id;
  
      const isDepartmentExpert =
        Boolean(user.departmentId) &&
        ticket.departmentId === user.departmentId &&
        ticket.assignedExpertId === null;
  
      if (!isAssignedExpert && !isDepartmentExpert) {
        throw new Error('دسترسی به این تیکت مجاز نیست.');
      }
    }
  
    const allowedTransitions = {
      SUBMITTED: ['IN_PROGRESS'],
      IN_PROGRESS: ['WAITING_FOR_STUDENT', 'RESOLVED'],
    };
  
    if (!allowedTransitions[ticket.status]?.includes(status)) {
      throw new Error('تغییر وضعیت انتخاب‌شده مجاز نیست.');
    }
  
    const updateData = { status };
  
    if (status === 'WAITING_FOR_STUDENT') {
      if (!data.expertRequest?.trim()) {
        throw new Error('درخواست اطلاعات بیشتر الزامی است.');
      }
  
      updateData.expertRequest = data.expertRequest.trim();
    }
  
    if (status === 'RESOLVED') {
      if (!data.resolution?.trim()) {
        throw new Error('توضیح راه‌حل الزامی است.');
      }
  
      updateData.resolution = data.resolution.trim();
    }
  
    return ticketRepository.updateById(id, updateData);
  };
  const assignTicket = async (id, departmentId, assignedExpertId, user) => {
    if (user.role !== 'ADMIN') {
      throw new Error('فقط مدیر مجاز به تخصیص تیکت است.');
    }
  
    const ticket = await ticketRepository.findById(id);
  
    if (!ticket) {
      throw new Error('تیکت موردنظر پیدا نشد.');
    }
  
    if (!departmentId) {
      throw new Error('انتخاب دپارتمان الزامی است.');
    }
  
    const department = await ticketRepository.findDepartmentById(departmentId);
  
    if (!department) {
      throw new Error('دپارتمان انتخاب‌شده معتبر نیست.');
    }
  
    if (assignedExpertId) {
      const expert = await ticketRepository.findExpertById(assignedExpertId);
  
      if (!expert || expert.departmentId !== departmentId) {
        throw new Error('کارشناس انتخاب‌شده متعلق به این دپارتمان نیست.');
      }
    }
  
    return ticketRepository.updateById(id, {
      departmentId,
      assignedExpertId: assignedExpertId || null,
    });
  };
  const submitClarification = async (id, studentResponse, user) => {
    if (user.role !== 'STUDENT') {
      throw new Error('فقط دانشجو مجاز به ارسال پاسخ است.');
    }
  
    if (!studentResponse?.trim()) {
      throw new Error('متن پاسخ الزامی است.');
    }
  
    const ticket = await ticketRepository.findById(id);
  
    if (!ticket) {
      throw new Error('تیکت موردنظر پیدا نشد.');
    }
  
    if (ticket.studentId !== user.id) {
      throw new Error('دسترسی به این تیکت مجاز نیست.');
    }
  
    if (ticket.status !== 'WAITING_FOR_STUDENT') {
      throw new Error('این تیکت در انتظار پاسخ دانشجو نیست.');
    }
  
    return ticketRepository.updateById(id, {
      studentResponse: studentResponse.trim(),
      expertRequest: null,
      status: 'IN_PROGRESS',
    });
  };
  const closeTicket = async (id, user) => {
    if (user.role !== 'STUDENT') {
      throw new Error('فقط دانشجو مجاز به بستن تیکت است.');
    }
  
    const ticket = await ticketRepository.findById(id);
  
    if (!ticket) {
      throw new Error('تیکت موردنظر پیدا نشد.');
    }
  
    if (ticket.studentId !== user.id) {
      throw new Error('دسترسی به این تیکت مجاز نیست.');
    }
  
    if (ticket.status !== 'RESOLVED') {
      throw new Error('فقط تیکت حل‌شده قابل بستن است.');
    }
  
    return ticketRepository.updateById(id, {
      status: 'CLOSED',
    });
  };
  const reopenTicket = async (id, user, studentResponse) => {
    if (user.role !== 'STUDENT') {
      throw new Error('فقط دانشجو مجاز به بازگشایی تیکت است.');
    }
  
    if (!studentResponse?.trim()) {
      throw new Error('توضیحات بازگشایی تیکت الزامی است.');
    }
  
    const ticket = await ticketRepository.findById(id);
  
    if (!ticket) {
      throw new Error('تیکت موردنظر پیدا نشد.');
    }
  
    if (ticket.studentId !== user.id) {
      throw new Error('دسترسی به این تیکت مجاز نیست.');
    }
  
    if (ticket.status !== 'RESOLVED') {
      throw new Error('فقط تیکت حل‌شده قابل بازگشایی است.');
    }
  
    return ticketRepository.updateById(id, {
      status: 'IN_PROGRESS',
      studentResponse: studentResponse.trim(),
      expertRequest: null,
      resolution: null,
    });
  };
export default {
  createTicket,
   getTickets ,
    getTicketById , 
    updateTicketStatus , 
    assignTicket , 
    submitClarification , 
    closeTicket ,
    reopenTicket
};