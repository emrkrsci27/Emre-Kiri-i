import React, { useState } from 'react';
import { User, SalesLead, AppMessage } from '../types';
import { MapPin, Plus, ListFilter, ClipboardList, CheckCircle2, XCircle, Clock, TrendingUp, HelpCircle } from 'lucide-react';
import InAppGroupChat from './InAppGroupChat';

interface SalesPanelProps {
  currentUser: User;
  leads: SalesLead[];
  onAddLead: (lead: Omit<SalesLead, 'id' | 'createdAt' | 'status' | 'salespersonId' | 'salespersonName'>) => void;
  targetRegion: string;
  messages: AppMessage[];
  onSendMessage: (groupId: 'sales' | 'confirmation' | 'field', text: string) => void;
}

export default function SalesPanel({
  currentUser,
  leads,
  onAddLead,
  targetRegion,
  messages,
  onSendMessage
}: SalesPanelProps) {
  // Form States
  const [companyName, setCompanyName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [saleAmount, setSaleAmount] = useState('4890'); // default to 1 min rate
  const [formSuccess, setFormSuccess] = useState(false);

  // Filter States
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'confirmed' | 'rejected'>('all');

  // Personal statistics
  const myLeads = leads.filter(l => l.salespersonId === currentUser.id);
  const stats = {
    total: myLeads.length,
    pending: myLeads.filter(l => l.status === 'pending').length,
    confirmed: myLeads.filter(l => l.status === 'confirmed').length,
    rejected: myLeads.filter(l => l.status === 'rejected').length,
    totalEarned: myLeads.filter(l => l.status === 'confirmed').reduce((sum, current) => sum + current.saleAmount, 0)
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !ownerName || !phone || !address || !saleAmount) return;

    onAddLead({
      companyName,
      ownerName,
      phone,
      address,
      saleAmount: parseFloat(saleAmount),
      targetRegion
    });

    // Reset Form
    setCompanyName('');
    setOwnerName('');
    setPhone('');
    setAddress('');
    setSaleAmount('4890');
    setFormSuccess(true);
    setTimeout(() => setFormSuccess(false), 3000);
  };

  const filteredLeads = myLeads.filter(lead => {
    if (statusFilter === 'all') return true;
    return lead.status === statusFilter;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-1 md:p-4">
      {/* LEFT COLUMN: Controls & Form (lg:span-5) */}
      <div className="lg:col-span-5 space-y-6">
        {/* Target Region Header */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-5 text-slate-950 shadow-md relative overflow-hidden" id="sales-target-region-card">
          <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-10">
            <MapPin className="w-40 h-40" />
          </div>
          <div className="flex items-center gap-2 bg-slate-950/10 self-start px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2 max-w-fit">
            <MapPin className="w-3.5 h-3.5 animate-bounce" />
            <span>Bugünün Çalışma Bölgesi</span>
          </div>
          <h2 className="font-display font-black text-2xl tracking-tight leading-none">
            {targetRegion || 'Bölge Belirtilmedi'}
          </h2>
          <p className="text-xs text-teal-100 mt-2 font-medium">
            Uygulama içi gruptan duyurulan bölgedeki dükkan ve işletmeleri sosyal medya, Google Haritalar üzerinden araştırarak televizyon programı daveti için arayınız.
          </p>
        </div>

        {/* Sales Stats Overview */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <h3 className="font-display font-bold text-sm text-slate-950 flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            Kişisel Satış Karnem
          </h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
              <span className="block text-[10px] text-slate-500 font-semibold uppercase">Toplam</span>
              <span className="block font-display font-black text-xl text-slate-800 mt-0.5">{stats.total}</span>
            </div>
            <div className="bg-amber-50 p-3 rounded-xl border border-amber-100 text-center">
              <span className="block text-[10px] text-amber-600 font-semibold uppercase">Teyit</span>
              <span className="block font-display font-black text-xl text-amber-700 mt-0.5">{stats.pending}</span>
            </div>
            <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100 text-center">
              <span className="block text-[10px] text-emerald-600 font-semibold uppercase font-bold">Onay</span>
              <span className="block font-display font-black text-xl text-emerald-700 mt-0.5">{stats.confirmed}</span>
            </div>
          </div>
        </div>

        {/* New Lead Form */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm relative">
          <h3 className="font-display font-bold text-slate-900 text-base mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-emerald-500" />
            Yeni İkna Edilen Firma Kaydı
          </h3>

          {formSuccess && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs p-3.5 rounded-xl flex items-center gap-2 mb-4 animate-fadeIn" id="sales-form-success">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Firma başarıyla sisteme kaydedildi ve teyit grubuna gönderildi!</span>
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Firma İsmi</label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Örn: Doğa Kamp Malzemeleri Ltd"
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                id="lead-company-name"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Yetkili / İşletme Sahibi Adı</label>
              <input
                type="text"
                required
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="Örn: Ahmet Yılmaz"
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                id="lead-owner-name"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">İletişim Numarası</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Örn: 0532 123 45 67"
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                id="lead-phone"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">İşletme Adresi</label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Mahalle, Sokak, No, İlçe"
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white resize-none"
                id="lead-address"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Anlaşılan Başlangıç Tutarı (TL)</label>
              <input
                type="number"
                required
                value={saleAmount}
                onChange={(e) => setSaleAmount(e.target.value)}
                placeholder="Örn: 4890"
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                id="lead-amount"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
              id="lead-submit-button"
            >
              <Plus className="w-4 h-4" />
              Onaya Gönder
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT COLUMN: Chat & My Leads (lg:span-7) */}
      <div className="lg:col-span-7 space-y-6">
        {/* Uygulama İçi Canlı Ekip Sohbeti */}
        <InAppGroupChat
          currentUser={currentUser}
          messages={messages}
          onSendMessage={onSendMessage}
          activeGroup="sales"
          allowedGroups={['sales']}
        />

        {/* My Leads List */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-slate-500" />
              Benim Eklediğim Firmalar ({filteredLeads.length})
            </h3>

            {/* Filter buttons */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-xl self-start">
              {(['all', 'pending', 'confirmed', 'rejected'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setStatusFilter(filter)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${
                    statusFilter === filter
                      ? 'bg-white text-slate-800 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {filter === 'all' && 'Tümü'}
                  {filter === 'pending' && 'Teyit'}
                  {filter === 'confirmed' && 'Onay'}
                  {filter === 'rejected' && 'İptal'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
            {filteredLeads.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs flex flex-col items-center justify-center space-y-2">
                <HelpCircle className="w-6 h-6 opacity-40" />
                <p>Bu filtreye uygun kayıtlı firmanız bulunmuyor.</p>
              </div>
            ) : (
              filteredLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="p-4 border border-slate-100 hover:border-slate-200 bg-slate-50/50 rounded-xl transition-all space-y-2.5 relative"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-display font-bold text-slate-900 text-sm">{lead.companyName}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">Yetkili: {lead.ownerName}</p>
                    </div>
                    <div>
                      {lead.status === 'confirmed' && (
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-[10px] font-bold border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" />
                          ONAYLANDI {lead.scheduledTime && `(${lead.scheduledTime})`}
                        </span>
                      )}
                      {lead.status === 'pending' && (
                        <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full text-[10px] font-bold border border-amber-200">
                          <Clock className="w-3 h-3 animate-spin" />
                          TEYİT BEKLİYOR
                        </span>
                      )}
                      {lead.status === 'rejected' && (
                        <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-700 px-2.5 py-1 rounded-full text-[10px] font-bold border border-rose-200">
                          <XCircle className="w-3 h-3" />
                          İPTAL EDİLDİ
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] border-t border-slate-100 pt-2 text-slate-600">
                    <div>
                      <span className="font-semibold block text-slate-400 text-[10px] uppercase">Telefon:</span>
                      {lead.phone}
                    </div>
                    <div>
                      <span className="font-semibold block text-slate-400 text-[10px] uppercase">Bölge / Konum:</span>
                      {lead.targetRegion}
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-600">
                    <span className="font-semibold block text-slate-400 text-[10px] uppercase">Adres:</span>
                    <span className="line-clamp-1">{lead.address}</span>
                  </div>

                  {lead.rejectionReason && (
                    <div className="text-[10px] bg-rose-50 text-rose-700 border border-rose-100 p-2 rounded-lg font-medium">
                      <span className="font-semibold block uppercase">İptal Sebebi:</span>
                      {lead.rejectionReason}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
