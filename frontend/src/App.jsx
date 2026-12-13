import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './app/ProtectedRoute.jsx';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import { LoginPage, RegisterPage } from './features/auth/pages.jsx';
import { NewTicketPage, StudentDashboardPage, TicketDetailsPage, TicketListPage } from './features/student/pages.jsx';
import { ExpertDashboardPage, ExpertTicketsPage } from './features/expert/pages.jsx';
import { AdminDashboardPage, AdminSectionPage } from './features/admin/pages.jsx';

function RoleArea({ roles, children }) {
  return <ProtectedRoute roles={roles}><DashboardLayout /></ProtectedRoute>;
}

export default function App() {
  return <Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />

    <Route path="/student" element={<ProtectedRoute roles={['STUDENT']}><DashboardLayout /></ProtectedRoute>}>
      <Route index element={<StudentDashboardPage />} />
      <Route path="tickets" element={<TicketListPage />} />
      <Route path="tickets/new" element={<NewTicketPage />} />
      <Route path="tickets/:id" element={<TicketDetailsPage />} />
    </Route>

    <Route path="/expert" element={<ProtectedRoute roles={['EXPERT']}><DashboardLayout /></ProtectedRoute>}>
      <Route index element={<ExpertDashboardPage />} />
      <Route path="tickets" element={<ExpertTicketsPage />} />
    </Route>

    <Route path="/admin" element={<ProtectedRoute roles={['ADMIN']}><DashboardLayout /></ProtectedRoute>}>
      <Route index element={<AdminDashboardPage />} />
      <Route path="experts" element={<AdminSectionPage title="مدیریت کارشناسان" description="ایجاد، مشاهده و مدیریت حساب کارشناسان." />} />
      <Route path="departments" element={<AdminSectionPage title="واحدهای دانشگاهی" description="تعریف و مدیریت واحدهای دانشگاهی." />} />
      <Route path="categories" element={<AdminSectionPage title="دسته بندی درخواست ها" description="تعریف و مدیریت دسته بندی های تیکت." />} />
      <Route path="tickets" element={<AdminSectionPage title="مدیریت درخواست ها" description="مشاهده درخواست ها و ارجاع آنها به واحد و کارشناس مربوط." />} />
    </Route>
    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes>;
}
