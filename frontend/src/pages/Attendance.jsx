import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Attendance() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'Admin';

  const [todayDate] = useState(new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState('Present');
  const [markMessage, setMarkMessage] = useState('');

  // My attendance history
  const [myRecords, setMyRecords] = useState([]);
  const [myLoading, setMyLoading] = useState(true);

  // Admin views
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
  const [selectedDate, setSelectedDate] = useState(todayDate);
  const [adminRecords, setAdminRecords] = useState([]);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchMyAttendance();

    if (isAdmin) {
      fetchEmployeesList();
    }
  }, [isAdmin]);

  const fetchMyAttendance = async () => {
    try {
      setMyLoading(true);
      const res = await api.get(`/attendance/employee/${user.id || 'me'}`);
      setMyRecords(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setMyLoading(false);
    }
  };

  const fetchEmployeesList = async () => {
    try {
      const res = await api.get('/employees');
      setEmployees(res.data || []);
    } catch (err) {
      console.error('Failed to load employees for admin view');
    }
  };

  const markAttendance = async (e) => {
    e.preventDefault();
    setMarkMessage('');

    try {
      const res = await api.post('/attendance', {
        date: todayDate,
        status,
      });
      setMarkMessage(res.data.message || 'Attendance marked successfully');
      fetchMyAttendance();
    } catch (err) {
      setMarkMessage(err.response?.data?.message || 'Failed to mark attendance');
    }
  };

  const viewByEmployee = async () => {
    if (!selectedEmployeeId) return;
    try {
      const res = await api.get(`/attendance/employee/${selectedEmployeeId}`);
      setAdminRecords(res.data || []);
    } catch (err) {
      setAdminRecords([]);
      alert('No records or error occurred');
    }
  };

  const viewByDate = async () => {
    if (!selectedDate) return;
    try {
      const res = await api.get(`/attendance/date?date=${selectedDate}`);
      setAdminRecords(res.data || []);
    } catch (err) {
      setAdminRecords([]);
      alert('No records for this date or error occurred');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-10">Attendance Management</h1>

        {/* Employee - Mark Today's Attendance */}
        {!isAdmin && (
          <section className="mb-12 bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">
              Mark Today's Attendance ({todayDate})
            </h2>

            <form onSubmit={markAttendance} className="space-y-6 max-w-md">
              <div>
                <label className="block text-gray-700 font-medium mb-3">Status</label>
                <div className="flex gap-10">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="Present"
                      checked={status === 'Present'}
                      onChange={() => setStatus('Present')}
                      className="h-5 w-5 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-gray-700">Present</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="Absent"
                      checked={status === 'Absent'}
                      onChange={() => setStatus('Absent')}
                      className="h-5 w-5 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-gray-700">Absent</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="px-8 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-200"
              >
                Mark Attendance
              </button>
            </form>

            {markMessage && (
              <p
                className={`mt-5 font-medium ${
                  markMessage.includes('success') ? 'text-green-700' : 'text-red-700'
                }`}
              >
                {markMessage}
              </p>
            )}
          </section>
        )}

        {/* My Attendance History (for everyone) */}
        

        {/* Admin Only - View by Employee or Date */}
        {isAdmin && (
          <section>
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">
               View Attendance Records
            </h2>

            <div className="flex flex-col sm:flex-row flex-wrap gap-6 mb-8">
              <div className="flex-1 min-w-70">
                <label className="block text-gray-700 font-medium mb-2">
                  Select Employee
                </label>
                <div className="flex gap-3">
                  <select
                    value={selectedEmployeeId}
                    onChange={(e) => setSelectedEmployeeId(e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white"
                  >
                    <option value="">Select employee</option>
                    {employees.map((emp) => (
                      <option key={emp._id} value={emp._id}>
                        {emp.fullName} ({emp.email})
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={viewByEmployee}
                    disabled={!selectedEmployeeId}
                    className={`px-6 py-3 text-white font-medium rounded-lg transition-colors ${
                      selectedEmployeeId
                        ? 'bg-blue-600 hover:bg-blue-700'
                        : 'bg-gray-400 cursor-not-allowed'
                    }`}
                  >
                    View
                  </button>
                </div>
              </div>

              <div className="flex-1 min-w-70">
                <label className="block text-gray-700 font-medium mb-2">
                  Select Date
                </label>
                <div className="flex gap-3">
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                  <button
                    onClick={viewByDate}
                    disabled={!selectedDate}
                    className={`px-6 py-3 text-white font-medium rounded-lg transition-colors ${
                      selectedDate
                        ? 'bg-blue-600 hover:bg-blue-700'
                        : 'bg-gray-400 cursor-not-allowed'
                    }`}
                  >
                    View
                  </button>
                </div>
              </div>
            </div>

            {adminRecords.length > 0 && (
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
                          Employee
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {adminRecords.map((rec) => (
                        <tr key={rec._id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {rec.employee?.fullName || '—'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {rec.date}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                                rec.status === 'Present'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {rec.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}