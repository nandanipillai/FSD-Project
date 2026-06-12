import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { studentAPI, resultAPI } from '../../services/api';
import { MdAdd, MdEdit, MdDelete, MdAssignment, MdClose, MdSearch } from 'react-icons/md';

const emptyForm = { studentId: '', subject: '', marks: '', examType: 'Mid-Term' };
const subjects = ['Mathematics', 'Science', 'English', 'History', 'Computer Science'];
const examTypes = ['Mid-Term', 'Final', 'Unit Test', 'Annual'];

const gradeColor = (grade) => {
  const map = { 'A+': 'bg-emerald-100 text-emerald-700', 'A': 'bg-green-100 text-green-700', 'B': 'bg-blue-100 text-blue-700', 'C': 'bg-yellow-100 text-yellow-700', 'D': 'bg-orange-100 text-orange-700', 'F': 'bg-red-100 text-red-700' };
  return map[grade] || 'bg-gray-100 text-gray-700';
};

export default function Results() {
  const [results, setResults] = useState([]);
  const [students, setStudents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchAll = async () => {
    try {
      const [resultsRes, studentsRes] = await Promise.all([resultAPI.getAll(), studentAPI.getAll()]);
      setResults(resultsRes.data);
      setFiltered(resultsRes.data);
      setStudents(studentsRes.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchAll(); }, []);

  useEffect(() => {
    let data = results;
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(r => r.studentId?.name?.toLowerCase().includes(q) || r.subject.toLowerCase().includes(q));
    }
    if (filterSubject) data = data.filter(r => r.subject === filterSubject);
    setFiltered(data);
  }, [search, filterSubject, results]);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setError(''); setShowModal(true); };
  const openEdit = (r) => {
    setForm({ studentId: r.studentId?._id || '', subject: r.subject, marks: r.marks, examType: r.examType });
    setEditId(r._id); setError(''); setShowModal(true);
  };
  const closeModal = () => { setShowModal(false); setEditId(null); setError(''); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true); setError('');
    try {
      if (editId) await resultAPI.update(editId, form);
      else await resultAPI.create(form);
      await fetchAll();
      closeModal();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this result?')) return;
    try { await resultAPI.delete(id); await fetchAll(); }
    catch (err) { alert('Delete failed'); }
  };

  const avgMarks = results.length ? (results.reduce((s, r) => s + r.marks, 0) / results.length).toFixed(1) : 0;
  const topScorers = results.filter(r => r.marks >= 90).length;

  return (
    <Layout title="Results Management">
      <div className="space-y-6">
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Results', value: results.length, color: 'indigo' },
            { label: 'Average Marks', value: `${avgMarks}%`, color: 'blue' },
            { label: 'Top Scorers (A+)', value: topScorers, color: 'green' },
            { label: 'Subjects', value: subjects.length, color: 'purple' },
          ].map(({ label, value, color }) => (
            <div key={label} className="card text-center">
              <div className={`text-3xl font-bold text-${color}-600 mb-1`}>{value}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <MdAssignment className="text-orange-600 text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Academic Results</h3>
                <p className="text-sm text-gray-500">{filtered.length} records</p>
              </div>
            </div>
            <div className="flex gap-3 flex-wrap">
              <div className="relative">
                <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9 w-44" />
              </div>
              <select value={filterSubject} onChange={e => setFilterSubject(e.target.value)} className="input-field w-auto">
                <option value="">All Subjects</option>
                {subjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <button onClick={openAdd} className="btn-primary flex items-center gap-2">
                <MdAdd /> Add Result
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-48">
              <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-gray-100">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="table-header">#</th>
                    <th className="table-header">Student</th>
                    <th className="table-header">Subject</th>
                    <th className="table-header">Marks</th>
                    <th className="table-header">Grade</th>
                    <th className="table-header">Exam</th>
                    <th className="table-header">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((r, idx) => (
                    <tr key={r._id} className="hover:bg-gray-50 transition-colors">
                      <td className="table-cell text-gray-400">{idx + 1}</td>
                      <td className="table-cell">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-sm">
                            {r.studentId?.name?.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">{r.studentId?.name}</p>
                            <p className="text-xs text-gray-400">{r.studentId?.rollNo}</p>
                          </div>
                        </div>
                      </td>
                      <td className="table-cell text-gray-600">{r.subject}</td>
                      <td className="table-cell">
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${r.marks}%` }}></div>
                          </div>
                          <span className="font-bold text-gray-800">{r.marks}</span>
                        </div>
                      </td>
                      <td className="table-cell">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${gradeColor(r.grade)}`}>{r.grade}</span>
                      </td>
                      <td className="table-cell text-gray-500 text-sm">{r.examType}</td>
                      <td className="table-cell">
                        <div className="flex gap-1">
                          <button onClick={() => openEdit(r)} className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg"><MdEdit /></button>
                          <button onClick={() => handleDelete(r._id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><MdDelete /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-800">{editId ? 'Edit Result' : 'Add Result'}</h3>
              <button onClick={closeModal} className="p-2 hover:bg-gray-100 rounded-lg"><MdClose className="text-gray-500" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{error}</div>}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Student *</label>
                <select value={form.studentId} onChange={e => setForm({...form, studentId: e.target.value})} className="input-field" required>
                  <option value="">Select Student</option>
                  {students.map(s => <option key={s._id} value={s._id}>{s.name} ({s.rollNo})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject *</label>
                <select value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} className="input-field" required>
                  <option value="">Select Subject</option>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Marks (0-100) *</label>
                  <input type="number" min="0" max="100" value={form.marks} onChange={e => setForm({...form, marks: e.target.value})} className="input-field" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Exam Type</label>
                  <select value={form.examType} onChange={e => setForm({...form, examType: e.target.value})} className="input-field">
                    {examTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={submitting} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  {submitting && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                  {editId ? 'Update' : 'Add Result'}
                </button>
                <button type="button" onClick={closeModal} className="btn-secondary flex-1">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
