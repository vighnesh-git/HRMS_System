import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav style={{
      background: '#1976d2',
      color: 'white',
      padding: '12px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
          HRMS
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
        <Link to="/attendance" style={{ color: 'white' }}>Attendance</Link>
        <Link to="/leave" style={{ color: 'white' }}>Leave</Link>

        {user.role === 'Admin' && (
          <>
            <Link to="/employees" style={{ color: 'white' }}>Employees</Link>
            <Link to="/register">Add New Employee</Link>
            <Link to="/admin/leaves" style={{ color: 'white' }}>Leaves</Link>
          </>
        )}

        <button
          onClick={handleLogout}
          style={{
            background: 'transparent',
            border: '1px solid white',
            color: 'white',
            padding: '6px 16px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
        
      </div>
    </nav>
  );
}