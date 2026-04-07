import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { authClient, isCloudbaseConfigured, cloudbaseConfigError, testCloudbaseConnection } from '../lib/cloudbase';

const getAuthErrorMessage = (message: string) => {
  if (/api.*key|invalid.*key|invalid.*api|missing.*key/i.test(message)) {
    return 'CloudBase auth is not configured correctly. Please set VITE_TCB_ENV_ID in .env.';
  }
  if (/INVALID_ENV|env check invalid|Param Invalid/i.test(message)) {
    return 'Invalid Tencent CloudBase environment ID. Verify VITE_TCB_ENV_ID in your .env file and confirm the environment exists in CloudBase.';
  }
  return message;
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const isConfigured = isCloudbaseConfigured;
  const configMessage = cloudbaseConfigError || 'CloudBase auth is not configured. Please set VITE_TCB_ENV_ID in .env.';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const normalizedEmail = email.trim();
    console.log('[Login] submit', { email: normalizedEmail });

    if (!isConfigured || !authClient) {
      setError(`${configMessage} Reload the app after updating .env.`);
      console.warn('[Login] auth client missing or misconfigured');
      setLoading(false);
      return;
    }

    try {
      const signin = await authClient.signInWithPassword({ email, password });
      console.log('[Login] auth response', signin);
      if (signin.error) {
        throw signin.error;
      }

      navigate('/admin');
    } catch (authError: any) {
      console.error('[Login] auth failed', authError);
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
          <h2 className="text-3xl font-serif font-bold text-gold mb-2">Admin Login</h2>
          <p className="text-off-white/40 text-sm">Access the Ekol Protez management panel</p>
        </div>

        {!isConfigured && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs text-center">
            {configMessage} Reload the app after updating <span className="font-semibold text-off-white">.env</span>.
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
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
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !isConfigured}
            className="w-full py-4 bg-gold text-charcoal rounded-xl font-bold uppercase tracking-widest hover:bg-gold-light transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? 'Logging in...' : (
              <>
                <LogIn size={18} />
                Sign In
              </>
            )}
          </button>

          <button
            type="button"
            onClick={async () => {
              setTestingConnection(true);
              setConnectionStatus('');
              const result = await testCloudbaseConnection();
              setConnectionStatus(result.message);
              setTestingConnection(false);
            }}
            disabled={testingConnection}
            className="w-full mt-4 py-3 border border-white/10 rounded-xl text-sm text-off-white/80 hover:bg-white/5 transition-all disabled:opacity-50"
          >
            {testingConnection ? 'Testing connection...' : 'Test CloudBase Connection'}
          </button>

          {connectionStatus && (
            <div className="mt-4 p-4 bg-white/5 border border-white/10 rounded-xl text-sm text-off-white/70">
              {connectionStatus}
            </div>
          )}
        </form>

        <div className="mt-6 text-center text-sm text-off-white/60">
          <button type="button" onClick={() => navigate('/register')} className="text-gold hover:underline">
            Need an account? Register here.
          </button>
        </div>

        <div className="mt-4 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-[11px] text-off-white/70">
          Need help? Add your Tencent CloudBase environment ID to <span className="font-semibold text-off-white">.env</span> in the project root with <span className="font-semibold text-gold">VITE_TCB_ENV_ID</span> or <span className="font-semibold text-gold">VITE_CLOUDBASE_ENV</span>.
        </div>
      </motion.div>
    </div>
  );
}
