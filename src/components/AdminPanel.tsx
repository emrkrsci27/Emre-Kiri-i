import React, { useState } from 'react';
import { User, SalesLead, ShootSession, DailyReport, AppMessage } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Users, Trash2, ShieldCheck, UserPlus, TrendingUp, DollarSign, MapPin, Send, MessageSquare, Briefcase, ChevronRight, CheckCircle2, Clock, XCircle, FileText } from 'lucide-react';
import InAppGroupChat from './InAppGroupChat';

interface AdminPanelProps {
  currentUser: User;
  users: User[];
  leads: SalesLead[];
  shoots: ShootSession[];
  reports: DailyReport[];
  messages: AppMessage[];
  targetRegion: string;
  onAddUser: (user: Omit<User, 'id' | 'active'>) => void;
  onDeleteUser: (id: string) => void;
  onUpdateTargetRegion: (region: string) => void;
  onSendMessage: (groupId: 'sales' | 'confirmation' | 'field', text: string) => void;
}

export default function AdminPanel({
  currentUser,
  users,
  leads,
  shoots,
  reports,
  messages,
  targetRegion,
  onAddUser,
  onDeleteUser,
  onUpdateTargetRegion,
  onSendMessage
}: AdminPanelProps) {
  // Navigation Tabs inside Admin
  const [adminTab, setAdminTab] = useState<'pipeline' | 'financials' | 'users' | 'settings'>('pipeline');

  // Active chat group in Admin Chat
  const [activeChatGroup, setActiveChatGroup] = useState<'sales' | 'confirmation' | 'field'>('sales');

  // Form States for adding user
  const [newUserName, setNewUserName] = useState('');
  const [newUserPhone, setNewUserPhone] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('123');
  const [newUserRole, setNewUserRole] = useState<'admin' | 'sales' | 'confirmation' | 'field'>('sales');
  const [userSuccess, setUserSuccess] = useState(false);

  // Form States for changing target region
  const [newRegion, setNewRegion] = useState(targetRegion);
  const [regionSuccess, setRegionSuccess] = useState(false);

  // Form States for custom admin announcement
  const [announcementText, setAnnouncementText] = useState('');
  const [announcementTarget, setAnnouncementTarget] = useState<'sales' | 'confirmation' | 'field'>('sales');
  const [announcementSuccess, setAnnouncementSuccess] = useState(false);

  // FINANCIALS DATA CALCULATIONS
  // We sum completed shoots' finalAmount for real-time live revenue
  const totalCompletedShootsRevenue = shoots
    .filter((s) => s.status === 'completed')
    .reduce((sum, s) => sum + (s.finalAmount || 0), 0);

  // Calculate sum of each expense type from reports
  const expenseTotals = reports.reduce(
    (acc, report) => {
      acc.hotel += report.hotelExpense;
      acc.fuel += report.fuelExpense;
      acc.commission += report.reporterCommission;
      acc.food += report.foodExpense;
      acc.other += report.otherExpense;
      acc.total += report.hotelExpense + report.fuelExpense + report.reporterCommission + report.foodExpense + report.otherExpense;
      return acc;
    },
    { hotel: 0, fuel: 0, commission: 0, food: 0, other: 0, total: 0 }
  );

  // Add dummy/pre-seeded previous data to the chart to make it look full and dynamic
  const chartData = [
    { name: 'Pzt', Gelir: 45000, Gider: 12000, Kar: 33000 },
    { name: 'Sal', Gelir: 58000, Gider: 15000, Kar: 43000 },
    { name: 'Çar', Gelir: 42000, Gider: 11000, Kar: 31000 },
    { name: 'Per', Gelir: 65000, Gider: 18000, Kar: 47000 },
    { name: 'Cum', Gelir: 72000, Gider: 22000, Kar: 50000 },
    // Today's Live calculated values mapped
    {
      name: 'Bugün',
      Gelir: totalCompletedShootsRevenue,
      Gider: expenseTotals.total,
      Kar: totalCompletedShootsRevenue - expenseTotals.total
    }
  ];

  const handleAddUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserPhone || !newUserPassword) return;

    onAddUser({
      name: newUserName,
      phone: newUserPhone,
      password: newUserPassword,
      role: newUserRole
    });

    setNewUserName('');
    setNewUserPhone('');
    setNewUserPassword('123');
    setUserSuccess(true);
    setTimeout(() => setUserSuccess(false), 3000);
  };

  const handleRegionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRegion.trim()) return;

    onUpdateTargetRegion(newRegion.trim());
    setRegionSuccess(true);
    setTimeout(() => setRegionSuccess(false), 3000);
  };

  const handleAnnouncementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementText.trim()) return;

    onSendMessage(announcementTarget, `📢 YÖNETİM DUYURUSU:\n${announcementText.trim()}`);
    setAnnouncementText('');
    setAnnouncementSuccess(true);
    setTimeout(() => setAnnouncementSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Admin Horizontal Nav Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display font-black text-white text-base tracking-tight">Yönetici Komuta Merkezi</h2>
            <p className="text-xs text-slate-400">Tüm ekibi, akışları, finansalları ve grupları tek panelden yönetin.</p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 self-start md:self-auto overflow-x-auto max-w-full">
          <button
            onClick={() => setAdminTab('pipeline')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              adminTab === 'pipeline'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📋 Süreç Takibi
          </button>
          <button
            onClick={() => setAdminTab('financials')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              adminTab === 'financials'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📈 Gelir/Gider & Kar
          </button>
          <button
            onClick={() => setAdminTab('users')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              adminTab === 'users'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            👥 Personel Yönetimi
          </button>
          <button
            onClick={() => setAdminTab('settings')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              adminTab === 'settings'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ⚙️ Bölge & Duyurular
          </button>
        </div>
      </div>

      {/* TAB CONTENT: PIPELINE TRACKER */}
      {adminTab === 'pipeline' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Column 1: Sales Leads (Aramalar) */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h3 className="font-display font-black text-slate-950 text-sm">1. Satış Çağrıları</h3>
                <p className="text-[11px] text-slate-500">Satış ekibinin ikna edip girdiği firmalar</p>
              </div>
              <span className="bg-slate-100 text-slate-700 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                {leads.length} Toplam
              </span>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {leads.map((lead) => (
                <div key={lead.id} className="p-3.5 border border-slate-100 bg-slate-50/50 rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between items-start gap-1">
                    <h4 className="font-bold text-slate-900 truncate">{lead.companyName}</h4>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                      lead.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                      lead.status === 'pending' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                      'bg-rose-50 text-rose-700 border border-rose-100'
                    }`}>
                      {lead.status === 'confirmed' ? 'ONAYLI' : lead.status === 'pending' ? 'TEYİTTE' : 'İPTAL'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 space-y-0.5">
                    <p>Yetkili: {lead.ownerName}</p>
                    <p>Konum: {lead.targetRegion}</p>
                    <p>Temsilci: {lead.salespersonName}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Confirmation / Teyit Kuyruğu */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h3 className="font-display font-black text-slate-950 text-sm">2. Teyit ve Komfirme</h3>
                <p className="text-[11px] text-slate-500">Çekim saati atanan ve bekleyenler</p>
              </div>
              <span className="bg-indigo-50 text-indigo-700 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                {leads.filter(l => l.status === 'pending').length} Bekleyen
              </span>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {leads.filter(l => l.status === 'pending').length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">Teyit bekleyen yeni kayıt yok.</div>
              ) : (
                leads.filter(l => l.status === 'pending').map((lead) => (
                  <div key={lead.id} className="p-3.5 border border-indigo-100 bg-indigo-50/10 rounded-xl space-y-2 text-xs">
                    <h4 className="font-bold text-slate-900">{lead.companyName}</h4>
                    <p className="text-[11px] text-slate-500">Yetkili: {lead.ownerName}</p>
                    <p className="text-[11px] text-slate-500">Telefon: {lead.phone}</p>
                    <div className="bg-amber-50 text-amber-800 p-2 rounded text-[10px] border border-amber-100 font-medium">
                      ⚠️ Teyit aranıp onay saati girilmeli.
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Column 3: Field Shoots & Sales Completed (Saha Çekimleri) */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h3 className="font-display font-black text-slate-950 text-sm">3. Çekim ve Dakika Satışı</h3>
                <p className="text-[11px] text-slate-500">Saha ekibi çekimleri ve tahsilatlar</p>
              </div>
              <span className="bg-amber-50 text-amber-700 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                {shoots.length} Aktif
              </span>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {shoots.map((shoot) => (
                <div key={shoot.id} className={`p-3.5 border rounded-xl space-y-2 text-xs ${
                  shoot.status === 'completed' ? 'border-emerald-200 bg-emerald-50/10' : 'border-amber-200 bg-amber-50/10'
                }`}>
                  <div className="flex justify-between items-start">
                    <span className="font-mono bg-slate-900 text-white px-2 py-0.5 rounded text-[9px] font-black">
                      {shoot.scheduledTime}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                      shoot.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-amber-50 text-amber-700 border border-amber-100 animate-pulse'
                    }`}>
                      {shoot.status === 'completed' ? 'TAMAMLANDI' : 'YOLDA / SAATİNDE'}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 truncate">{shoot.companyName}</h4>
                  
                  {shoot.status === 'completed' ? (
                    <div className="bg-slate-900 text-white p-2.5 rounded-lg space-y-1 mt-2 text-[11px] font-mono">
                      <p className="text-emerald-400">Satılan Dakika: {shoot.minutes} dk</p>
                      <p>KDV: {shoot.kdvIncluded ? "Dahil (+%20)" : "KDV'siz"}</p>
                      <p className="border-t border-slate-800 pt-1 text-right text-emerald-300 font-bold">
                        {shoot.finalAmount?.toLocaleString('tr-TR')} TL Alındı
                      </p>
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-500 italic">Saha ekibi çekim yapıp dakika satışını raporlayacak.</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: FINANCIALS & RECHARTS GRAPH */}
      {adminTab === 'financials' && (
        <div className="space-y-6">
          {/* High level Financial cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-5 text-slate-950 shadow-md relative overflow-hidden">
              <span className="text-[11px] font-bold uppercase text-teal-100 tracking-wider block">Toplam Ciro (Çekim Gelirleri)</span>
              <span className="font-display font-black text-3xl tracking-tight block mt-2">
                {totalCompletedShootsRevenue.toLocaleString('tr-TR')} TL
              </span>
              <p className="text-[11px] text-teal-500 bg-slate-950/10 px-2 py-1 rounded-md mt-3 inline-block font-semibold">
                Saha ekibinin sattığı dakikalardan elde edilen net gelir
              </p>
            </div>

            <div className="bg-gradient-to-br from-rose-500 to-red-600 rounded-2xl p-5 text-white shadow-md relative overflow-hidden">
              <span className="text-[11px] font-bold uppercase text-rose-100 tracking-wider block">Toplam Giderler (Masraflar)</span>
              <span className="font-display font-black text-3xl tracking-tight block mt-2">
                {expenseTotals.total.toLocaleString('tr-TR')} TL
              </span>
              <p className="text-[11px] text-rose-500 bg-slate-950/10 px-2 py-1 rounded-md mt-3 inline-block font-semibold">
                Otel, yakıt, yemek, prim, pil ve diğer saha giderleri
              </p>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-5 text-white shadow-md relative overflow-hidden">
              <span className="text-[11px] font-bold uppercase text-indigo-100 tracking-wider block">Yapım Şirketi Net Kar</span>
              <span className="font-display font-black text-3xl tracking-tight block mt-2">
                {(totalCompletedShootsRevenue - expenseTotals.total).toLocaleString('tr-TR')} TL
              </span>
              <p className="text-[11px] text-indigo-400 bg-slate-950/10 px-2 py-1 rounded-md mt-3 inline-block font-semibold">
                Toplam Ciro - Toplam Masraflar
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Interactive Graph */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <h3 className="font-display font-black text-slate-950 text-base mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
                Haftalık Gelir, Gider & Kar Grafiği
              </h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorGelir" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorGider" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip formatter={(value) => `${value.toLocaleString('tr-TR')} TL`} />
                    <Legend />
                    <Area type="monotone" dataKey="Gelir" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorGelir)" />
                    <Area type="monotone" dataKey="Gider" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorGider)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Expense Breakdown */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-display font-black text-slate-950 text-base mb-4">Gider Türü Dağılımı</h3>
                <div className="space-y-4">
                  {/* Otel Gideri */}
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                      <span>Otel Giderleri</span>
                      <span>{expenseTotals.hotel.toLocaleString('tr-TR')} TL</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${expenseTotals.total > 0 ? (expenseTotals.hotel / expenseTotals.total) * 100 : 0}%` }}></div>
                    </div>
                  </div>

                  {/* Yakıt Gideri */}
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                      <span>Yakıt Giderleri</span>
                      <span>{expenseTotals.fuel.toLocaleString('tr-TR')} TL</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${expenseTotals.total > 0 ? (expenseTotals.fuel / expenseTotals.total) * 100 : 0}%` }}></div>
                    </div>
                  </div>

                  {/* Muhabir Primi */}
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                      <span>Muhabir Primleri</span>
                      <span>{expenseTotals.commission.toLocaleString('tr-TR')} TL</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${expenseTotals.total > 0 ? (expenseTotals.commission / expenseTotals.total) * 100 : 0}%` }}></div>
                    </div>
                  </div>

                  {/* Yemek */}
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                      <span>Yemek Giderleri</span>
                      <span>{expenseTotals.food.toLocaleString('tr-TR')} TL</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-rose-500 h-2 rounded-full" style={{ width: `${expenseTotals.total > 0 ? (expenseTotals.food / expenseTotals.total) * 100 : 0}%` }}></div>
                    </div>
                  </div>

                  {/* Diğer */}
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                      <span>Diğer Giderler (Pil vb.)</span>
                      <span>{expenseTotals.other.toLocaleString('tr-TR')} TL</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-slate-500 h-2 rounded-full" style={{ width: `${expenseTotals.total > 0 ? (expenseTotals.other / expenseTotals.total) * 100 : 0}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-[10px] text-slate-400 mt-6 border-t border-slate-100 pt-3">
                Grafik ve oranlar saha ekibinin her gün sunduğu gider raporlarına göre anlık güncellenir.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: USER MANAGEMENT */}
      {adminTab === 'users' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Create User Form */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 className="font-display font-black text-slate-950 text-base mb-4 flex items-center gap-1.5">
              <UserPlus className="w-5 h-5 text-emerald-500" />
              Yeni Personel Ekle
            </h3>

            {userSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs p-3 rounded-xl mb-4" id="user-success-alert">
                Kullanıcı başarıyla oluşturuldu!
              </div>
            )}

            <form onSubmit={handleAddUserSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Ad Soyad</label>
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="Örn: Ayhan Yılmaz"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                  id="user-add-name"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Telefon Numarası</label>
                <input
                  type="text"
                  required
                  value={newUserPhone}
                  onChange={(e) => setNewUserPhone(e.target.value)}
                  placeholder="Örn: 5551234567"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                  id="user-add-phone"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Şifre</label>
                <input
                  type="text"
                  required
                  value={newUserPassword}
                  onChange={(e) => setNewUserPassword(e.target.value)}
                  placeholder="Şifre belirleyin"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                  id="user-add-password"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Rol / Departman</label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                  id="user-add-role"
                >
                  <option value="sales">📣 Satış Temsilcisi (Sadece Satış Paneli)</option>
                  <option value="confirmation">🤝 Komfirme / Teyit Ekibi (Teyit Paneli)</option>
                  <option value="field">🎥 Saha Ekibi / Muhabir (Saha Çekim Paneli)</option>
                  <option value="admin">👑 Süper Yönetici / Admin (Tam Yetki)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                id="user-add-submit"
              >
                <UserPlus className="w-4 h-4" />
                Personeli Kaydet
              </button>
            </form>
          </div>

          {/* Personnel List Table */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 className="font-display font-black text-slate-950 text-base mb-4 flex items-center gap-1.5">
              <Users className="w-5 h-5 text-slate-500" />
              Kayıtlı Çalışan Listesi ({users.length})
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 uppercase font-semibold">
                    <th className="py-3 px-4">Ad Soyad</th>
                    <th className="py-3 px-4">Telefon</th>
                    <th className="py-3 px-4">Rol</th>
                    <th className="py-3 px-4">Şifre</th>
                    <th className="py-3 px-4 text-center">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50 transition-all">
                      <td className="py-3 px-4 font-bold text-slate-900">{user.name}</td>
                      <td className="py-3 px-4 font-mono">{user.phone}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold ${
                          user.role === 'admin' ? 'bg-purple-50 text-purple-700 border border-purple-100' :
                          user.role === 'sales' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                          user.role === 'confirmation' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' :
                          'bg-amber-50 text-amber-700 border border-amber-100'
                        }`}>
                          {user.role.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono">{user.password || '•••'}</td>
                      <td className="py-3 px-4 text-center">
                        {user.id !== currentUser.id && (
                          <button
                            onClick={() => onDeleteUser(user.id)}
                            className="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50 transition-all cursor-pointer"
                            title="Kullanıcıyı Sil"
                            id={`delete-user-${user.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: SETTINGS & TARGET REGIONS */}
      {adminTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Set Current Target Region */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-black text-slate-950 text-base flex items-center gap-1.5">
              <MapPin className="w-5 h-5 text-emerald-500" />
              Çalışma Bölgesi Belirleme
            </h3>
            <p className="text-xs text-slate-500">
              Burada belirlediğiniz bölge, Satış ekibinin ekranına "Bugünün Çalışma Bölgesi" olarak yansır.
            </p>

            {regionSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs p-3 rounded-xl" id="region-success-alert">
                Bölge başarıyla güncellendi!
              </div>
            )}

            <form onSubmit={handleRegionSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Yeni Bölge / İl-İlçe</label>
                <input
                  type="text"
                  required
                  value={newRegion}
                  onChange={(e) => setNewRegion(e.target.value)}
                  placeholder="Örn: Ankara Çankaya"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                  id="region-input-field"
                />
              </div>

              <button
                type="submit"
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2 px-4 rounded-xl transition-all text-xs flex items-center gap-1.5 cursor-pointer"
                id="region-submit-button"
              >
                <Send className="w-3.5 h-3.5" />
                Hedef Bölgeyi Kaydet & Yayınla
              </button>
            </form>
          </div>

          {/* Broadcast Announcement */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-black text-slate-950 text-base flex items-center gap-1.5">
              <MessageSquare className="w-5 h-5 text-emerald-500 animate-pulse" />
              Saha & Ekip Gruplarına Duyuru Geç
            </h3>
            <p className="text-xs text-slate-500">
              Yönetici yetkisiyle, ekiplerin canlı iletişim kanallarına anlık sistem duyurusu veya talimat yayınlayabilirsiniz.
            </p>

            {announcementSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs p-3 rounded-xl" id="announcement-success-alert">
                Duyurunuz ilgili grup kanalına başarıyla gönderildi!
              </div>
            )}

            <form onSubmit={handleAnnouncementSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Hedef Grup Kanalı</label>
                  <select
                    value={announcementTarget}
                    onChange={(e) => setAnnouncementTarget(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white font-medium"
                    id="announcement-target-select"
                  >
                    <option value="sales">📣 Satış Grubu</option>
                    <option value="confirmation">🤝 Komfirme Grubu</option>
                    <option value="field">🎥 Saha Grubu</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Duyuru Metni</label>
                <textarea
                  required
                  rows={2}
                  value={announcementText}
                  onChange={(e) => setAnnouncementText(e.target.value)}
                  placeholder="Ekiplere iletmek istediğiniz özel talimatı buraya yazın..."
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white resize-none"
                  id="announcement-text-area"
                />
              </div>

              <button
                type="submit"
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2 px-4 rounded-xl transition-all text-xs flex items-center gap-1.5 cursor-pointer"
                id="announcement-submit-button"
              >
                <Send className="w-3.5 h-3.5" />
                Duyuruyu Yayınla
              </button>
            </form>
          </div>

          {/* Unified In-App Live Supervisor Terminal */}
          <div className="lg:col-span-12 space-y-4">
            <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 max-w-fit">
              {(['sales', 'confirmation', 'field'] as const).map((gId) => (
                <button
                  key={gId}
                  onClick={() => setActiveChatGroup(gId)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                    activeChatGroup === gId
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {gId === 'sales' ? '📣 Satış Ekibi Grubu' : gId === 'confirmation' ? '🤝 Komfirme Grubu' : '🎥 Saha Ekibi Grubu'}
                </button>
              ))}
            </div>

            <InAppGroupChat
              currentUser={currentUser}
              messages={messages}
              onSendMessage={onSendMessage}
              activeGroup={activeChatGroup}
              allowedGroups={['sales', 'confirmation', 'field']}
              onGroupChange={(g) => setActiveChatGroup(g)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
