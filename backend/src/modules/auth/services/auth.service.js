import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import authRepository from '../repositories/auth.repository.js';

const createToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured.');
  }

  return jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};

const getSafeUser = (user) => {
  const { passwordHash, ...safeUser } = user;
  return safeUser;
};

const register = async ({
  fullName,
  studentNumber,
  nationalCode,
  password,
}) => {
  if (!fullName || !studentNumber || !nationalCode || !password) {
    throw new Error('تمام فیلدها الزامی هستند.');
  }

  if (password.length < 8) {
    throw new Error('رمز عبور باید حداقل ۸ کاراکتر باشد.');
  }

  const existingStudent = await authRepository.findByStudentNumber(studentNumber);
  if (existingStudent) {
    throw new Error('این شماره دانشجویی قبلاً ثبت شده است.');
  }

  const existingNationalCode = await authRepository.findByNationalCode(nationalCode);
  if (existingNationalCode) {
    throw new Error('این کد ملی قبلاً ثبت شده است.');
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await authRepository.createUser({
    fullName,
    studentNumber,
    nationalCode,
    passwordHash,
    role: 'STUDENT',
  });

  const token = createToken(user);

  return {
    user: getSafeUser(user),
    token,
  };
};

const login = async ({ identifier, password }) => {
  if (!identifier || !password) {
    throw new Error('شناسه ورود و رمز عبور الزامی هستند.');
  }

  const user =
    await authRepository.findByStudentNumber(identifier) ||
    await authRepository.findByUsername(identifier);

  if (!user) {
    throw new Error('شناسه ورود یا رمز عبور اشتباه است.');
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new Error('شناسه ورود یا رمز عبور اشتباه است.');
  }

  const token = createToken(user);

  return {
    user: getSafeUser(user),
    token,
  };
};
const getMe = async (userId) => {
    const user = await authRepository.findById(userId);
  
    if (!user) {
      throw new Error('کاربر پیدا نشد.');
    }
  
    return getSafeUser(user);
  };
export default {
  register,
  login,
  getMe,
};