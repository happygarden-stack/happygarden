import { useEffect, useState } from 'react';
import { FiBell, FiUsers, FiCalendar } from 'react-icons/fi';
import { apiClient } from '../../utils/api';

export default function Dashboard() {
  const [stats, setStats] = useState({ upcoming: 0, published: 0, upcomingEvents: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiClient.getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-yellow-500/20 bg-[#111] p-6">
          <div className="flex items-center justify-between text-yellow-400">
            <div className="text-sm uppercase tracking-widest">Upcoming Parties</div>
            <FiCalendar size={24} />
          </div>
          <div className="mt-6 text-4xl font-bold">{loading ? '—' : stats.upcoming}</div>
          <p className="mt-3 text-gray-400">Upcoming events scheduled.</p>
        </div>
        <div className="rounded-3xl border border-yellow-500/20 bg-[#111] p-6">
          <div className="flex items-center justify-between text-yellow-400">
            <div className="text-sm uppercase tracking-widest">Published</div>
            <FiBell size={24} />
          </div>
          <div className="mt-6 text-4xl font-bold">{loading ? '—' : stats.published}</div>
          <p className="mt-3 text-gray-400">Active party announcements live now.</p>
        </div>
        <div className="rounded-3xl border border-yellow-500/20 bg-[#111] p-6">
          <div className="flex items-center justify-between text-yellow-400">
            <div className="text-sm uppercase tracking-widest">Total Users</div>
            <FiUsers size={24} />
          </div>
          <div className="mt-6 text-4xl font-bold">—</div>
          <p className="mt-3 text-gray-400">Not wired yet — see note below.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-yellow-500/20 bg-[#111] p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Upcoming Events</h2>
              <p className="text-gray-400">See the next agenda for Happy Garden parties.</p>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {error && <div className="text-red-400 text-sm">{error}</div>}
            {!loading && stats.upcomingEvents.length === 0 && (
              <div className="text-gray-500 text-sm">No upcoming events.</div>
            )}
            {stats.upcomingEvents.map(ev => (
              <div key={ev.id} className="rounded-2xl bg-black/50 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">{ev.title}</h3>
                    <p className="text-sm text-gray-500">{ev.date} • {ev.time}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-sm ${ev.published ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                    {ev.published ? 'Published' : 'Draft'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-yellow-500/20 bg-[#111] p-6">
          <h2 className="text-xl font-semibold">Recent Activity</h2>
          <div className="mt-6 space-y-4">
            <div className="text-gray-500 text-sm">Not implemented — no activity log table exists yet.</div>
          </div>
        </div>
      </div>
    </div>
  );
}