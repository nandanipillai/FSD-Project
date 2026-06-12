import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { teacherAPI } from '../../services/api';
import { MdAdd, MdEdit, MdDelete, MdSearch, MdClose, MdSchool } from 'react-icons/md';

const emptyForm = { name: '', subject: '', email: '', phone: '', qualification: '' };
const subjects = ['Mathematics', 'Science', 'English', 'History', 'Computer Science', 'Physics', 'Chemistry', 'Biology', 'Geography', 'Economics'];

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchTeachers = async () => {
    try {
      const { data } = await teacherAPI.getAll();
      setTeachers(data);
      setFiltered(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTeachers(); }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(teachers.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.subject.toLowerCase().includes(q) ||
      t.email.toLowerCase().includes(q)
    ));
  }, [search, teachers]);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setError(''); setShowModal(true); };
  const openEdit = (t) => { setForm(t); setEditId(t._id); setError(''); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditId(null); setError(''); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      if (editId) await teacherAPI.update(editId, form);
      else await teacherAPI.create(form);
      await fetchTeachers();
      closeModal();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this teacher?')) return;
    try {
      await teacherAPI.delete(id);
      await fetchTeachers();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const subjectColors = {
    'Mathematics': 'bg-blue-100 text-blue-700',
    'Science': 'bg-green-100 text-green-700',
    'English': 'bg-purple-100 text-purple-700',
    'History': 'bg-amber-100 text-amber-700',
    'Computer Science': 'bg-indigo-100 text-indigo-700',
  };

  return (
    <Layout title="Teacher Management">
      <div className="space-y-6">
        <div className="card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <MdSchool className="text-purple-600 text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Teaching Staff</h3>
                <p className="text-sm text-gray-500">{filtered.length} teachers</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search teachers..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-9 w-56" />
              </div>
              <button onClick={openAdd} className="btn-primary flex items-center gap-2">
                <MdAdd className="text-lg" /> Add Teacher
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading ? (
            <div className="col-span-3 flex items-center justify-center h-48">
              <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="col-span-3 text-center py-16 text-gray-400">
              <MdSchool className="text-6xl mx-auto mb-3 opacity-30" />
              <p>No teachers found</p>
            </div>
          ) : filtered.map((t) => (
            <div key={t._id} className="card hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{t.name}</h4>
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${subjectColors[t.subject] || 'bg-gray-100 text-gray-700'}`}>
                      {t.subject}
                    </span>
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(t)} className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg"><MdEdit /></button>
                  <button onClick={() => handleDelete(t._id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><MdDelete /></button>
                </div>
              </div>
              <div className="space-y-1.5 text-sm text-gray-500">
                <p>✉ {t.email}</p>
                {t.phone && <p>📞 {t.phone}</p>}
                {t.qualification && <p>🎓 {t.qualification}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-800">{editId ? 'Edit Teacher' : 'Add New Teacher'}</h3>
              <button onClick={closeModal} className="p-2 hover:bg-gray-100 rounded-lg"><MdClose className="text-gray-500" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{error}</div>}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject *</label>
                <select value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} className="input-field" required>
                  <option value="">Select Subject</option>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email *</label>
                <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-field" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone</label>
                  <input type="text" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Qualification</label>
                  <input type="text" value={form.qualification} onChange={e => setForm({...form, qualification: e.target.value})} className="input-field" />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={submitting} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  {submitting && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                  {editId ? 'Update' : 'Add Teacher'}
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
