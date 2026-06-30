import React, { useState } from 'react';
import { User, ShootSession, DailyReport, AppMessage } from '../types';
import { Camera, Check, Clock, DollarSign, Fuel, Hotel, Landmark, ClipboardList, Utensils, Zap, HelpCircle, FileText, Plus } from 'lucide-react';
import InAppGroupChat from './InAppGroupChat';

interface FieldPanelProps {
  currentUser: User;
  shoots: ShootSession[];
  onCompleteShoot: (
    shootId: string,
    minutes: number,
    kdvIncluded: boolean,
    notes: string,
    reporterName: string
  ) => void;
  reports: DailyReport[];
  onAddDailyReport: (report: Omit<DailyReport, 'id' | 'shootsCompletedCount' | 'totalRevenue' | 'netProfit'>) => void;
  messages: AppMessage[];
  onSendMessage: (groupId: 'sales' | 'confirmation' | 'field', text: string) => void;
}

export default function FieldPanel({
  currentUser,
  shoots,
  onCompleteShoot,
  reports,
  onAddDailyReport,
  messages,
  onSendMessage
}: FieldPanelProps) {
  // Shoot completion dialog states
  const [activeShootId, setActiveShootId] = useState<string | null>(null);
  const [minutes, setMinutes] = useState('1');
  const [kdvIncluded, setKdvIncluded] = useState(true);
  const [shootNotes, setShootNotes] = useState('');

  // Daily Expenses states
  const [hotelExpense, setHotelExpense] = useState('0');
  const [fuelExpense, setFuelExpense] = useState('0');
  const [commissionExpense, setCommissionExpense] = useState('0');
  const [foodExpense, setFoodExpense] = useState('0');
  const [otherExpense, setOtherExpense] = useState('0');
  const [otherExpenseNotes, setOtherExpenseNotes] = useState('');
  const [expenseSuccess, setExpenseSuccess] = useState(false);

  const pricePerMinute = 4890;

  // Active shoots for today
  const scheduledShoots = shoots.filter((s) => s.status === 'scheduled');
  const completedShoots = shoots.filter((s) => s.status === 'completed');

  // Calculations for current open shoot
  const getCalculatedTotal = (minsStr: string, isKdv: boolean) => {
    const minVal = parseFloat(minsStr) || 0;
    const base = minVal * pricePerMinute;
    return isKdv ? Math.round(base * 1.20) : base;
  };

  const handleShootCompleteSubmit = (e: React.FormEvent, shootId: string) => {
    e.preventDefault();
    const minsVal = parseFloat(minutes);
    if (!minsVal || minsVal <= 0) return;

    onCompleteShoot(shootId, minsVal, kdvIncluded, shootNotes, currentUser.name);

    // Reset Form
    setActiveShootId(null);
    setMinutes('1');
    setKdvIncluded(true);
    setShootNotes('');
  };

  const handleExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onAddDailyReport({
      date: new Date().toISOString().split('T')[0],
      submittedBy: currentUser.name,
      hotelExpense: parseFloat(hotelExpense) || 0,
      fuelExpense: parseFloat(fuelExpense) || 0,
      reporterCommission: parseFloat(commissionExpense) || 0,
      foodExpense: parseFloat(foodExpense) || 0,
      otherExpense: parseFloat(otherExpense) || 0,
      otherExpenseNotes
    });

    // Reset Expenses
    setHotelExpense('0');
    setFuelExpense('0');
    setCommissionExpense('0');
    setFoodExpense('0');
    setOtherExpense('0');
    setOtherExpenseNotes('');
    setExpenseSuccess(true);
    setTimeout(() => setExpenseSuccess(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-1 md:p-4">
      {/* LEFT COLUMN: Active Shoots & Finish forms (lg:col-span-7) */}
      <div className="lg:col-span-7 space-y-6">
        {/* Today's Shoot Schedule */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
            <div>
              <h3 className="font-display font-black text-lg text-slate-950 flex items-center gap-2">
                <Camera className="w-5.5 h-5.5 text-amber-500" />
                Bugün Gidilecek Çekimler ({scheduledShoots.length})
              </h3>
              <p className="text-xs text-slate-500">Çekim planına sadık kalarak firmalara saatinde ulaşın.</p>
            </div>
            <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-bold border border-amber-200">
              Saha Ekibi Görünümü
            </span>
          </div>

          <div className="space-y-4 max-h-[450px] overflow-y-auto pr-1">
            {scheduledShoots.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs flex flex-col items-center justify-center space-y-2">
                <Clock className="w-8 h-8 text-slate-300 opacity-60" />
                <div>
                  <p className="font-bold text-slate-600">Bugünlük planlanan çekim kalmadı!</p>
                  <p className="text-[11px] text-slate-400 mt-1">Yöneticilerinizin yeni çekimler eklemesini veya bildirmesini bekleyin.</p>
                </div>
              </div>
            ) : (
              scheduledShoots.map((shoot) => (
                <div
                  key={shoot.id}
                  className="p-5 border border-slate-200 hover:border-amber-400 bg-slate-50/50 rounded-2xl transition-all space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-amber-500 text-slate-950 rounded-xl font-mono font-black text-sm shadow-md">
                        {shoot.scheduledTime}
                      </div>
                      <div>
                        <h4 className="font-display font-black text-slate-950 text-base">{shoot.companyName}</h4>
                        <p className="text-xs text-slate-600 mt-0.5">Yetkili: {shoot.ownerName}</p>
                      </div>
                    </div>
                    <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full font-black animate-pulse">
                      ÇEKİM SIRASI GELDİ
                    </span>
                  </div>

                  <div className="text-xs text-slate-700 border-y border-slate-100 py-3 space-y-2">
                    <div>
                      <span className="text-slate-400 font-bold block text-[10px] uppercase">Firma İletişim:</span>
                      <span className="font-mono text-slate-900 font-medium">{shoot.phone}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block text-[10px] uppercase">Çekim Adresi:</span>
                      <span className="italic">{shoot.address}</span>
                    </div>
                  </div>

                  {activeShootId === shoot.id ? (
                    <form onSubmit={(e) => handleShootCompleteSubmit(e, shoot.id)} className="bg-slate-900 text-white p-5 rounded-xl space-y-4 shadow-inner">
                      <h5 className="font-display font-bold text-sm text-emerald-400 flex items-center gap-1.5 border-b border-slate-800 pb-2">
                        <Check className="w-4 h-4" />
                        Çekim ve Dakika Satış Bilgilerini Girin
                      </h5>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Satılan Dakika Sayısı</label>
                          <input
                            type="number"
                            required
                            min="1"
                            max="60"
                            step="0.5"
                            value={minutes}
                            onChange={(e) => setMinutes(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                            id="field-minutes-input"
                          />
                          <span className="text-[10px] text-slate-500 mt-1 block">1 Dakika Tutar: {pricePerMinute} TL</span>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">KDV Ayarı</label>
                          <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
                            <button
                              type="button"
                              onClick={() => setKdvIncluded(true)}
                              className={`flex-1 text-[11px] py-1 rounded font-semibold transition-all ${
                                kdvIncluded ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'
                              }`}
                            >
                              KDV Dahil (+%20)
                            </button>
                            <button
                              type="button"
                              onClick={() => setKdvIncluded(false)}
                              className={`flex-1 text-[11px] py-1 rounded font-semibold transition-all ${
                                !kdvIncluded ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'
                              }`}
                            >
                              KDV'siz (Elden)
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Live calculation feedback */}
                      <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800/80 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 block font-bold uppercase">Hesaplanan Toplam Tahsilat</span>
                          <span className="text-xs text-slate-400">
                            {minutes || '0'} dk × {pricePerMinute} TL {kdvIncluded && '+ %20 KDV'}
                          </span>
                        </div>
                        <span className="font-display font-black text-lg text-emerald-400">
                          {getCalculatedTotal(minutes, kdvIncluded).toLocaleString('tr-TR')} TL
                        </span>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Çekim / Tahsilat Notları</label>
                        <textarea
                          rows={2}
                          value={shootNotes}
                          onChange={(e) => setShootNotes(e.target.value)}
                          placeholder="Örn: 5 dakika anlaşıldı, ödeme şirket hesabına havale olarak geçildi."
                          className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-none"
                          id="field-notes-input"
                        />
                      </div>

                      <div className="flex gap-2 pt-2">
                        <button
                          type="submit"
                          className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs py-2 px-4 rounded-lg flex-1 transition-all cursor-pointer"
                          id="field-shoot-complete-submit"
                        >
                          Raporla & Çekimi Tamamla
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveShootId(null)}
                          className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-3 rounded-lg"
                        >
                          Vazgeç
                        </button>
                      </div>
                    </form>
                  ) : (
                    <button
                      onClick={() => {
                        setActiveShootId(shoot.id);
                        setMinutes('1');
                        setKdvIncluded(true);
                      }}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      id={`btn-complete-shoot-${shoot.id}`}
                    >
                      <Check className="w-4 h-4" />
                      Çekimi Yap & Dakika Satışını Gir
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Today's Completed Shoots */}
        {completedShoots.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 className="font-display font-bold text-slate-900 text-sm mb-3 flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-500" />
              Bugün Tamamlanan Çekimler ({completedShoots.length})
            </h3>
            <div className="space-y-2">
              {completedShoots.map((s) => (
                <div key={s.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                  <div>
                    <h4 className="font-bold text-slate-800">{s.companyName}</h4>
                    <p className="text-slate-500 text-[10px]">
                      Süre: {s.minutes} dk • Ödeme: {s.kdvIncluded ? "KDV Dahil" : "KDV'siz"}
                    </p>
                  </div>
                  <span className="font-mono font-bold text-emerald-600">
                    +{s.finalAmount?.toLocaleString('tr-TR')} TL
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* RIGHT COLUMN: Expenses, Closing & Chat (lg:col-span-5) */}
      <div className="lg:col-span-5 space-y-6">
        {/* Daily Expenses Input Form */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <h3 className="font-display font-black text-slate-950 text-base mb-1.5 flex items-center gap-2">
            <ClipboardList className="w-5.5 h-5.5 text-rose-500" />
            Günlük Saha Masraf Girişi
          </h3>
          <p className="text-xs text-slate-500 mb-4 border-b border-slate-100 pb-2">
            O gün yapılan yakıt, otel, yemek, muhabir prim gibi tüm şirket masraflarını buraya ekleyin.
          </p>

          {expenseSuccess && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs p-3 rounded-xl mb-4" id="expense-success-alert">
              Günlük masraf beyanınız başarıyla kaydedildi!
            </div>
          )}

          <form onSubmit={handleExpenseSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1 flex items-center gap-1">
                  <Hotel className="w-3 h-3 text-indigo-500" />
                  Otel Gideri
                </label>
                <input
                  type="number"
                  required
                  value={hotelExpense}
                  onChange={(e) => setHotelExpense(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                  id="hotel-expense"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1 flex items-center gap-1">
                  <Fuel className="w-3 h-3 text-amber-500" />
                  Yakıt Gideri
                </label>
                <input
                  type="number"
                  required
                  value={fuelExpense}
                  onChange={(e) => setFuelExpense(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                  id="fuel-expense"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1 flex items-center gap-1">
                  <Landmark className="w-3 h-3 text-emerald-500" />
                  Muhabir Primi
                </label>
                <input
                  type="number"
                  required
                  value={commissionExpense}
                  onChange={(e) => setCommissionExpense(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                  id="commission-expense"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1 flex items-center gap-1">
                  <Utensils className="w-3 h-3 text-red-500" />
                  Yemek Ödemesi
                </label>
                <input
                  type="number"
                  required
                  value={foodExpense}
                  onChange={(e) => setFoodExpense(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                  id="food-expense"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1 flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-500" />
                Diğer Giderler (Pil vb.)
              </label>
              <input
                type="number"
                required
                value={otherExpense}
                onChange={(e) => setOtherExpense(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                id="other-expense"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Diğer Gider Açıklaması</label>
              <input
                type="text"
                value={otherExpenseNotes}
                onChange={(e) => setOtherExpenseNotes(e.target.value)}
                placeholder="Örn: 2 adet Duracell pil, 1 adet mikrofon süngeri"
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                id="other-expense-notes"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2 rounded-xl transition-all text-xs flex items-center justify-center gap-1 cursor-pointer"
              id="expense-submit-button"
            >
              <Plus className="w-3.5 h-3.5" />
              Gideri Kaydet & Kapat
            </button>
          </form>
        </div>

        {/* Uygulama İçi Canlı Ekip Sohbeti */}
        <InAppGroupChat
          currentUser={currentUser}
          messages={messages}
          onSendMessage={onSendMessage}
          activeGroup="field"
          allowedGroups={['field']}
        />
      </div>
    </div>
  );
}
