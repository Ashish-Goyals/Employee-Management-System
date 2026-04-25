import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const EmployeeDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-blue-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-blue-800">Employee Dashboard</h1>
          <button onClick={() => { logout(); navigate('/login'); }}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
            Logout
          </button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {['My Profile', 'Apply Leave', 'View Payslips'].map((item) => (
            <div key={item} className="bg-white p-6 rounded-xl shadow text-center">
              <p className="font-semibold text-gray-700">{item}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-gray-500">Logged in as: <strong>{user?.name}</strong> ({user?.role})</p>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
