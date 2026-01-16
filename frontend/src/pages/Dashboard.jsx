import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin = user?.role === 'Admin';

  return (
    <div className="w-screen min-h-screen bg-gray-50 flex flex-col overflow-x-hidden">
      {/* Header / Top Bar */}
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center shadow-sm sticky top-0 z-10">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800 m-0">
            HRMS Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Welcome back, {user?.role || 'User'}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="px-6 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          Logout
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8 w-full box-border">
        {/* Stats Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="text-lg font-medium text-gray-600 mb-3">Today's Attendance</div>
            <div className="text-4xl font-bold text-green-600">89%</div>
            <div className="text-sm text-gray-500 mt-1">43 / 48 employees present</div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="text-lg font-medium text-gray-600 mb-3">Pending Leave Requests</div>
            <div className="text-4xl font-bold text-orange-500">6</div>
            <div className="text-sm text-gray-500 mt-1">Awaiting approval</div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="text-lg font-medium text-gray-600 mb-3">Total Employees</div>
            <div className="text-4xl font-bold text-blue-600">48</div>
            <div className="text-sm text-gray-500 mt-1">Active team members</div>
          </div>
        </div>

        {/* Quick Actions Section */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link
              to="/attendance"
              className="block bg-white rounded-lg p-7 shadow-sm border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              <h3 className="text-xl font-semibold text-blue-600 mb-3">Attendance</h3>
              <p className="text-gray-600">
                Mark daily attendance or view your records
              </p>
            </Link>

            <Link
              to="/leave"
              className="block bg-white rounded-lg p-7 shadow-sm border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              <h3 className="text-xl font-semibold text-blue-600 mb-3">Leave Management</h3>
              <p className="text-gray-600">
                Apply for leave or check application status
              </p>
            </Link>

            {isAdmin && (
              <>
                <Link
                  to="/employees"
                  className="block bg-white rounded-lg p-7 shadow-sm border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                >
                  <h3 className="text-xl font-semibold text-blue-600 mb-3">
                    Manage Employees
                  </h3>
                  <p className="text-gray-600">
                    Add, update or remove team members
                  </p>
                </Link>

                <Link
                  to="/admin/leaves"
                  className="block bg-white rounded-lg p-7 shadow-sm border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                >
                  <h3 className="text-xl font-semibold text-blue-600 mb-3">
                    Leave Approvals
                  </h3>
                  <p className="text-gray-600">
                    Review and approve/reject leave requests
                  </p>
                </Link>
              </>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-5 bg-white border-t border-gray-200 text-center text-sm text-gray-500">
        HRMS System
      </footer>
    </div>
  );
}