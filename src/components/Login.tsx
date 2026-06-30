import React, { useState } from 'react';
import { User } from '../types';
import { Smartphone, Lock, Play, Tv, ShieldCheck, UserCheck } from 'lucide-react';
import Logo from './Logo';

interface LoginProps {
  users: User[];
  onLoginSuccess: (user: User) => void;
}

export default function Login({ users, onLoginSuccess }: LoginProps) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Normalize phone number search (removing spaces/hyphens for lenient matching)
    const cleanPhone = phone.replace(/\s+/g, '');
    const foundUser = users.find(u => {
      const uCleanPhone = u.phone.replace(/\s+/g, '');
      return uCleanPhone.includes(cleanPhone) || cleanPhone.includes(uCleanPhone);
    });

    if (foundUser && foundUser.active) {
      if (foundUser.password === password) {
        onLoginSuccess(foundUser);
      } else {
        setError('Hatalı şifre! Lütfen tekrar deneyiniz.');
      }
    } else if (foundUser && !foundUser.active) {
      setError('Bu kullanıcı hesabı pasifleştirilmiştir.');
    } else {
      setError('Kullanıcı bulunamadı. Lütfen telefon numarasını kontrol ediniz.');
    }
  };

  const handleQuickLogin = (user: User) => {
    onLoginSuccess(user);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900/80 border border-slate-800 rounded-2xl shadow-2xl p-6 relative backdrop-blur-md" id="login-card">
        {/* Title / Branding */}
        <div className="flex flex-col items-center text-center mb-8">
          <Logo size="lg" className="mb-2" />
          <p className="text-xs text-slate-400 mt-3 uppercase tracking-wider font-semibold">
            Televizyon Yapım & Saha Yönetim Sistemi
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs p-3 rounded-xl font-medium" id="login-error-alert">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Telefon Numarası
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Smartphone className="w-4 h-4" />
              </span>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Örn: 5551112222"
                className="w-full bg-slate-950/60 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-white rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none transition-all placeholder-slate-600"
                id="login-phone-input"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Şifre
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full bg-slate-950/60 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-white rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none transition-all placeholder-slate-600"
                id="login-password-input"
              />
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Örn: Hızlı giriş profillerinin şifresi "123" tür.</p>
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-slate-950 font-semibold py-3 rounded-xl transition-all shadow-md shadow-emerald-500/10 flex items-center justify-center gap-2 text-sm mt-6 cursor-pointer"
            id="login-submit-button"
          >
            <ShieldCheck className="w-4 h-4" />
            Sisteme Giriş Yap
          </button>
        </form>

        {/* Quick Login Profiles */}
        <div className="border-t border-slate-800/80 mt-8 pt-6">
          <div className="flex items-center gap-1.5 mb-3">
            <UserCheck className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Hızlı Test Girişleri (Tek Tıkla)
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {users.map((user) => (
              <button
                key={user.id}
                type="button"
                onClick={() => handleQuickLogin(user)}
                className="bg-slate-950/40 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-left p-2.5 rounded-xl transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-bold text-white group-hover:text-emerald-400 truncate">
                    {user.name}
                  </div>
                  <div className="text-[10px] text-slate-400 capitalize mt-0.5">
                    {user.role === 'admin' && '👑 Yönetici / Admin'}
                    {user.role === 'sales' && '📣 Satış Ekibi'}
                    {user.role === 'confirmation' && '🤝 Komfirme Ekibi'}
                    {user.role === 'field' && '🎥 Saha / Çekim'}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[9px] text-emerald-500 font-mono mt-1">
                  <Play className="w-2.5 h-2.5 fill-current" />
                  <span>Hızlı Giriş</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
