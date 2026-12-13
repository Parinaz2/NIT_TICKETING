import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, Headphones, LayoutDashboard, LogOut, Menu, PlusCircle, Ticket, Users, Building2, Tags, X, ClipboardList } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const menus = {
  STUDENT: [
    { to: '/student', label: 'داشبورد', icon: LayoutDashboard, end: true },
    { to: '/student/tickets', label: 'درخواست های من', icon: Ticket },
    { to: '/student/tickets/new', label: 'ثبت درخواست جدید', icon: PlusCircle },
  ],
  EXPERT: [
    { to: '/expert', label: 'داشبورد کارشناس', icon: LayoutDashboard, end: true },
    { to: '/expert/tickets', label: 'درخواست های واحد', icon: ClipboardList },
  ],
  ADMIN: [
    { to: '/admin', label: 'داشبورد مدیریت', icon: LayoutDashboard, end: true },
    { to: '/admin/experts', label: 'کارشناسان', icon: Users },
    { to: '/admin/departments', label: 'واحدها', icon: Building2 },
    { to: '/admin/categories', label: 'دسته بندی ها', icon: Tags },
    { to: '/admin/tickets', label: 'مدیریت درخواست ها', icon: Ticket },
  ],
};
const roleNames = { STUDENT: 'پنل دانشجو', EXPERT: 'پنل کارشناس', ADMIN: 'پنل مدیریت' };

export default function DashboardLayout() {
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const role = user?.role || 'STUDENT';
  const links = menus[role] || menus.STUDENT;

  const sidebar = <>
    <div className="sidebar-brand"><span className="brand-mark"><Headphones size={22} /></span><div><b>تیکتینگ دانشگاه</b><small>سامانه پشتیبانی</small></div><button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="بستن منو"><X /></button></div>
    <div className="sidebar-role">{roleNames[role]}</div>
    <nav className="side-nav">{links.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={19} /><span>{label}</span></NavLink>)}</nav>
    <div className="sidebar-bottom"><div className="help-card"><span className="help-icon"><Headphones size={18} /></span><b>نیاز به راهنمایی داری؟</b><p>درخواستت را ثبت کن تا پیگیری شود.</p></div><button className="logout-button" onClick={() => { signOut(); navigate('/login'); }}><LogOut size={18} /> خروج از حساب</button></div>
  </>;

  return <div className="dashboard-shell">
    <aside className="sidebar">{sidebar}</aside>
    {mobileOpen && <div className="mobile-backdrop" onClick={() => setMobileOpen(false)}><aside className="sidebar mobile-sidebar" onClick={e => e.stopPropagation()}>{sidebar}</aside></div>}
    <div className="main-column">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(true)} aria-label="باز کردن منو"><Menu /></button><div className="topbar-title">{roleNames[role]}</div><div className="topbar-actions"><button className="icon-button" aria-label="اعلان ها"><Bell size={19} /><i /></button><div className="profile-chip"><span className="avatar">{(user?.fullName || 'ک').slice(0, 1)}</span><span className="profile-name">{user?.fullName || 'کاربر'}</span><ChevronDown size={15} /></div></div></header>
      <main className="page-content"><Outlet /></main>
      <footer className="app-footer"><span>سامانه ثبت درخواست و پاسخ دانشگاه</span><span>نسخه در حال توسعه</span></footer>
    </div>
  </div>;
}
