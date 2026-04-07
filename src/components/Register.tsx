import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, UserPlus, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { authClient, isCloudbaseConfigured, cloudbaseConfigError } from '../lib/cloudbase';

const getAuthErrorMessage = (message: string) => {
  if (/api.*key|invalid.*key|invalid.*api|missing.*key/i.test(message)) {
    return 'CloudBase auth is not configured correctly. Please set VITE_TCB_ENV_ID in .env.';
  }
  if (/INVALID_ENV|env check invalid|Param Invalid/i.test(message)) {
    return 'Invalid Tencent CloudBase environment ID. Verify VITE_TCB_ENV_ID in your .env file and confirm the environment exists in CloudBase.';
  }
  if (/already exists|duplicate|email/i.test(message)) {
    return 'This email is already registered. Please sign in instead.';
  }
  if (/weak|password|too short/i.test(message)) {
    return 'Password is too weak. Please use at least 8 characters with numbers and letters.';
  }
  return message;
};

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const isConfigured = isCloudbaseConfigured;
  const configMessage = cloudbaseConfigError || 'CloudBase auth is not configured. Please set VITE_TCB_ENV_ID in .env.';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const normalizedEmail = email.trim();
    console.log('[Register] submit', { email: normalizedEmail });

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      setLoading(false);
      return;
    }

    if (!isConfigured || !authClient) {
      setError(`${configMessage} Reload the app after updating .env.`);
      console.warn('[Register] auth client missing or misconfigured');
      setLoading(false);
      return;
    }

    try {
      const signup = await authClient.signUp({ email: normalizedEmail, password });
      console.log('[Register] signUp response', signup);
      if (signup.error) {
        throw signup.error;
      }

      const signin = await authClient.signInWithPassword({ email: normalizedEmail, password });
      console.log('[Register] signIn response', signin);
      if (signin.error) {
        throw signin.error;
      }

      setSuccess('Registration successful! Redirecting to admin panel...');
      setTimeout(() => navigate('/admin'), 1500);
    } catch (authError: any) {
      console.error('[Register] auth failed', authError);
      setError(getAuthErrorMessage(authError?.message || authError?.code || String(authError)));
    } finally {
      setLoading(false);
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
          <h2 className="text-3xl font-serif font-bold text-gold mb-2">Register Admin</h2>
          <p className="text-off-white/40 text-sm">Create your Ekol Protez management account</p>
        </div>

        {!isConfigured && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs text-center">
            {configMessage} Reload the app after updating <span className="font-semibold text-off-white">.env</span>.
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
              required
              disabled={!isConfigured}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
            <input
              type="password"
              placeholder="Password (min 8 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
              required
            />
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs text-center">
              {error}
            </div>
          )}

          {success && (
            <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 text-xs text-center">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !isConfigured}
            className="w-full py-4 bg-gold text-charcoal rounded-xl font-bold uppercase tracking-widest hover:bg-gold-light transition-all disabled:opacity-50 flex items-center justify-center gap-2 mt-6"
          >
            {loading ? 'Creating Account...' : (
              <>
                <UserPlus size={18} />
                Register
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-white/10">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="w-full py-3 text-sm flex items-center justify-center gap-2 text-gold hover:text-gold-light transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Login
          </button>
        </div>

        <div className="mt-6 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-[11px] text-off-white/70">
          Need help? Add your Tencent CloudBase environment ID to <span className="font-semibold text-off-white">.env</span> in the project root with <span className="font-semibold text-gold">VITE_TCB_ENV_ID</span>.
        </div>
      </motion.div>
    </div>
  );
}
