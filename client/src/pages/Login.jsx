import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { IMAGES } from '../assets/images/images';
import { MdSchool, MdEmail, MdLock, MdLogin } from 'react-icons/md';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    if (role === 'admin') { setEmail('admin@school.com'); setPassword('password123'); }
    else { setEmail('student@school.com'); setPassword('password123'); }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-3/5 relative overflow-hidden">
        <img src={IMAGES.loginBg} alt="School" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 to-blue-900/60 flex flex-col justify-center items-center text-white p-12">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-6 shadow-2xl">
            <MdSchool className="text-white text-4xl" />
          </div>
          <h1 className="text-5xl font-bold mb-4 text-center leading-tight">EduManage</h1>
          <p className="text-xl text-indigo-200 text-center max-w-md mb-8">
            Smart School Management System for the Modern Era
          </p>
          <div className="grid grid-cols-3 gap-6 mt-4 w-full max-w-sm">
            {[['500+', 'Students'], ['50+', 'Teachers'], ['10+', 'Years']].map(([num, label]) => (
              <div key={label} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                <div className="text-2xl font-bold">{num}</div>
                <div className="text-indigo-300 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full lg:w-2/5 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg lg:hidden">
              <MdSchool className="text-white text-3xl" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h2>
            <p className="text-gray-500">Sign in to your school portal</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm flex items-center gap-2">
              <span className="text-red-500">⚠</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="input-field pl-10"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <MdLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input-field pl-10"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-base"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <><MdLogin className="text-lg" /> Sign In</>
              )}
            </button>
          </form>

          <div className="mt-8">
            <p className="text-center text-xs text-gray-400 mb-3 font-medium uppercase tracking-wider">Demo Accounts</p>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => fillDemo('admin')} className="btn-secondary text-sm py-2.5 flex flex-col items-center gap-1">
                <span className="font-semibold text-indigo-600">Admin</span>
                <span className="text-xs text-gray-400">admin@school.com</span>
              </button>
              <button onClick={() => fillDemo('student')} className="btn-secondary text-sm py-2.5 flex flex-col items-center gap-1">
                <span className="font-semibold text-indigo-600">Student</span>
                <span className="text-xs text-gray-400">student@school.com</span>
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-gray-400 mt-8">
            © 2024 EduManage School Management System
          </p>
        </div>
      </div>
    </div>
  );
}
