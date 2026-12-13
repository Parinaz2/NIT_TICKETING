import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Inbox } from 'lucide-react';

export function Button({ children, variant = 'primary', className = '', ...props }) {
  return <button className={`btn btn-${variant} ${className}`} {...props}>{children}</button>;
}

export function Field({ label, hint, error, ...props }) {
  return (
    <label className="field-wrap">
      <span className="field-label">{label}</span>
      <input className={`field ${error ? 'field-error' : ''}`} {...props} />
      {hint && <span className="field-hint">{hint}</span>}
      {error && <span className="field-error-text">{error}</span>}
    </label>
  );
}

export function SelectField({ label, children, ...props }) {
  return <label className="field-wrap"><span className="field-label">{label}</span><select className="field" {...props}>{children}</select></label>;
}

export function TextAreaField({ label, ...props }) {
  return <label className="field-wrap"><span className="field-label">{label}</span><textarea className="field textarea" {...props} /></label>;
}

export function StatusBadge({ status }) {
  const labels = {
    SUBMITTED: 'ثبت شده', IN_PROGRESS: 'در حال بررسی',
    WAITING_FOR_STUDENT: 'در انتظار پاسخ شما', RESOLVED: 'حل شده', CLOSED: 'بسته شده',
  };
  return <span className={`status status-${status || 'SUBMITTED'}`}>{labels[status] || 'ثبت شده'}</span>;
}

export function EmptyState({ title = 'هنوز درخواستی ثبت نشده است', description = 'پس از ثبت درخواست، اطلاعات آن در این قسمت نمایش داده می شود.', action }) {
  return <div className="empty-state"><span className="empty-icon"><Inbox size={25} /></span><h3>{title}</h3><p>{description}</p>{action}</div>;
}

export function Notice({ children, tone = 'info' }) {
  return <div className={`notice notice-${tone}`}><AlertCircle size={18} /><span>{children}</span></div>;
}

export function PageHeading({ eyebrow, title, description, action }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</div>;
}

export function TicketLink({ id, children }) {
  return <Link to={`/student/tickets/${id}`} className="text-link">{children || 'مشاهده جزئیات'} <ArrowLeft size={15} /></Link>;
}
