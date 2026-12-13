import { Headphones, ShieldCheck, GraduationCap } from 'lucide-react';

export default function AuthLayout({ children }) {
  return <main className="auth-shell">
    <section className="auth-aside">
      <div className="auth-aside-content">
        <div className="auth-illustration"><div className="illustration-circle"><GraduationCap size={64} /></div><span className="float-icon"><ShieldCheck size={25} /></span></div>
        <span className="auth-kicker">پشتیبانی و پاسخگویی دانشگاه</span>
        <h1>سامانه ی ثبت و رسیدگی درخواست های دانشجویی  </h1>
      </div>
      <div className="auth-aside-footer">سامانه مدیریت درخواست های دانشجویی</div>
    </section>
    <section className="auth-main"><div className="auth-main-inner">{children}</div></section>
  </main>;
}
