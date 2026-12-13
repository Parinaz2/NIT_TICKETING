import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpLeft, Clock3, FilePlus2, Filter, Search, Send, Ticket, CircleCheck, Hourglass } from 'lucide-react';
import { Button, EmptyState, Field, Notice, PageHeading, SelectField, StatusBadge, TextAreaField } from '../../shared/ui.jsx';
import { ticketService } from '../../services/api.js';

export function StudentDashboardPage() {
  const [tickets, setTickets] = useState([]); const [error, setError] = useState('');
  useEffect(() => { ticketService.list().then(data => setTickets(Array.isArray(data) ? data : data?.tickets || [])).catch(err => setError(err.message)); }, []);
  const counts = { all: tickets.length, progress: tickets.filter(t => t.status === 'IN_PROGRESS').length, waiting: tickets.filter(t => t.status === 'WAITING_FOR_STUDENT').length, resolved: tickets.filter(t => ['RESOLVED', 'CLOSED'].includes(t.status)).length };
  return <><PageHeading eyebrow="نمای کلی" title="داشبورد دانشجو" description="وضعیت درخواست ها و آخرین پیگیری های خود را از اینجا دنبال کنید." action={<Link className="btn btn-primary" to="/student/tickets/new"><FilePlus2 size={17} /> ثبت درخواست جدید</Link>} />
    {error && <Notice tone="warning">دریافت اطلاعات از سرویس انجام نشد: {error}</Notice>}
    <div className="stats-grid"><Stat icon={<Ticket />} label="همه درخواست ها" value={counts.all} tone="blue" /><Stat icon={<Clock3 />} label="در حال بررسی" value={counts.progress} tone="amber" /><Stat icon={<Hourglass />} label="منتظر پاسخ شما" value={counts.waiting} tone="purple" /><Stat icon={<CircleCheck />} label="حل شده / بسته" value={counts.resolved} tone="green" /></div>
    <section className="panel"><div className="panel-heading"><div><h2>آخرین درخواست ها</h2><p>آخرین تیکت های ثبت شده شما</p></div><Link className="text-link" to="/student/tickets">مشاهده همه <ArrowLeft size={15} /></Link></div>
      {tickets.length ? <TicketTable tickets={tickets.slice(0, 5)} /> : <EmptyState title="هنوز درخواستی ثبت نکرده اید" description="اگر به راهنمایی یا پشتیبانی نیاز دارید، اولین درخواست خود را ثبت کنید." action={<Link className="btn btn-outline" to="/student/tickets/new">ثبت اولین درخواست <ArrowLeft size={16} /></Link>} />}
    </section>
  </>;
}

function Stat({ icon, label, value, tone }) { return <div className="stat-card"><span className={`stat-icon ${tone}`}>{icon}</span><div><span>{label}</span><strong>{value}</strong></div></div>; }

export function TicketTable({ tickets }) {
  return <div className="table-scroll"><table className="data-table"><thead><tr><th>کد پیگیری</th><th>عنوان درخواست</th><th>دسته بندی</th><th>تاریخ ثبت</th><th>وضعیت</th><th></th></tr></thead><tbody>{tickets.map(t => <tr key={t.id}><td className="tracking-code">{t.trackingCode || '—'}</td><td className="ticket-title-cell">{t.title}</td><td>{t.category?.name || '—'}</td><td>{t.createdAt ? new Date(t.createdAt).toLocaleDateString('fa-IR') : '—'}</td><td><StatusBadge status={t.status} /></td><td><Link className="table-action" to={`/student/tickets/${t.id}`}>جزئیات <ArrowLeft size={14} /></Link></td></tr>)}</tbody></table></div>;
}

export function TicketListPage() {
  const [tickets, setTickets] = useState([]); const [query, setQuery] = useState(''); const [status, setStatus] = useState('ALL'); const [error, setError] = useState('');
  useEffect(() => { ticketService.list().then(data => setTickets(Array.isArray(data) ? data : data?.tickets || [])).catch(err => setError(err.message)); }, []);
  const filtered = tickets.filter(t => (status === 'ALL' || t.status === status) && `${t.title || ''} ${t.trackingCode || ''}`.toLowerCase().includes(query.toLowerCase()));
  return <><PageHeading eyebrow="پیگیری" title="درخواست های من" description="فهرست درخواست هایی که ثبت کرده اید." action={<Link className="btn btn-primary" to="/student/tickets/new"><FilePlus2 size={17} /> درخواست جدید</Link>} />
    {error && <Notice tone="warning">دریافت اطلاعات از سرویس انجام نشد: {error}</Notice>}
    <section className="panel"><div className="filters-row"><label className="search-box"><Search size={18} /><input placeholder="جستجو بر اساس عنوان یا کد پیگیری" value={query} onChange={e => setQuery(e.target.value)} /></label><label className="filter-select"><Filter size={17} /><select value={status} onChange={e => setStatus(e.target.value)}><option value="ALL">همه وضعیت ها</option><option value="SUBMITTED">ثبت شده</option><option value="IN_PROGRESS">در حال بررسی</option><option value="WAITING_FOR_STUDENT">منتظر پاسخ</option><option value="RESOLVED">حل شده</option><option value="CLOSED">بسته شده</option></select></label></div>
      {filtered.length ? <TicketTable tickets={filtered} /> : <EmptyState title={tickets.length ? 'درخواستی با این مشخصات پیدا نشد' : 'هنوز درخواستی ثبت نشده است'} />}
    </section>
  </>;
}

export function NewTicketPage() {
  const [values, setValues] = useState({ title: '', categoryId: '', description: '' });
  const [categories, setCategories] = useState([]); const [error, setError] = useState(''); const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  useEffect(() => { import('../../services/api.js').then(({ apiRequest }) => apiRequest('/categories').then(data => setCategories(Array.isArray(data?.data ?? data) ? (data?.data ?? data) : [])).catch(() => setCategories([]))); }, []);
  async function submit(e) {
    e.preventDefault(); setError(''); setLoading(true);
    try { const ticket = await ticketService.create(values); navigate(`/student/tickets/${ticket.id || ticket.ticket?.id}`); }
    catch (err) { setError(err.message || 'ثبت درخواست انجام نشد.'); }
    finally { setLoading(false); }
  }
  return <><PageHeading eyebrow="درخواست جدید" title="ثبت تیکت جدید" description="موضوع درخواست را مشخص کنید و توضیحات کافی بنویسید." />
    <div className="form-panel"><div className="form-panel-intro"><span className="form-intro-icon"><FilePlus2 size={22} /></span><div><h2>اطلاعات درخواست</h2><p>فیلدهای ستاره دار الزامی هستند.</p></div></div>
      {error && <Notice tone="error">{error}</Notice>}
      <form className="form-stack" onSubmit={submit}><Field label="عنوان درخواست" placeholder="مثلا: مشکل در انتخاب واحد" value={values.title} onChange={e => setValues({ ...values, title: e.target.value })} required />
        <SelectField label="دسته بندی درخواست" value={values.categoryId} onChange={e => setValues({ ...values, categoryId: e.target.value })} required><option value="">یک دسته بندی انتخاب کنید</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</SelectField>
        <TextAreaField label="شرح درخواست" rows={7} placeholder="مشکل یا درخواست خود را کامل توضیح دهید..." value={values.description} onChange={e => setValues({ ...values, description: e.target.value })} required />
        <Notice>پس از ثبت، یک کد پیگیری برای درخواست شما ایجاد می شود. واحد مربوطه و کارشناس توسط مسئول سامانه تعیین می شوند.</Notice>
        <div className="form-actions"><Button type="submit" disabled={loading}>{loading ? 'در حال ثبت...' : 'ثبت درخواست'} <Send size={16} /></Button><Button type="button" variant="ghost" onClick={() => navigate('/student/tickets')}>انصراف</Button></div>
      </form>
    </div>
  </>;
}

export function TicketDetailsPage() {
  const { id } = useParams(); const [ticket, setTicket] = useState(null); const [error, setError] = useState(''); const [message, setMessage] = useState(''); const [sending, setSending] = useState(false); const [success, setSuccess] = useState('');
  useEffect(() => { ticketService.get(id).then(setTicket).catch(err => setError(err.message)); }, [id]);
  async function sendAdditional(e) { e.preventDefault(); setSending(true); setError(''); setSuccess(''); try { await ticketService.submitAdditionalInfo(id, message); setMessage(''); setSuccess('اطلاعات تکمیلی ارسال شد.'); const updated = await ticketService.get(id); setTicket(updated); } catch (err) { setError(err.message); } finally { setSending(false); } }
  if (!ticket && !error) return <div className="panel loading-panel">در حال دریافت اطلاعات درخواست...</div>;
  if (!ticket) return <Notice tone="error">{error}</Notice>;
  const waiting = ticket.status === 'WAITING_FOR_STUDENT';
  return <><PageHeading eyebrow="جزئیات درخواست" title={ticket.title} description={`کد پیگیری: ${ticket.trackingCode || '—'}`} action={<Link to="/student/tickets" className="btn btn-outline">بازگشت به فهرست <ArrowLeft size={16} /></Link>} />
    <section className="panel detail-panel"><div className="detail-top"><div><span className="muted-label">وضعیت درخواست</span><StatusBadge status={ticket.status} /></div><div><span className="muted-label">تاریخ ثبت</span><b>{ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString('fa-IR') : '—'}</b></div></div>
      <div className="detail-section"><h3>شرح درخواست</h3><p className="description-text">{ticket.description}</p></div>
      {ticket.resolution && <div className="resolution-box"><h3>نتیجه بررسی</h3><p>{ticket.resolution}</p></div>}
      {waiting && <div className="additional-form"><h3>ارسال اطلاعات تکمیلی</h3><p>برای ادامه بررسی، اطلاعات درخواستی را در این قسمت ارسال کنید.</p>{success && <Notice tone="success">{success}</Notice>}{error && <Notice tone="error">{error}</Notice>}<form onSubmit={sendAdditional} className="form-stack"><TextAreaField label="توضیحات تکمیلی" rows={4} value={message} onChange={e => setMessage(e.target.value)} placeholder="اطلاعات تکمیلی را بنویسید..." required /><Button type="submit" disabled={sending || !message.trim()}>{sending ? 'در حال ارسال...' : 'ارسال اطلاعات'} <Send size={16} /></Button></form></div>}
    </section>
  </>;
}
