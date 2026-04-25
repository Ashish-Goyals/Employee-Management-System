import { lazy, Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';


const LoginLanding = lazy(() => import('./pages/LoginLanding.jsx'));
const LoginForm = lazy(() => import('./components/LoginForm.jsx'));
const Unauthorized = lazy(() => import('./pages/Unauthorized.jsx'));
const Register = lazy(() => import('./pages/Register.jsx'));


const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard.jsx'));
const ManagerDashboard = lazy(() => import('./pages/manager/ManagerDashboard.jsx'));
const EmployeeDashboard = lazy(() => import('./pages/employee/EmployeeDashboard.jsx'));


const Layout = lazy(() => import('./pages/Layout.jsx'));
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const Employees = lazy(() => import('./pages/Employees.jsx'));
const Attendance = lazy(() => import('./pages/Attendance.jsx'));
const Leave = lazy(() => import('./pages/Leave.jsx'));
const Payslips = lazy(() => import('./pages/Payslips.jsx'));
const Settings = lazy(() => import('./pages/Settings.jsx'));
const PrintPayslip = lazy(() => import('./pages/PrintPayslip.jsx'));

const Loader = () => (
  <div className="flex items-center justify-center h-screen text-gray-500">Loading...</div>
);

const App = () => {
  return (
    <div>
      <Toaster />
      <Suspense fallback={<Loader />}>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginLanding />} />
          <Route path="/login/admin" element={<LoginForm role="admin" title="Admin Portal" subtitle="Sign in to manage the Organization" />} />
          <Route path="/login/manager" element={<LoginForm role="manager" title="Manager Portal" subtitle="Sign in to manage your team" />} />
          <Route path="/login/employee" element={<LoginForm role="employee" title="Employee Portal" subtitle="Sign in to manage your profile" />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/register" element={<Register />} />

          {/* Role based protected routes */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute roles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/manager/dashboard" element={
            <ProtectedRoute roles={['manager', 'admin']}>
              <ManagerDashboard />
            </ProtectedRoute>
          } />
          <Route path="/employee/dashboard" element={
            <ProtectedRoute roles={['employee', 'manager', 'admin']}>
              <EmployeeDashboard />
            </ProtectedRoute>
          } />

          {/* Existing layout routes */}
          <Route element={
            <ProtectedRoute roles={['admin', 'manager', 'employee']}>
              <Layout />
            </ProtectedRoute>
          }>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/leave" element={<Leave />} />
            <Route path="/payslips" element={<Payslips />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          <Route path="/print/payslips/:id" element={<PrintPayslip />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Suspense>
    </div>
  );
};

export default App;