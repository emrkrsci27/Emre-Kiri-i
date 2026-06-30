import React, { useState } from 'react';
import { User, SalesLead, ShootSession, AppMessage } from '../types';
import { Check, X, Calendar, ClipboardCheck, Clock, UserCheck, ShieldAlert, Send, ArrowRight } from 'lucide-react';
import InAppGroupChat from './InAppGroupChat';

interface ConfirmationPanelProps {
  currentUser: User;
  leads: SalesLead[];
  onConfirmLead: (leadId: string, scheduledTime: string) => void;
  onRejectLead: (leadId: string, reason: string) => void;
  onDispatchToField: () => void;
  messages: AppMessage[];
  onSendMessage: (groupId: 'sales' | 'confirmation' | 'field', text: string) => void;
}

export default function ConfirmationPanel({
  currentUser,
  leads,
  onConfirmLead,
  onRejectLead,
  onDispatchToField,
  messages,
  onSendMessage
}: ConfirmationPanelProps) {
  // Confirmation state
  const [activeConfirmId, setActiveConfirmId] = useState<string | null>(null);
  const [scheduledTime, setScheduledTime] = useState('14:00');

  // Rejection state
  const [activeRejectId, setActiveRejectId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const pendingLeads = leads.filter((l) => l.status === 'pending');
  const confirmedToday = leads.filter((l) => l.status === 'confirmed');

  const handleConfirmSubmit = (e: React.FormEvent, leadId: string) => {
    e.preventDefault();
    if (!scheduledTime) return;
    onConfirmLead(leadId, scheduledTime);
    setActiveConfirmId(null);
    setScheduledTime('14:00');
  };

  const handleRejectSubmit = (e: React.FormEvent, leadId: string) => {
    e.preventDefault();
    if (!rejectionReason.trim()) return;
    onRejectLead(leadId, rejectionReason.trim());
    setActiveRejectId(null);
    setRejectionReason('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-1 md:p-4">
      {/* LEFT COLUMN: Pending Leads & Queue (lg:col-span-7) */}
      <div className="lg:col-span-7 space-y-6">
        {/* Main Teyit Sırası (Pending Confirmation Queue) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
            <div>
              <h3 className="font-display font-black text-lg text-slate-950 flex items-center gap-2">
                <ClipboardCheck className="w-5.5 h-5.5 text-indigo-500" />
                Müşteri Teyit / Komfirme Sırası
              </h3>
              <p className="text-xs text-slate-500">
                Satış temsilcilerinin girdiği firmaları 2. kez arayıp bilgileri teyit edin.
              </p>
            </div>
            <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-black border border-amber-200 animate-pulse">
              {pendingLeads.length} Bekleyen
            </span>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
            {pendingLeads.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs flex flex-col items-center justify-center space-y-2.5">
                <ShieldAlert className="w-8 h-8 text-slate-300 opacity-60" />
                <div>
                  <p className="font-bold text-slate-600">Mükemmel! Teyit sırası tamamen temiz.</p>
                  <p className="text-[11px] text-slate-400 mt-1">Satış ekibinden yeni kayıtlar bekleniyor.</p>
                </div>
              </div>
            ) : (
              pendingLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="p-5 border border-slate-150 hover:border-indigo-200 bg-slate-50/50 hover:bg-slate-50 rounded-2xl transition-all space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-md text-[10px] font-bold">
                        Bölge: {lead.targetRegion}
                      </span>
                      <h4 className="font-display font-black text-slate-950 text-base mt-2">{lead.companyName}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 font-medium">Yetkili Kişi: {lead.ownerName}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-slate-400 block uppercase">Satan Personel</span>
                      <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2 py-1 rounded-md mt-1 inline-block">
                        {lead.salespersonName}
                      </span>
                    </div>
                  </div>

                  {/* Address & Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs border-y border-slate-100 py-3 text-slate-700">
                    <div>
                      <span className="text-slate-400 font-bold block text-[10px] uppercase">Telefon Numarası:</span>
                      <span className="font-mono text-slate-900 font-medium">{lead.phone}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block text-[10px] uppercase">Teklif Bedeli:</span>
                      <span className="text-emerald-600 font-bold">{lead.saleAmount} TL</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-slate-400 font-bold block text-[10px] uppercase">Firma Adresi:</span>
                      <span className="italic">{lead.address}</span>
                    </div>
                  </div>

                  {/* ACTION BAR OR ACTIVE DIALOGS */}
                  {activeConfirmId === lead.id ? (
                    <form onSubmit={(e) => handleConfirmSubmit(e, lead.id)} className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl space-y-3">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs font-bold text-emerald-800">Çekim Saati Planlayın</span>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          required
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          placeholder="Örn: 14:00"
                          className="bg-white border border-emerald-200 text-slate-800 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 flex-1"
                          id="confirm-time-input"
                        />
                        <button
                          type="submit"
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 rounded-lg transition-all"
                          id="confirm-time-submit"
                        >
                          Teyit Et
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveConfirmId(null)}
                          className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs px-3 rounded-lg"
                        >
                          Vazgeç
                        </button>
                      </div>
                    </form>
                  ) : activeRejectId === lead.id ? (
                    <form onSubmit={(e) => handleRejectSubmit(e, lead.id)} className="bg-rose-50 border border-rose-100 p-4 rounded-xl space-y-3">
                      <div className="flex items-center gap-2">
                        <X className="w-4 h-4 text-rose-600" />
                        <span className="text-xs font-bold text-rose-800">İptal / Red Sebebini Girin</span>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          required
                          value={rejectionReason}
                          onChange={(e) => setRejectionReason(e.target.value)}
                          placeholder="Örn: Bütçe yetersiz dedi / Başka programa katılmış"
                          className="bg-white border border-rose-200 text-slate-800 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-500 flex-1"
                          id="reject-reason-input"
                        />
                        <div className="flex gap-1">
                          <button
                            type="submit"
                            className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2 rounded-lg transition-all flex-1 sm:flex-initial"
                            id="reject-reason-submit"
                          >
                            Reddet
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveRejectId(null)}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs px-3 rounded-lg"
                          >
                            Vazgeç
                          </button>
                        </div>
                      </div>
                    </form>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setActiveConfirmId(lead.id);
                          setActiveRejectId(null);
                        }}
                        className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs py-2 px-4 rounded-xl transition-all flex items-center justify-center gap-1.5 flex-1 cursor-pointer"
                        id={`btn-confirm-${lead.id}`}
                      >
                        <Check className="w-4 h-4" />
                        Arayıp Teyit Et
                      </button>
                      <button
                        onClick={() => {
                          setActiveRejectId(lead.id);
                          setActiveConfirmId(null);
                        }}
                        className="bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 hover:border-rose-200 font-bold text-xs py-2 px-3 rounded-xl border border-slate-200 transition-all flex items-center justify-center gap-1 cursor-pointer"
                        id={`btn-reject-${lead.id}`}
                      >
                        <X className="w-3.5 h-3.5" />
                        İptal Et
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Bugu Onaylanan Çekim Planı listesi */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
            <div>
              <h3 className="font-display font-black text-slate-950 text-base flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-500" />
                Bugün Teyit Edilen Çekimler ({confirmedToday.length})
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Saha ekibi için saatlerine göre sıralanmış çekim listesi.</p>
            </div>

            {/* SEND PLAN TO FIELD TEAM GRUP CHAT */}
            {confirmedToday.length > 0 && (
              <button
                onClick={onDispatchToField}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2 px-3.5 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
                id="dispatch-to-field-button"
              >
                <Send className="w-3.5 h-3.5" />
                Saha Grubuna Listeyi At
              </button>
            )}
          </div>

          <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
            {confirmedToday.length === 0 ? (
              <p className="text-center py-6 text-slate-400 text-xs">Bugün henüz teyit edilen çekim bulunmuyor.</p>
            ) : (
              [...confirmedToday]
                .sort((a, b) => (a.scheduledTime || '').localeCompare(b.scheduledTime || ''))
                .map((lead) => (
                  <div key={lead.id} className="flex items-center justify-between p-3.5 border border-slate-100 bg-emerald-50/20 rounded-xl hover:bg-slate-50 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-emerald-500/10 text-emerald-600 rounded-xl font-mono font-black text-xs">
                        {lead.scheduledTime || '--:--'}
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-sm text-slate-900">{lead.companyName}</h4>
                        <p className="text-[11px] text-slate-500">{lead.ownerName} • {lead.targetRegion}</p>
                      </div>
                    </div>
                    <span className="text-xs text-slate-400 font-medium">Satan: {lead.salespersonName}</span>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Uygulama İçi Canlı Ekip Sohbeti (lg:col-span-5) */}
      <div className="lg:col-span-5 space-y-6">
        <InAppGroupChat
          currentUser={currentUser}
          messages={messages}
          onSendMessage={onSendMessage}
          activeGroup="confirmation"
          allowedGroups={['confirmation']}
        />
      </div>
    </div>
  );
}
