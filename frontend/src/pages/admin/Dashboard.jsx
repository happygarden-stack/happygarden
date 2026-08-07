import { useEffect, useState } from 'react';
import { FiBell, FiUsers, FiCalendar } from 'react-icons/fi';
import { apiClient } from '../../utils/api';

export default function Dashboard() {
  const [stats, setStats] = useState({ upcoming: 0, published: 0, upcomingEvents: [], reservationsCount: 0, reservations: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- standard fetch-on-mount pattern
    load();
  }, []);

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
            <div className="text-sm uppercase tracking-widest">Total Reservations</div>
            <FiUsers size={24} />
          </div>
          <div className="mt-6 text-4xl font-bold">{loading ? '—' : stats.reservationsCount || 0}</div>
          <p className="mt-3 text-gray-400">Total guest bookings received.</p>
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
          <h2 className="text-xl font-semibold">Recent Reservations</h2>
          <p className="text-gray-400 mb-6">List of recent guest bookings for parties.</p>
          <div className="mt-6 space-y-4 overflow-y-auto max-h-[400px] pr-2">
            {loading ? (
              <div className="text-gray-500 text-sm">Loading reservations...</div>
            ) : !stats.reservations || stats.reservations.length === 0 ? (
              <div className="text-gray-500 text-sm">No reservations made yet.</div>
            ) : (
              stats.reservations.map(res => (
                <div key={res.id} className="rounded-2xl bg-black/50 p-4 border border-yellow-500/5">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3 className="font-semibold text-yellow-400">{res.name}</h3>
                      <p className="text-sm text-gray-300 mt-1">📧 {res.email}</p>
                      {res.phone && <p className="text-sm text-gray-300">📞 {res.phone}</p>}
                      <p className="text-sm text-gray-400 mt-2 font-medium">
                        Party: <span className="text-white">{res.party_title}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-xs font-bold">
                        👥 {res.guests} {res.guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                      <p className="text-[10px] text-gray-500 mt-2">
                        {new Date(res.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}