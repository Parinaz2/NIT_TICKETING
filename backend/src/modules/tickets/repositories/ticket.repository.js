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
const updateById = (id, data) => {
    return prisma.ticket.update({
      where: { id },
      data,
    });
  };
  const findDepartmentById = (id) => {
    return prisma.department.findUnique({
      where: { id },
    });
  };
  
  const findExpertById = (id) => {
    return prisma.user.findFirst({
      where: {
        id,
        role: 'EXPERT',
      },
    });
  };
export default {
  createTicket,
  findById,
  findCategoryById,
  findMany,
  updateById,
  findDepartmentById,
  findExpertById
};