import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import { resultAPI } from '../../services/api';
import { MdAssignment, MdStar } from 'react-icons/md';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

const gradeConfig = {
  'A+': { color: 'text-emerald-700', bg: 'bg-emerald-100', bar: 'bg-emerald-500' },
  'A':  { color: 'text-green-700', bg: 'bg-green-100', bar: 'bg-green-500' },
  'B':  { color: 'text-blue-700', bg: 'bg-blue-100', bar: 'bg-blue-500' },
  'C':  { color: 'text-yellow-700', bg: 'bg-yellow-100', bar: 'bg-yellow-500' },
  'D':  { color: 'text-orange-700', bg: 'bg-orange-100', bar: 'bg-orange-500' },
  'F':  { color: 'text-red-700', bg: 'bg-red-100', bar: 'bg-red-500' },
};

export default function StudentResults() {
  const { user } = useAuth();
  const [data, setData] = useState({ results: [], total: 0, avgMarks: 0 });
  const [loading, setLoading] = useState(true);
  const [filterExam, setFilterExam] = useState('');

  const studentId = user?.studentId?._id || user?.studentId;

  useEffect(() => {
    if (!studentId) { setLoading(false); return; }
    resultAPI.getByStudent(studentId)
      .then(({ data }) => setData(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [studentId]);

  const examTypes = [...new Set(data.results.map(r => r.examType))];
  const filtered = filterExam ? data.results.filter(r => r.examType === filterExam) : data.results;
  const radarData = data.results.map(r => ({ subject: r.subject, marks: r.marks, fullMark: 100 }));

  const best = data.results.reduce((a, b) => a.marks > b.marks ? a : b, {});
  const worst = data.results.reduce((a, b) => a.marks < b.marks ? a : b, {});

  return (
    <Layout title="My Results">
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="card text-center bg-indigo-50">
            <div className="text-3xl font-bold text-indigo-600 mb-1">{data.total}</div>
            <div className="text-sm text-gray-500">Total Subjects</div>
          </div>
          <div className="card text-center bg-green-50">
            <div className="text-3xl font-bold text-green-600 mb-1">{data.avgMarks}%</div>
            <div className="text-sm text-gray-500">Average Marks</div>
          </div>
          <div className="card text-center bg-purple-50">
            <div className="text-3xl font-bold text-purple-600 mb-1">
              {data.results.length > 0 ? (data.results.filter(r => ['A+', 'A'].includes(r.grade)).length) : 0}
            </div>
            <div className="text-sm text-gray-500">Distinctions</div>
          </div>
        </div>

        {data.results.length > 2 && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="card lg:col-span-2">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><MdStar className="text-indigo-600" /> Performance Radar</h3>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                  <Radar name="Marks" dataKey="marks" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              {best.marks && (
                <div className="card bg-green-50 border-green-100">
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wider mb-2">Best Subject</p>
                  <p className="font-bold text-gray-800">{best.subject}</p>
                  <p className="text-3xl font-bold text-green-600">{best.marks}<span className="text-base text-gray-400">/100</span></p>
                </div>
              )}
              {worst.marks && (
                <div className="card bg-red-50 border-red-100">
                  <p className="text-xs font-semibold text-red-600 uppercase tracking-wider mb-2">Needs Improvement</p>
                  <p className="font-bold text-gray-800">{worst.subject}</p>
                  <p className="text-3xl font-bold text-red-600">{worst.marks}<span className="text-base text-gray-400">/100</span></p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <MdAssignment className="text-orange-600 text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Detailed Results</h3>
                <p className="text-sm text-gray-500">{filtered.length} subjects</p>
              </div>
            </div>
            <select value={filterExam} onChange={e => setFilterExam(e.target.value)} className="input-field w-auto">
              <option value="">All Exams</option>
              {examTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-48">
              <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <MdAssignment className="text-6xl mx-auto mb-3 opacity-30" />
              <p>No results published yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map(r => {
                const cfg = gradeConfig[r.grade] || gradeConfig['C'];
                return (
                  <div key={r._id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-bold text-xl ${cfg.bg} ${cfg.color} flex-shrink-0`}>
                      {r.grade}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-gray-800">{r.subject}</p>
                        <p className="text-lg font-bold text-gray-800">{r.marks}<span className="text-sm text-gray-400 font-normal">/100</span></p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-gray-100 rounded-full h-2">
                          <div className={`h-2 rounded-full ${cfg.bar} transition-all duration-700`} style={{ width: `${r.marks}%` }}></div>
                        </div>
                        <span className="text-xs text-gray-400 flex-shrink-0">{r.examType}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
