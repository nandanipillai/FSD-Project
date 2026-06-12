import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import { attendanceAPI } from '../../services/api';
import { MdEventNote, MdCheckCircle, MdCancel } from 'react-icons/md';

export default function StudentAttendance() {
  const { user } = useAuth();
  const [data, setData] = useState({ attendance: [], total: 0, present: 0, absent: 0, percentage: 0 });
  const [loading, setLoading] = useState(true);
  const [filterMonth, setFilterMonth] = useState('');

  const studentId = user?.studentId?._id || user?.studentId;

  useEffect(() => {
    if (!studentId) { setLoading(false); return; }
    attendanceAPI.getByStudent(studentId)
      .then(({ data }) => setData(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [studentId]);

  const filtered = filterMonth
    ? data.attendance.filter(a => a.date.startsWith(filterMonth))
    : data.attendance;

  const months = [...new Set(data.attendance.map(a => a.date.substring(0, 7)))].sort().reverse();

  const pct = parseFloat(data.percentage);

  return (
    <Layout title="My Attendance">
      <div className="space-y-6">
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Days', value: data.total, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Present', value: data.present, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Absent', value: data.absent, color: 'text-red-600', bg: 'bg-red-50' },
            { label: 'Percentage', value: `${data.percentage}%`, color: pct >= 75 ? 'text-green-600' : 'text-red-600', bg: pct >= 75 ? 'bg-green-50' : 'bg-red-50' },
          ].map(({ label, value, color, bg }) => (
            <div key={label} className={`card text-center ${bg}`}>
              <div className={`text-3xl font-bold ${color} mb-1`}>{value}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
            <div
              className={`h-4 rounded-full transition-all duration-1000 ${pct >= 75 ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-red-500 to-rose-500'}`}
              style={{ width: `${pct}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-sm">
            <span className={`font-semibold ${pct >= 75 ? 'text-green-600' : 'text-red-600'}`}>{data.percentage}% Attendance</span>
            <span className="text-gray-400">{pct >= 75 ? '✓ Good standing' : '⚠ Below 75% — attendance is low'}</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                <MdEventNote className="text-indigo-600 text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Attendance Records</h3>
                <p className="text-sm text-gray-500">{filtered.length} records</p>
              </div>
            </div>
            <select value={filterMonth} onChange={e => setFilterMonth(e.target.value)} className="input-field w-auto">
              <option value="">All Months</option>
              {months.map(m => <option key={m} value={m}>{new Date(m + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</option>)}
            </select>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-48">
              <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <MdEventNote className="text-6xl mx-auto mb-3 opacity-30" />
              <p>No attendance records found</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-gray-100">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="table-header">#</th>
                    <th className="table-header">Date</th>
                    <th className="table-header">Day</th>
                    <th className="table-header">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((a, idx) => {
                    const d = new Date(a.date + 'T00:00:00');
                    return (
                      <tr key={a._id} className={`hover:bg-gray-50 transition-colors ${a.status === 'absent' ? 'bg-red-50/30' : ''}`}>
                        <td className="table-cell text-gray-400">{idx + 1}</td>
                        <td className="table-cell font-medium">{a.date}</td>
                        <td className="table-cell text-gray-500">{d.toLocaleDateString('en-US', { weekday: 'long' })}</td>
                        <td className="table-cell">
                          <div className="flex items-center gap-2">
                            {a.status === 'present' ? (
                              <><MdCheckCircle className="text-green-500 text-lg" /><span className="badge-present">Present</span></>
                            ) : (
                              <><MdCancel className="text-red-500 text-lg" /><span className="badge-absent">Absent</span></>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
