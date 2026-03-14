'use client';

import { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock, Shield, AlertCircle, Loader2, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type LoginState = 'default' | 'loading' | 'success' | 'error';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(false);
  const [loginState, setLoginState] = useState<LoginState>('default');
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!password) {
      setLoginState('error');
      setErrorMessage('Password tidak boleh kosong');
      return;
    }

    setLoginState('loading');
    setErrorMessage('');

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // For demo purposes, accept any password with more than 4 characters
    if (password.length >= 4) {
      setLoginState('success');
      // In production, redirect to dashboard
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1000);
    } else {
      setLoginState('error');
      setErrorMessage('Password salah. Silakan coba lagi.');
    }
  };

  // Reset error when typing
  useEffect(() => {
    if (loginState === 'error' && password) {
      setLoginState('default');
      setErrorMessage('');
    }
  }, [password, loginState]);

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        </div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full" style={{
            backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px),
                             linear-gradient(to bottom, #fff 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white">
          <div className="mb-8 p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
            <Shield className="w-20 h-20 text-cyan-300" />
          </div>
          <h1 className="text-4xl font-bold text-center mb-4">
            Door Lock Integration
          </h1>
          <p className="text-xl text-primary-100 text-center max-w-md">
            Sistem Kontrol Akses Pintu Berbasis RFID
          </p>
          <div className="mt-12 flex gap-8 text-primary-200">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">2</div>
              <div className="text-sm">Institusi</div>
            </div>
            <div className="w-px bg-primary-400"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">8</div>
              <div className="text-sm">Lokasi</div>
            </div>
            <div className="w-px bg-primary-400"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">12</div>
              <div className="text-sm">Perangkat</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="p-3 bg-primary-100 rounded-xl">
              <Shield className="w-8 h-8 text-primary-600" />
            </div>
            <span className="text-xl font-bold text-slate-800">Door Lock System</span>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Akses Dashboard Internal
            </h2>
            <p className="text-slate-500">
              Masukkan password untuk mengakses dashboard monitoring
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className={cn(
                    'input pl-10 pr-10',
                    loginState === 'error' && 'input-error'
                  )}
                  disabled={loginState === 'loading'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-slate-400 hover:text-slate-600" />
                  ) : (
                    <Eye className="h-5 w-5 text-slate-400 hover:text-slate-600" />
                  )}
                </button>
              </div>
              
              {/* Error Message */}
              {loginState === 'error' && errorMessage && (
                <div className="mt-2 flex items-center gap-2 text-danger-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {errorMessage}
                </div>
              )}
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-slate-600">Remember this device</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loginState === 'loading'}
              className={cn(
                'btn btn-primary w-full py-3',
                loginState === 'success' && 'bg-success-600 hover:bg-success-700'
              )}
            >
              {loginState === 'loading' && (
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              )}
              {loginState === 'success' && (
                <CheckCircle className="w-5 h-5 mr-2" />
              )}
              {loginState === 'default' && 'Masuk'}
              {loginState === 'loading' && 'Memvalidasi...'}
              {loginState === 'success' && 'Berhasil!'}
              {loginState === 'error' && 'Coba Lagi'}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-slate-400">
              Sistem akses door lock berbasis RFID<br />
              untuk gereja dan program studi
            </p>
          </div>

          {/* Demo Hint */}
          <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-xs text-slate-500 text-center">
              <strong>Demo:</strong> Masukkan password dengan 4+ karakter<br />
              untuk mengakses dashboard
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
