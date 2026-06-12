import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import { studentAPI, teacherAPI, attendanceAPI, resultAPI } from '../../services/api';
import { IMAGES } from '../../assets/images/images';
import { MdPeople, MdSchool, MdEventNote, MdAssignment, MdTrendingUp } from 'react-icons/md';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line
} from 'recharts';

const COLORS = ['#6366f1', '#ef4444', '#10b981', '#f59e0b'];

export default function AdminDashboard() {
  const [stats, setStats] = useState({ students: 0, teachers: 0, attendance: 0, results: 0 });
  const [attendanceData, setAttendanceData] = useState([]);
  const [performanceData, setPerformanceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recentStudents, setRecentStudents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentsRes, teachersRes, attRes, resultsRes] = await Promise.all([
          studentAPI.getAll(),
          teacherAPI.getAll(),
          attendanceAPI.getAll(),
          resultAPI.getAll(),
        ]);

        const students = studentsRes.data;
        const attendance = attRes.data;
        const results = resultsRes.data;

        setStats({
          students: students.length,
          teachers: teachersRes.data.length,
          attendance: attendance.length,
          results: results.length,
        });

        setRecentStudents(students.slice(0, 5));

        const presentCount = attendance.filter(a => a.status === 'present').length;
        const absentCount = attendance.filter(a => a.status === 'absent').length;
        setAttendanceData([
          { name: 'Present', value: presentCount },
          { name: 'Absent', value: absentCount },
        ]);

        const subjectMap = {};
        results.forEach(r => {
          if (!subjectMap[r.subject]) subjectMap[r.subject] = { total: 0, count: 0 };
          subjectMap[r.subject].total += r.marks;
          subjectMap[r.subject].count += 1;
        });
        setPerformanceData(
          Object.entries(subjectMap).map(([subject, data]) => ({
            subject: subject.length > 8 ? subject.substring(0, 8) + '..' : subject,
            avg: parseFloat((data.total / data.count).toFixed(1)),
          }))
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <Layout title="Dashboard">
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    </Layout>
  );

  return (
    <Layout title="Dashboard">
      <div className="space-y-6">
        <div className="relative rounded-2xl overflow-hidden shadow-sm h-44">
          <img src={IMAGES.dashboardBanner} alt="Banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 to-indigo-700/50 flex items-center px-8">
            <div className="text-white">
              <p className="text-indigo-300 text-sm font-medium mb-1">Welcome back, Admin</p>
              <h2 className="text-3xl font-bold mb-1">EduManage Dashboard</h2>
              <p className="text-indigo-200">Here's what's happening in your school today.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard title="Total Students" value={stats.students} icon={MdPeople} color="indigo" subtitle="Active enrollments" trend="This semester" />
          <StatCard title="Total Teachers" value={stats.teachers} icon={MdSchool} color="purple" subtitle="Teaching staff" />
          <StatCard title="Attendance Records" value={stats.attendance} icon={MdEventNote} color="green" subtitle="All-time records" />
          <StatCard title="Results Published" value={stats.results} icon={MdAssignment} color="orange" subtitle="Across all subjects" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="card lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <MdTrendingUp className="text-indigo-600 text-xl" />
              <h3 className="text-lg font-bold text-gray-800">Subject-wise Performance</h3>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={performanceData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="subject" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => [`${v}%`, 'Avg Marks']} />
                <Bar dataKey="avg" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <h3 className="text-lg font-bold text-gray-800 mb-6">Attendance Overview</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={attendanceData} cx="50%" cy="50%" outerRadius={75} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                  {attendanceData.map((_, i) => <Cell key={i} fill={i === 0 ? '#10b981' : '#ef4444'} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-2">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div><span className="text-xs text-gray-600">Present</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><span className="text-xs text-gray-600">Absent</span></div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Students</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 rounded-lg">
                  <th className="table-header rounded-l-lg">Name</th>
                  <th className="table-header">Roll No</th>
                  <th className="table-header">Class</th>
                  <th className="table-header rounded-r-lg">Email</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentStudents.map(s => (
                  <tr key={s._id} className="hover:bg-gray-50 transition-colors">
                    <td className="table-cell">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-sm">
                          {s.name.charAt(0)}
                        </div>
                        <span className="font-medium">{s.name}</span>
                      </div>
                    </td>
                    <td className="table-cell text-gray-500">{s.rollNo}</td>
                    <td className="table-cell">
                      <span className="bg-indigo-50 text-indigo-700 text-xs font-medium px-2.5 py-1 rounded-full">{s.class}</span>
                    </td>
                    <td className="table-cell text-gray-500">{s.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}
