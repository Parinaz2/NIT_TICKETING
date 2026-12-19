import prisma from '../../../config/prisma.js';

const createTicket = (ticketData) => {
  return prisma.ticket.create({
    data: ticketData,
  });
};

const findById = (id) => {
  return prisma.ticket.findUnique({
    where: { id },
  });
};

const findCategoryById = (id) => {
  return prisma.category.findUnique({
    where: { id },
  });
};

const findMany = (where) => {
  return prisma.ticket.findMany({
    where,
    orderBy: {
      createdAt: 'desc',
    },
  });
};

export default {
  createTicket,
  findById,
  findCategoryById,
  findMany,
};