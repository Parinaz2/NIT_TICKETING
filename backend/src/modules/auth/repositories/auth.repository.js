import prisma from '../../../config/prisma.js';

const findByStudentNumber = (studentNumber) => {
  return prisma.user.findUnique({
    where: { studentNumber },
  });
};

const findByUsername = (username) => {
  return prisma.user.findUnique({
    where: { username },
  });
};

const findByNationalCode = (nationalCode) => {
  return prisma.user.findUnique({
    where: { nationalCode },
  });
};

const createUser = (userData) => {
  return prisma.user.create({
    data: userData,
  });
};
const findById = (id) => {
    return prisma.user.findUnique({
      where: { id },
    });
  };

export default {
  findByStudentNumber,
  findByUsername,
  findByNationalCode,
  createUser,
  findById,
};