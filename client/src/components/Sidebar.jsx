import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  MdDashboard, MdPeople, MdSchool, MdEventNote,
  MdAssignment, MdLogout, MdInfo, MdMenuBook
} from 'react-icons/md';

const adminLinks = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: MdDashboard },
  { to: '/admin/students', label: 'Students', icon: MdPeople },
  { to: '/admin/teachers', label: 'Teachers', icon: MdSchool },
  { to: '/admin/attendance', label: 'Attendance', icon: MdEventNote },
  { to: '/admin/results', label: 'Results', icon: MdAssignment },
  { to: '/about', label: 'About School', icon: MdInfo },
];

const studentLinks = [
  { to: '/student/dashboard', label: 'Dashboard', icon: MdDashboard },
  { to: '/student/attendance', label: 'My Attendance', icon: MdEventNote },
  { to: '/student/results', label: 'My Results', icon: MdAssignment },
  { to: '/about', label: 'About School', icon: MdInfo },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = user?.role === 'admin' ? adminLinks : studentLinks;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-indigo-900 to-indigo-800 flex flex-col fixed left-0 top-0 z-40 shadow-2xl">
      <div className="p-6 border-b border-indigo-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
            <MdMenuBook className="text-white text-xl" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">EduManage</h1>
            <p className="text-indigo-300 text-xs">School Management</p>
          </div>
        </div>
      </div>

      <div className="p-4 border-b border-indigo-700">
        <div className="flex items-center gap-3 px-2">
          <div className="w-9 h-9 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-indigo-300 text-xs capitalize">{user?.role}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon className="text-lg flex-shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-indigo-700">
        <button
          onClick={handleLogout}
          className="sidebar-link w-full text-red-300 hover:bg-red-500 hover:text-white"
        >
          <MdLogout className="text-lg" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
