import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  CheckCircle2, 
  XCircle, 
  Clock3, 
  LogOut, 
  Search, 
  Filter, 
  Trash2, 
  RefreshCw,
  Bell
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Booking {
  id: string;
  created_at: string;
  service: string;
  appointment_date: string;
  appointment_time: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  reminder_sent: boolean;
}

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [latestBooking, setLatestBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    checkUser();
    fetchBookings();

    if (!supabase) return;

    const channel = supabase
      .channel('booking-changes')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'bookings' }, (payload) => {
        const newBooking = payload.new as Booking;
        setBookings(prev => [newBooking, ...prev]);
        setLatestBooking(newBooking);
      })
      .subscribe();

    return () => {
      if (supabase && channel) {
        supabase.removeChannel(channel);
      }
    };
  }, []);

  const checkUser = async () => {
    if (!supabase) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/login');
    }
  };

  const fetchBookings = async () => {
    setLoading(true);
    if (!supabase) {
      setError('Supabase not configured.');
      setLoading(false);
      return;
    }

    try {
      const { data, error: dbError } = await supabase
        .from('bookings')
        .select('*')
        .order('appointment_date', { ascending: false });

      if (dbError) throw dbError;
      setBookings(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: 'confirmed' | 'cancelled') => {
    if (!supabase) return;
    try {
      const { error: dbError } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', id);

      if (dbError) throw dbError;
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    } catch (err: any) {
      setError(err.message);
    }
  };

  const deleteBooking = async (id: string) => {
    if (!supabase || !window.confirm('Are you sure you want to delete this booking?')) return;
    try {
      const { error: dbError } = await supabase
        .from('bookings')
        .delete()
        .eq('id', id);

      if (dbError) throw dbError;
      setBookings(prev => prev.filter(b => b.id !== id));
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    navigate('/login');
  };

  const filteredBookings = bookings.filter(b => {
    const matchesFilter = filter === 'all' || b.status === filter;
    const matchesSearch = 
      b.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customer_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customer_phone.includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle2 className="text-green-400" size={18} />;
      case 'cancelled': return <XCircle className="text-red-400" size={18} />;
      default: return <Clock3 className="text-yellow-400" size={18} />;
    }
  };

  return (
    <div className="min-h-screen bg-charcoal text-off-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-serif font-bold text-gold mb-2">Admin Dashboard</h1>
            <p className="text-off-white/40">Manage appointments and customer bookings</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={fetchBookings}
              className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-gold"
              title="Refresh"
            >
              <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 hover:bg-red-500/20 transition-all"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-off-white/30" size={18} />
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl p-1">
            {(['all', 'pending', 'confirmed', 'cancelled'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-1 py-3 rounded-lg text-xs uppercase tracking-widest font-bold transition-all ${
                  filter === f ? 'bg-gold text-charcoal' : 'hover:bg-white/5 text-off-white/60'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-center gap-8 bg-white/5 border border-white/10 rounded-xl px-6 py-4">
            <div className="text-center">
              <div className="text-2xl font-serif font-bold text-gold">{bookings.length}</div>
              <div className="text-[10px] uppercase tracking-widest text-off-white/40">Total</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-serif font-bold text-green-400">
                {bookings.filter(b => b.status === 'confirmed').length}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-off-white/40">Confirmed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-serif font-bold text-yellow-400">
                {bookings.filter(b => b.status === 'pending').length}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-off-white/40">Pending</div>
            </div>
          </div>
        </div>
        {latestBooking && (
          <div className="mb-8 bg-white/[0.02] border border-white/10 rounded-3xl p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <div className="text-xs uppercase tracking-[0.26em] text-off-white/50">Latest booking</div>
                <div className="text-xl font-serif font-bold text-gold">{latestBooking.customer_name}</div>
              </div>
              <div className="rounded-full bg-gold/10 text-gold px-4 py-2 text-xs uppercase tracking-[0.24em] font-semibold">New</div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-off-white/50">Service</div>
                <div className="text-sm text-off-white">{latestBooking.service}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-off-white/50">Appointment</div>
                <div className="text-sm text-off-white">{latestBooking.appointment_date} · {latestBooking.appointment_time}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-off-white/50">Email</div>
                <div className="text-sm text-off-white">{latestBooking.customer_email}</div>
              </div>
            </div>
          </div>
        )}

        {/* Bookings List */}
        {error && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-center">
            {error}
          </div>
        )}

        <div className="grid gap-4">
          <AnimatePresence mode="popLayout">
            {loading ? (
              <div className="text-center py-20">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full mx-auto mb-4"
                />
                <p className="text-off-white/40">Loading bookings...</p>
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="text-center py-20 bg-white/[0.02] border border-white/10 rounded-3xl">
                <Calendar className="mx-auto text-off-white/20 mb-4" size={48} />
                <p className="text-off-white/40 italic">No bookings found matching your criteria.</p>
              </div>
            ) : (
              filteredBookings.map((booking) => (
                <motion.div
                  layout
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 hover:border-gold/30 transition-all group"
                >
                  <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <div className="flex-1 grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                      {/* Customer Info */}
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-gold">
                          <User size={16} />
                          <span className="font-bold">{booking.customer_name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-off-white/40">
                          <Mail size={14} />
                          {booking.customer_email}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-off-white/40">
                          <Phone size={14} />
                          {booking.customer_phone}
                        </div>
                      </div>

                      {/* Appointment Info */}
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-off-white/80">
                          <Calendar size={16} className="text-gold" />
                          <span className="font-medium">{booking.appointment_date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-off-white/80">
                          <Clock size={16} className="text-gold" />
                          <span className="font-medium">{booking.appointment_time}</span>
                        </div>
                        <div className="text-xs text-gold/60 font-bold uppercase tracking-widest">
                          {booking.service}
                        </div>
                      </div>

                      {/* Status & Reminders */}
                      <div className="flex flex-col justify-center gap-2">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(booking.status)}
                          <span className={`text-xs font-bold uppercase tracking-widest ${
                            booking.status === 'confirmed' ? 'text-green-400' : 
                            booking.status === 'cancelled' ? 'text-red-400' : 'text-yellow-400'
                          }`}>
                            {booking.status}
                          </span>
                        </div>
                        {booking.reminder_sent && (
                          <div className="flex items-center gap-2 text-[10px] text-gold/50 uppercase tracking-widest">
                            <Bell size={12} />
                            Reminder Sent
                          </div>
                        )}
                      </div>

                      {/* Created At */}
                      <div className="flex items-center text-[10px] text-off-white/20 uppercase tracking-widest">
                        Booked: {new Date(booking.created_at).toLocaleDateString()}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 w-full lg:w-auto justify-end border-t lg:border-t-0 border-white/5 pt-4 lg:pt-0">
                      {booking.status === 'pending' && (
                        <button
                          onClick={() => updateStatus(booking.id, 'confirmed')}
                          className="flex-1 lg:flex-none px-4 py-2 bg-green-500/10 text-green-400 border border-green-500/20 rounded-lg text-xs font-bold hover:bg-green-500/20 transition-all"
                        >
                          Confirm
                        </button>
                      )}
                      {booking.status !== 'cancelled' && (
                        <button
                          onClick={() => updateStatus(booking.id, 'cancelled')}
                          className="flex-1 lg:flex-none px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg text-xs font-bold hover:bg-red-500/20 transition-all"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        onClick={() => deleteBooking(booking.id)}
                        className="p-2 text-off-white/20 hover:text-red-400 transition-all"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
