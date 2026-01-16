import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Leave() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'Admin';

  // Employee - Apply leave form
  const [leaveForm, setLeaveForm] = useState({
    fromDate: '',
    toDate: '',
    reason: '',
  });
  const [applyMessage, setApplyMessage] = useState('');

  // All leaves (mainly for admin)
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAdmin) {
      fetchAllLeaves();
    }
  }, [isAdmin]);

  const fetchAllLeaves = async () => {
    try {
      setLoading(true);
      const res = await api.get('/leaves');
      setLeaves(res.data || []);
    } catch (err) {
      console.error('Failed to load leave requests');
    } finally {
      setLoading(false);
    }
  };

  const handleLeaveChange = (e) => {
    const { name, value } = e.target;
    setLeaveForm((prev) => ({ ...prev, [name]: value }));
  };

  const applyForLeave = async (e) => {
    e.preventDefault();
    setApplyMessage('');

    if (!leaveForm.fromDate || !leaveForm.toDate || !leaveForm.reason.trim()) {
      setApplyMessage('All fields are required');
      return;
    }

    try {
      const res = await api.post('/leaves', leaveForm);
      setApplyMessage(res.data.message || 'Leave applied successfully');
      setLeaveForm({ fromDate: '', toDate: '', reason: '' });

      if (isAdmin) fetchAllLeaves();
    } catch (err) {
      setApplyMessage(err.response?.data?.message || 'Failed to apply leave');
    }
  };

  const updateLeaveStatus = async (leaveId, newStatus) => {
    try {
      await api.put(`/leaves/${leaveId}`, { status: newStatus });
      setApplyMessage(`Leave ${newStatus.toLowerCase()} successfully`);
      fetchAllLeaves();
    } catch (err) {
      setApplyMessage('Failed to update status');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-10">Leave Management</h1>

        {/* Apply Leave Form - shown to everyone */}
        <section className="mb-12 bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">
            {isAdmin ? 'Apply Leave (for testing)' : 'Apply for Leave'}
          </h2>

          <form onSubmit={applyForLeave} className="space-y-6 max-w-xl">
            <div>
              <label className="block text-gray-700 font-medium mb-2">From Date</label>
              <input
                type="date"
                name="fromDate"
                value={leaveForm.fromDate}
                onChange={handleLeaveChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">To Date</label>
              <input
                type="date"
                name="toDate"
                value={leaveForm.toDate}
                onChange={handleLeaveChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Reason</label>
              <textarea
                name="reason"
                value={leaveForm.reason}
                onChange={handleLeaveChange}
                required
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-vertical"
              />
            </div>

            <button
              type="submit"
              className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
            >
              Submit Leave Request
            </button>
          </form>

          {applyMessage && (
            <p
              className={`mt-5 text-center font-medium ${
                applyMessage.includes('success') ? 'text-green-700' : 'text-red-700'
              }`}
            >
              {applyMessage}
            </p>
          )}
        </section>

        {/* Admin - List of Leave Requests */}
        {isAdmin && (
          <section>
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">Pending & Recent Leave Requests</h2>

            {loading ? (
              <p className="text-gray-600 text-center py-10">Loading leave requests...</p>
            ) : leaves.length === 0 ? (
              <p className="text-gray-500 text-center py-10 bg-white rounded-xl shadow-md">
                No leave requests found.
              </p>
            ) : (
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
                          Employee
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
                          From
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
                          To
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
                          Reason
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {leaves.map((leave) => (
                        <tr key={leave._id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {leave.employee?.fullName || '—'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {new Date(leave.fromDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {new Date(leave.toDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-700 max-w-xs break-word">
                            {leave.reason}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                                leave.status === 'Approved'
                                  ? 'bg-green-100 text-green-800'
                                  : leave.status === 'Rejected'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}
                            >
                              {leave.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            {leave.status === 'Pending' && (
                              <div className="flex gap-3">
                                <button
                                  onClick={() => updateLeaveStatus(leave._id, 'Approved')}
                                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => updateLeaveStatus(leave._id, 'Rejected')}
                                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                                >
                                  Reject
                                </button>
                              </div>
                            )}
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