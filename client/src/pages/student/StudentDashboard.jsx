import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import { useAuth } from '../../context/AuthContext';
import { attendanceAPI, resultAPI } from '../../services/api';
import { MdEventNote, MdAssignment, MdSchool, MdTrendingUp } from 'react-icons/md';
import { RadialBarChart, RadialBar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';

const gradeColor = (grade) => {
  const map = { 'A+': '#10b981', 'A': '#22c55e', 'B': '#3b82f6', 'C': '#f59e0b', 'D': '#f97316', 'F': '#ef4444' };
  return map[grade] || '#6366f1';
};

export default function StudentDashboard() {
  const { user } = useAuth();
  const [attData, setAttData] = useState({ percentage: 0, total: 0, present: 0, absent: 0 });
  const [resultsData, setResultsData] = useState({ results: [], total: 0, avgMarks: 0 });
  const [loading, setLoading] = useState(true);

  const studentId = user?.studentId?._id || user?.studentId;

  useEffect(() => {
    if (!studentId) { setLoading(false); return; }
    const fetch = async () => {
      try {
        const [attRes, resRes] = await Promise.all([
          attendanceAPI.getByStudent(studentId),
          resultAPI.getByStudent(studentId)
        ]);
        setAttData(attRes.data);
        setResultsData(resRes.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
  }, [studentId]);

  const latestResult = resultsData.results?.[0];

  const chartData = [{ name: 'Attendance', value: parseFloat(attData.percentage), fill: '#6366f1' }];

  if (loading) return (
    <Layout title="My Dashboard">
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    </Layout>
  );

  return (
    <Layout title="My Dashboard">
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-blue-700 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl font-bold">
              {user?.name?.charAt(0)}
            </div>
            <div>
              <p className="text-indigo-300 text-sm mb-1">Welcome back,</p>
              <h2 className="text-2xl font-bold">{user?.name}</h2>
              <p className="text-indigo-200 text-sm mt-1">
                {user?.studentId?.class && `Class ${user.studentId.class} • `}
                {user?.studentId?.rollNo && `Roll No: ${user.studentId.rollNo}`}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <StatCard title="Attendance %" value={`${attData.percentage}%`} icon={MdEventNote} color="indigo" subtitle={`${attData.present} present / ${attData.absent} absent`} />
          <StatCard title="Latest Result" value={latestResult ? `${latestResult.marks}/100` : 'N/A'} icon={MdAssignment} color="green" subtitle={latestResult?.subject || 'No results yet'} />
          <StatCard title="Total Subjects" value={resultsData.total} icon={MdSchool} color="purple" subtitle={`Avg: ${resultsData.avgMarks}%`} />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <MdEventNote className="text-indigo-600 text-xl" />
              <h3 className="font-bold text-gray-800 text-lg">Attendance Overview</h3>
            </div>
            <div className="flex items-center gap-6">
              <div className="relative">
                <ResponsiveContainer width={140} height={140}>
                  <RadialBarChart cx={70} cy={70} innerRadius={45} outerRadius={65} data={chartData} startAngle={90} endAngle={-270}>
                    <RadialBar dataKey="value" cornerRadius={10} background={{ fill: '#f3f4f6' }} />
                  </RadialBarChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-indigo-600">{attData.percentage}%</div>
                    <div className="text-xs text-gray-400">Attendance</div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <div>
                    <div className="text-sm font-semibold text-gray-700">Present</div>
                    <div className="text-2xl font-bold text-green-600">{attData.present}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div>
                    <div className="text-sm font-semibold text-gray-700">Absent</div>
                    <div className="text-2xl font-bold text-red-600">{attData.absent}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                  <div>
                    <div className="text-sm font-semibold text-gray-700">Total Days</div>
                    <div className="text-2xl font-bold text-indigo-600">{attData.total}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <MdTrendingUp className="text-purple-600 text-xl" />
              <h3 className="font-bold text-gray-800 text-lg">Subject-wise Performance</h3>
            </div>
            {resultsData.results.length > 0 ? (
              <ResponsiveContainer width="100%" height={175}>
                <BarChart data={resultsData.results.map(r => ({ subject: r.subject.substring(0, 6), marks: r.marks }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="subject" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="marks" radius={[4, 4, 0, 0]}>
                    {resultsData.results.map((r, i) => (
                      <Cell key={i} fill={gradeColor(r.grade)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-40 text-gray-400">No results published yet</div>
            )}
          </div>
        </div>

        <div className="card">
          <h3 className="font-bold text-gray-800 text-lg mb-4">Recent Exam Results</h3>
          {resultsData.results.length === 0 ? (
            <div className="text-center py-8 text-gray-400">No results available yet</div>
          ) : (
            <div className="space-y-3">
              {resultsData.results.slice(0, 5).map(r => (
                <div key={r._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-indigo-50/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: gradeColor(r.grade) }}>
                      {r.grade}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{r.subject}</p>
                      <p className="text-xs text-gray-400">{r.examType}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-800">{r.marks}<span className="text-sm text-gray-400">/100</span></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
