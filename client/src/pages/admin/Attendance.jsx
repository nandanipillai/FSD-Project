import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { studentAPI, attendanceAPI } from '../../services/api';
import { MdEventNote, MdSave, MdCalendarToday, MdDelete } from 'react-icons/md';

export default function Attendance() {
  const [students, setStudents] = useState([]);
  const [records, setRecords] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceMap, setAttendanceMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('mark');

  useEffect(() => {
    const fetchStudents = async () => {
      const { data } = await studentAPI.getAll();
      setStudents(data);
      const map = {};
      data.forEach(s => { map[s._id] = 'present'; });
      setAttendanceMap(map);
      setLoading(false);
    };
    fetchStudents();
  }, []);

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const { data } = await attendanceAPI.getAll();
        setRecords(data);
      } catch (err) { console.error(err); }
    };
    fetchRecords();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      const recordsArr = Object.entries(attendanceMap).map(([studentId, status]) => ({ studentId, status }));
      await attendanceAPI.markBulk({ date, records: recordsArr });
      setMessage('Attendance saved successfully!');
      const { data } = await attendanceAPI.getAll();
      setRecords(data);
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Error saving attendance');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await attendanceAPI.delete(id);
      setRecords(prev => prev.filter(r => r._id !== id));
    } catch (err) { console.error(err); }
  };

  const todayRecords = records.filter(r => r.date === date);
  const totalPresent = records.filter(r => r.status === 'present').length;
  const totalAbsent = records.filter(r => r.status === 'absent').length;

  return (
    <Layout title="Attendance Management">
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total Records', value: records.length, color: 'indigo' },
            { label: 'Total Present', value: totalPresent, color: 'green' },
            { label: 'Total Absent', value: totalAbsent, color: 'red' },
          ].map(({ label, value, color }) => (
            <div key={label} className="card text-center">
              <div className={`text-3xl font-bold text-${color}-600 mb-1`}>{value}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit mb-6">
            <button onClick={() => setActiveTab('mark')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'mark' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}>
              Mark Attendance
            </button>
            <button onClick={() => setActiveTab('view')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'view' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}>
              View Records
            </button>
          </div>

          {activeTab === 'mark' && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <MdCalendarToday className="text-indigo-600 text-xl" />
                  <label className="text-sm font-semibold text-gray-700">Select Date:</label>
                </div>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} className="input-field w-auto" max={new Date().toISOString().split('T')[0]} />
                {message && (
                  <span className={`text-sm font-medium ${message.includes('Error') ? 'text-red-600' : 'text-green-600'}`}>{message}</span>
                )}
              </div>

              {loading ? (
                <div className="flex items-center justify-center h-32">
                  <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-sm text-gray-500">Mark attendance for <span className="font-semibold text-indigo-600">{students.length} students</span></p>
                    <div className="flex gap-3">
                      <button onClick={() => setAttendanceMap(prev => { const m = {...prev}; students.forEach(s => m[s._id] = 'present'); return m; })} className="text-sm text-green-600 hover:text-green-700 font-medium">Mark All Present</button>
                      <button onClick={() => setAttendanceMap(prev => { const m = {...prev}; students.forEach(s => m[s._id] = 'absent'); return m; })} className="text-sm text-red-600 hover:text-red-700 font-medium">Mark All Absent</button>
                    </div>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-gray-100">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="table-header">#</th>
                          <th className="table-header">Student</th>
                          <th className="table-header">Roll No</th>
                          <th className="table-header">Class</th>
                          <th className="table-header">Present</th>
                          <th className="table-header">Absent</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {students.map((s, idx) => (
                          <tr key={s._id} className="hover:bg-gray-50">
                            <td className="table-cell text-gray-400">{idx + 1}</td>
                            <td className="table-cell font-medium">{s.name}</td>
                            <td className="table-cell text-gray-500">{s.rollNo}</td>
                            <td className="table-cell"><span className="bg-indigo-50 text-indigo-700 text-xs font-medium px-2 py-0.5 rounded-full">{s.class}</span></td>
                            <td className="table-cell">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name={s._id} value="present" checked={attendanceMap[s._id] === 'present'} onChange={() => setAttendanceMap({...attendanceMap, [s._id]: 'present'})} className="w-4 h-4 text-green-600 accent-green-600" />
                                <span className="text-sm text-green-700 font-medium">Present</span>
                              </label>
                            </td>
                            <td className="table-cell">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name={s._id} value="absent" checked={attendanceMap[s._id] === 'absent'} onChange={() => setAttendanceMap({...attendanceMap, [s._id]: 'absent'})} className="w-4 h-4 text-red-600 accent-red-600" />
                                <span className="text-sm text-red-700 font-medium">Absent</span>
                              </label>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2 px-6">
                      {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <MdSave className="text-lg" />}
                      Save Attendance
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'view' && (
            <div className="overflow-x-auto rounded-xl border border-gray-100">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="table-header">Student</th>
                    <th className="table-header">Date</th>
                    <th className="table-header">Status</th>
                    <th className="table-header">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {records.slice(0, 50).map(r => (
                    <tr key={r._id} className="hover:bg-gray-50">
                      <td className="table-cell font-medium">{r.studentId?.name || 'N/A'}</td>
                      <td className="table-cell text-gray-500">{r.date}</td>
                      <td className="table-cell">
                        <span className={r.status === 'present' ? 'badge-present' : 'badge-absent'}>
                          {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                        </span>
                      </td>
                      <td className="table-cell">
                        <button onClick={() => handleDelete(r._id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><MdDelete /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
