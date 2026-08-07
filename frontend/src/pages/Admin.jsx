import { Link, Outlet, useLocation } from 'react-router-dom';
import { FiLayout, FiCalendar, FiUsers, FiSettings, FiLogOut, FiBell, FiMessageSquare } from 'react-icons/fi';

export default function Admin() {
  const location = useLocation();
  const user = (() => {
    try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
  })();

  const menu = [
    { name: 'Dashboard', icon: FiLayout, path: '/admin' },
    { name: 'Manage Parties', icon: FiCalendar, path: '/admin/parties' },
    { name: 'Manage Popups', icon: FiMessageSquare, path: '/admin/popups' },
    { name: 'Users', icon: FiUsers, path: '/admin/users' },
    { name: 'Settings', icon: FiSettings, path: '/admin/settings' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-[#0c0c0c] flex">
      {/* Sidebar */}
      <aside className="w-72 bg-black border-r border-yellow-500/20 relative">
        <div className="h-20 flex items-center justify-center border-b border-yellow-500/20">
          <h1 className="text-2xl font-bold text-yellow-400">Happy Garden</h1>
        </div>

        <div className="px-6 py-8">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Administrator</p>
            <h2 className="mt-3 text-lg font-semibold text-white">{user?.full_name || user?.email || 'Admin'}</h2>
          </div>

          <nav className="space-y-2">
            {menu.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${
                    isActive
                      ? 'bg-yellow-500 text-black font-bold shadow-lg shadow-yellow-500/30'
                      : 'text-gray-300 hover:bg-yellow-500/10 hover:text-yellow-400'
                  }`}
                >
                  <Icon size={20} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="absolute bottom-8 left-4 right-4">
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 transition rounded-xl py-3 font-semibold text-white">
            <FiLogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1">
        <header className="h-20 border-b border-yellow-500/20 bg-[#111] flex justify-between items-center px-10">
          <div>
            <h2 className="text-3xl text-white font-bold">Admin Dashboard</h2>
            <p className="text-gray-400">Welcome back to your admin control panel.</p>
          </div>

          <button className="relative">
            <FiBell className="text-yellow-400" size={20} />
            <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-red-500 text-xs flex items-center justify-center">2</span>
          </button>
        </header>

        <div className="p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
