import authService from '../services/auth.service.js';

const register = async (req, res) => {
  try {
    const result = await authService.register(req.body);

    return res.status(201).json({
      message: 'ثبت‌نام با موفقیت انجام شد.',
      data: result,
    });
  } catch (error) {
    console.error('Register error:', error.message);

    const isValidationError = error.message.includes('الزامی') ||
      error.message.includes('حداقل') ||
      error.message.includes('قبلاً ثبت شده');

    return res.status(isValidationError ? 400 : 500).json({
      message: isValidationError
        ? error.message
        : 'خطای داخلی سرور رخ داده است.',
    });
  }
};

const login = async (req, res) => {
  try {
    const result = await authService.login(req.body);

    return res.status(200).json({
      message: 'ورود با موفقیت انجام شد.',
      data: result,
    });
  } catch (error) {
    console.error('Login error:', error.message);

    const isValidationError = error.message.includes('الزامی') ||
      error.message.includes('اشتباه است');

    return res.status(isValidationError ? 400 : 500).json({
      message: isValidationError
        ? error.message
        : 'خطای داخلی سرور رخ داده است.',
    });
  }
};
const getMe = async (req, res) => {
    try {
      const user = await authService.getMe(req.user.id);
  
      return res.status(200).json({
        data: user,
      });
    } catch (error) {
      console.error('GetMe error:', error.message);
  
      return res.status(500).json({
        message: 'خطای داخلی سرور رخ داده است.',
      });
    }
  };

export default { register, login, getMe };