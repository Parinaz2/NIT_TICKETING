import { Link } from 'react-router-dom';
import { ClipboardList, Clock3, CheckCircle2 } from 'lucide-react';
import { EmptyState, PageHeading, Notice } from '../../shared/ui.jsx';

export function ExpertDashboardPage() {
  return <><PageHeading eyebrow="میز کار" title="داشبورد کارشناس" description="درخواست های ارجاع شده به شما و درخواست های واحدتان را پیگیری کنید." />
    <div className="stats-grid"><div className="stat-card"><span className="stat-icon blue"><ClipboardList /></span><div><span>درخواست های ارجاع شده</span><strong>—</strong></div></div><div className="stat-card"><span className="stat-icon amber"><Clock3 /></span><div><span>در حال بررسی</span><strong>—</strong></div></div><div className="stat-card"><span className="stat-icon green"><CheckCircle2 /></span><div><span>حل شده</span><strong>—</strong></div></div></div>
    <section className="panel"><div className="panel-heading"><div><h2>درخواست های اخیر</h2><p>درخواست های مرتبط با واحد شما</p></div><Link className="text-link" to="/expert/tickets">مشاهده درخواست ها</Link></div><EmptyState title="اتصال فهرست درخواست ها در انتظار API است" description="پس از دریافت مسیرهای Backend، درخواست های واحد و موارد ارجاع شده در این قسمت نمایش داده می شوند." /></section>
  </>;
}

export function ExpertTicketsPage() {
  return <><PageHeading eyebrow="رسیدگی" title="درخواست های واحد" description="فهرست درخواست هایی که در حوزه مسئولیت واحد شما قرار دارند." /><section className="panel"><EmptyState title="هنوز به سرویس درخواست ها متصل نشده ایم" description="برای تکمیل این صفحه به API فهرست تیکت های واحد و جزئیات تیکت نیاز داریم." /></section></>;
}
