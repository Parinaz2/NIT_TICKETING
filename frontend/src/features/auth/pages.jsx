import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, LockKeyhole, UserRound } from 'lucide-react';
import AuthLayout from '../../layouts/AuthLayout.jsx';
import { Button, Field, Notice } from '../../shared/ui.jsx';
import { authService } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';

export function LoginPage() {
  const [values, setValues] = useState({ studentNumber: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, previewEnabled } = useAuth();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const result = await authService.login(values);
      if (!result.user) throw new Error('ساختار پاسخ ورود از Backend با رابط کاربری هماهنگ نیست.');
      signIn(result.user, result.token);
      const destination = { STUDENT: '/student', EXPERT: '/expert', ADMIN: '/admin' }[result.user.role] || '/login';
      navigate(destination);
    } catch (err) { setError(err.message || 'ورود انجام نشد.'); }
    finally { setLoading(false); }
  }

  return <AuthLayout><div className="auth-form-top"><span className="mobile-brand">سامانه ثبت درخواست و پاسخ دانشگاه</span><span className="auth-step">خوش آمدید</span><h2>ورود به حساب کاربری</h2>د</div>
    {error && <Notice tone="error">{error}</Notice>}
    <form className="form-stack" onSubmit={submit}>
      <Field label="شماره دانشجویی / نام کاربری" placeholder="شناسه کاربری خود را وارد کنید" autoComplete="username" value={values.studentNumber} onChange={e => setValues({ ...values, studentNumber: e.target.value })} required />
      <label className="field-wrap"><span className="field-label">رمز عبور</span><span className="password-wrap"><input className="field" type={showPassword ? 'text' : 'password'} placeholder="رمز عبور را وارد کنید" autoComplete="current-password" value={values.password} onChange={e => setValues({ ...values, password: e.target.value })} required /><button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label="نمایش رمز عبور">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></span></label>
      <Button type="submit" disabled={loading}>{loading ? 'در حال ورود...' : 'ورود به سامانه'} <ArrowLeft size={17} /></Button>
    </form>
    <div className="auth-bottom">حساب کاربری ندارید؟ <Link to="/register">ثبت نام دانشجو</Link></div>
    {previewEnabled && <div className="preview-links"><span>پیش نمایش رابط کاربری (بدون اتصال به Backend):</span><div><a href="/student?preview=STUDENT">دانشجو</a><a href="/expert?preview=EXPERT">کارشناس</a><a href="/admin?preview=ADMIN">مدیر</a></div></div>}
  </AuthLayout>;
}

export function RegisterPage() {
  const [values, setValues] = useState({ fullName: '', studentNumber: '', nationalCode: '', password: '', confirmPassword: '' });
  const [error, setError] = useState(''); const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  function update(key, value) { setValues(old => ({ ...old, [key]: value })); }
  async function submit(e) {
    e.preventDefault(); setError('');
    if (!/^\d{10}$/.test(values.nationalCode)) return setError('کد ملی باید ۱۰ رقم باشد.');
    if (values.password.length < 8) return setError('رمز عبور باید حداقل ۸ کاراکتر باشد.');
    if (values.password !== values.confirmPassword) return setError('تکرار رمز عبور با رمز عبور یکسان نیست.');
    setLoading(true);
    try {
      await authService.register({ fullName: values.fullName.trim(), studentNumber: values.studentNumber.trim(), nationalCode: values.nationalCode, password: values.password });
      navigate('/login', { state: { registered: true } });
    } catch (err) { setError(err.message || 'ثبت نام انجام نشد.'); }
    finally { setLoading(false); }
  }
  return <AuthLayout><div className="auth-form-top"><span className="mobile-brand">سامانه ثبت درخواست و پاسخ دانشگاه</span><span className="auth-step">ایجاد حساب دانشجویی</span><h2>ثبت نام در سامانه</h2><p>اطلاعات دانشجویی خود را با دقت وارد کنید.</p></div>
    {error && <Notice tone="error">{error}</Notice>}
    <form className="form-stack" onSubmit={submit}>
      <Field label="نام و نام خانوادگی" placeholder="نام کامل" autoComplete="name" value={values.fullName} onChange={e => update('fullName', e.target.value)} required />
      <div className="form-grid"><Field label="شماره دانشجویی" placeholder="شماره دانشجویی" value={values.studentNumber} onChange={e => update('studentNumber', e.target.value)} required /><Field label="کد ملی" placeholder="۱۰ رقم" inputMode="numeric" maxLength={10} value={values.nationalCode} onChange={e => update('nationalCode', e.target.value.replace(/\D/g, ''))} required /></div>
      <Field label="رمز عبور" type="password" placeholder="حداقل ۸ کاراکتر" autoComplete="new-password" value={values.password} onChange={e => update('password', e.target.value)} required />
      <Field label="تکرار رمز عبور" type="password" placeholder="رمز عبور را دوباره وارد کنید" autoComplete="new-password" value={values.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} required />
      <Button type="submit" disabled={loading}>{loading ? 'در حال ثبت نام...' : 'ایجاد حساب کاربری'} <ArrowLeft size={17} /></Button>
    </form>
    <div className="auth-bottom">قبلا ثبت نام کرده اید؟ <Link to="/login">ورود به حساب</Link></div>
  </AuthLayout>;
}
