import { Building2, Tags, Ticket, Users } from 'lucide-react';
import { EmptyState, Notice, PageHeading } from '../../shared/ui.jsx';

export function AdminDashboardPage() {
  const items = [
    { icon: <Users />, title: 'مدیریت کارشناسان', desc: 'ایجاد و مدیریت حساب کارشناسان' },
    { icon: <Building2 />, title: 'واحدهای دانشگاهی', desc: 'تعریف و مدیریت واحدها' },
    { icon: <Tags />, title: 'دسته بندی ها', desc: 'مدیریت موضوعات درخواست' },
    { icon: <Ticket />, title: 'مدیریت درخواست ها', desc: 'مشاهده و ارجاع تیکت ها' },
  ];
  return <><PageHeading eyebrow="مدیریت سامانه" title="داشبورد مدیر" description="مدیریت کاربران، واحدها، دسته بندی ها و ارجاع درخواست ها." /><Notice>این صفحات در حال آماده سازی هستند و برای عملیات واقعی به APIهای مدیریتی Backend نیاز دارند.</Notice><div className="admin-grid">{items.map(item => <div className="admin-card" key={item.title}><span className="admin-card-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.desc}</p><span className="coming-soon">در انتظار اتصال به API</span></div>)}</div></>;
}

export function AdminSectionPage({ title, description }) {
  return <><PageHeading eyebrow="مدیریت سامانه" title={title} description={description} /><section className="panel"><EmptyState title={`بخش ${title} آماده اتصال است`} description="پس از مشخص شدن APIهای مدیریتی، جدول اطلاعات، جستجو، فرم ایجاد و ویرایش در این قسمت پیاده سازی می شود." /></section></>;
}
