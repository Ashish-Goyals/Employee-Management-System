import LoginLeftSide from '../components/LoginLeftSide';
import {ShieldIcon, UserIcon, ArrowRightIcon, BriefcaseIcon} from 'lucide-react';
import {Link} from 'react-router-dom';
const LoginLanding = () => {
  const portalOptions = [
    {
      to: '/login/admin',
      title: 'Admin Portal',
      description: 'Manage employees, departments, payroll, and system configurations',
      icon: ShieldIcon,
    },
    {
      to: '/login/manager',
      title: 'Manager Portal',
      description: 'Oversee your team, approve leaves, and view attendance reports',
      icon: BriefcaseIcon,
    },
    {
      to: '/login/employee',
      title: 'Employee Portal',
      description: 'View your profile, track attendance, request time off, and access payslips',
      icon: UserIcon,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <LoginLeftSide />
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12 lg:p-16 relative overflow-y-auto min-h-screen">
        <div className="w-full max-w-md animate-fade-in relative z-10">

          {/* Header  */}
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-medium text-slate-900 tracking-tight mb-3">
              Welcome back
            </h2>
            <p className="text-slate-500 mt-2">
              Select Your portal to securely access the system
            </p>
          </div>

          {/* Portals List  */}
          <div className="space-y-4">
            {portalOptions.map (portal => (
              <Link
                key={portal.to}
                to={portal.to}
                className="group flex items-center gap-4 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-sm transition-all duration-300 hover:border-indigo-400 hover:bg-indigo-50 hover:shadow-md"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-indigo-100 group-hover:bg-indigo-200 flex items-center justify-center transition-colors">
                  <portal.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-slate-800 group-hover:text-indigo-700 transition-colors">
                    {portal.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-0.5 leading-snug">
                    {portal.description}
                  </p>
                </div>
                <ArrowRightIcon className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>
          {/* Register link */}
          <p className="mt-6 text-center text-sm text-slate-500">
            New user?{' '}
            <Link to="/register" className="text-indigo-600 hover:underline font-medium">Create an account</Link>
          </p>

          {/* Footer  */}
          <div className="mt-6 text-center md:text-left text-sm text-slate-400">
            <p>
              {' '}
              ©
              {' '}
              {new Date ().getFullYear ()}
              {' '}
              Ashish Barnwal All right reserved.
              {' '}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginLanding;
