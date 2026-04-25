import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold text-red-600 mb-4">403 - Unauthorized</h1>
      <p className="text-gray-600 mb-6">You don't have permission to access this page.</p>
      <button onClick={() => navigate('/login')}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
        Back to Login
      </button>
    </div>
  );
};

export default Unauthorized;
