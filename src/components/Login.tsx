import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { motion } from 'motion/react';
import { Mail, Lock, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const getAuthErrorMessage = (message: string) => {
  if (/api.*key|invalid.*key|invalid.*api|missing.*key/i.test(message)) {
    return 'Supabase API key is invalid or missing. Please check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.';
  }
  return message;
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!supabase) {
      setError('Supabase not configured.');
      setLoading(false);
      return;
    }

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(getAuthErrorMessage(authError.message));
      setLoading(false);
    } else {
      navigate('/admin');
    }
  };

  return (
    <div className="min-h-screen bg-charcoal flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-xl"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif font-bold text-gold mb-2">Admin Login</h2>
          <p className="text-off-white/40 text-sm">Access the Ekol Protez management panel</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
              required
            />
          </div>

          {error && (
            <div className="space-y-3">
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs text-center">
                {error}
              </div>
              <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-[11px] text-off-white/70">
                Need help? Add your Supabase credentials to <span className="font-semibold text-off-white">.env</span> in the project root with <span className="font-semibold text-gold">VITE_SUPABASE_URL</span> and <span className="font-semibold text-gold">VITE_SUPABASE_ANON_KEY</span>.
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gold text-charcoal rounded-xl font-bold uppercase tracking-widest hover:bg-gold-light transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? 'Logging in...' : (
              <>
                <LogIn size={18} />
                Sign In
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
