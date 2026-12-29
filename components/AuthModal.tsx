import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { verifyServerLogin } from '../services/ai';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login, registerUser, allUsers } = useData();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const resetForm = () => {
    setUsername('');
    setPassword('');
    setEmail('');
    setPhone('');
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError('');
    setSubmitting(true);

    try {
      if (mode === 'login') {
        const serverAuth = await verifyServerLogin(username, password);
        if (serverAuth.ok && serverAuth.role) {
          login(serverAuth.displayName || username, serverAuth.role);
          resetForm();
          onClose();
          return;
        }

        if (username.trim().toLowerCase() === 'admin') {
          setError(serverAuth.error || 'Invalid admin credentials.');
          return;
        }

        const existingUser = allUsers.find(
          (u) =>
            u.role !== 'admin' &&
            (u.username.toLowerCase() === username.toLowerCase() ||
              u.email.toLowerCase() === username.toLowerCase())
        );

        if (existingUser) {
          login(existingUser.username, 'user');
          resetForm();
          onClose();
        } else {
          setError(serverAuth.error || 'Invalid credentials or unregistered account.');
        }
      } else {
        if (!email.includes('@')) {
          setError('Please enter a valid email address.');
          return;
        }
        if (username.length < 2) {
          setError('Name or username must be at least 2 characters.');
          return;
        }
        if (password.length < 4) {
          setError('Password must be at least 4 characters.');
          return;
        }

        const emailExists = allUsers.some(
          (u) => u.email.toLowerCase() === email.toLowerCase()
        );
        if (emailExists) {
          setError('An account with this email already exists.');
          return;
        }

        registerUser(email, username, password, phone || undefined);
        resetForm();
        onClose();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06182c]/75 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="bg-white border border-[#ccd9d9] rounded-xl w-full max-w-md shadow-2xl relative overflow-hidden text-[#102238]">
        {/* Brand Header */}
        <div className="bg-[#06182c] px-6 py-5 flex items-center justify-between">
          <div>
            <img
              src="/logo-on-dark.svg"
              alt="Lockbox Portfolio Management"
              className="w-36 h-auto mb-2"
            />
            <h2 id="auth-modal-title" className="text-white text-lg font-bold tracking-tight">
              {mode === 'login' ? 'Client & Portal Sign In' : 'Create Client Account'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="text-[#cedce5] hover:text-white p-1.5 rounded"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#00776e] font-semibold mb-1.5">
                  Email address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-[#f1f8f7] border border-[#ccd9d9] text-[#102238] px-3.5 py-2.5 rounded-md focus:border-[#00776e] focus:outline-none"
                  required
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#465b69] font-semibold mb-1.5">
                  Phone <span className="font-normal text-[#465b69]/80">(optional)</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className="w-full bg-[#f1f8f7] border border-[#ccd9d9] text-[#102238] px-3.5 py-2.5 rounded-md focus:border-[#00776e] focus:outline-none"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#00776e] font-semibold mb-1.5">
              {mode === 'login' ? 'Username or email *' : 'Full name or username *'}
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus={mode === 'login'}
              className="w-full bg-[#f1f8f7] border border-[#ccd9d9] text-[#102238] px-3.5 py-2.5 rounded-md focus:border-[#00776e] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#00776e] font-semibold mb-1.5">
              Password *
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-[#f1f8f7] border border-[#ccd9d9] text-[#102238] px-3.5 py-2.5 rounded-md focus:border-[#00776e] focus:outline-none"
            />
          </div>

          {error && (
            <div className="text-red-700 text-xs font-mono border border-red-200 bg-red-50 p-2.5 rounded-md">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#102238] hover:bg-[#00776e] text-white font-bold py-3 px-4 rounded-md transition-colors disabled:opacity-50"
          >
            {submitting
              ? 'Verifying...'
              : mode === 'login'
              ? 'Sign in'
              : 'Create account'}
          </button>

          <div className="pt-2 text-center border-t border-[#ccd9d9]">
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                resetForm();
              }}
              className="text-xs font-semibold text-[#00776e] hover:text-[#102238] underline underline-offset-4"
            >
              {mode === 'login'
                ? 'Need a client portal account? Register here'
                : 'Already have an account? Sign in'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
