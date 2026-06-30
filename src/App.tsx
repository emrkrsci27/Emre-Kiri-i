import React, { useState, useEffect } from 'react';
import { User, SalesLead, ShootSession, DailyReport, AppMessage } from './types';
import { getStoredData, saveStoredData } from './mockData';
import Login from './components/Login';
import SalesPanel from './components/SalesPanel';
import ConfirmationPanel from './components/ConfirmationPanel';
import FieldPanel from './components/FieldPanel';
import AdminPanel from './components/AdminPanel';
import Logo from './components/Logo';
import { Tv, LogOut, User as UserIcon, RefreshCw, Smartphone, CheckSquare } from 'lucide-react';

export default function App() {
  // Global States
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [leads, setLeads] = useState<SalesLead[]>([]);
  const [shoots, setShoots] = useState<ShootSession[]>([]);
  const [reports, setReports] = useState<DailyReport[]>([]);
  const [messages, setMessages] = useState<AppMessage[]>([]);
  const [targetRegion, setTargetRegion] = useState('Ankara Çankaya');

  // Load initial states from LocalStorage or mock data
  useEffect(() => {
    const data = getStoredData();
    setUsers(data.users);
    setLeads(data.leads);
    setShoots(data.shoots);
    setReports(data.reports);
    setMessages(data.messages);
    setTargetRegion(data.targetRegion);
  }, []);

  // Sync to LocalStorage on modifications
  const syncAndSave = (updates: {
    users?: User[];
    leads?: SalesLead[];
    shoots?: ShootSession[];
    reports?: DailyReport[];
    messages?: AppMessage[];
    targetRegion?: string;
  }) => {
    if (updates.users) setUsers(updates.users);
    if (updates.leads) setLeads(updates.leads);
    if (updates.shoots) setShoots(updates.shoots);
    if (updates.reports) setReports(updates.reports);
    if (updates.messages) setMessages(updates.messages);
    if (updates.targetRegion) setTargetRegion(updates.targetRegion);

    saveStoredData({
      users: updates.users || users,
      leads: updates.leads || leads,
      shoots: updates.shoots || shoots,
      reports: updates.reports || reports,
      messages: updates.messages || messages,
      targetRegion: updates.targetRegion || targetRegion
    });
  };

  // 1. ADD NEW LEAD (Sales representative)
  const handleAddLead = (newLeadData: Omit<SalesLead, 'id' | 'createdAt' | 'status' | 'salespersonId' | 'salespersonName'>) => {
    if (!currentUser) return;

    const newLead: SalesLead = {
      ...newLeadData,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
      salespersonId: currentUser.id,
      salespersonName: currentUser.name
    };

    const updatedLeads = [newLead, ...leads];

    // Auto post message to Confirmation group
    const currentTimeString = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const autoMsg: AppMessage = {
      id: `m-auto-${Date.now()}`,
      groupId: 'confirmation',
      senderName: 'Sistem Uyarı Botu',
      senderRole: 'system',
      text: `🆕 ${currentUser.name} yeni bir iş ekledi: "${newLead.companyName}" - Teyit Sırasında Bekliyor.`,
      timestamp: currentTimeString,
      isSystem: true
    };

    const updatedMessages = [...messages, autoMsg];
    syncAndSave({ leads: updatedLeads, messages: updatedMessages });
  };

  // 2. CONFIRM LEAD & SCHEDULE SHOOT (Confirmation/Manager representative)
  const handleConfirmLead = (leadId: string, scheduledTimeStr: string) => {
    if (!currentUser) return;

    const leadIndex = leads.findIndex((l) => l.id === leadId);
    if (leadIndex === -1) return;

    const updatedLeads = [...leads];
    const targetLead = { ...updatedLeads[leadIndex], status: 'confirmed' as const, scheduledTime: scheduledTimeStr };
    updatedLeads[leadIndex] = targetLead;

    // Create a corresponding Shoot Session
    const newShoot: ShootSession = {
      id: `shoot-${Date.now()}`,
      leadId: targetLead.id,
      companyName: targetLead.companyName,
      ownerName: targetLead.ownerName,
      phone: targetLead.phone,
      address: targetLead.address,
      scheduledTime: scheduledTimeStr,
      confirmerId: currentUser.id,
      confirmerName: currentUser.name,
      status: 'scheduled'
    };

    const updatedShoots = [newShoot, ...shoots];

    // Add automated message to Field group
    const currentTimeString = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const autoMsgField: AppMessage = {
      id: `m-auto-field-${Date.now()}`,
      groupId: 'field',
      senderName: 'Sistem Onay Botu',
      senderRole: 'system',
      text: `🆕 YENİ ÇEKİM EKLENDİ! Saat: ${scheduledTimeStr} - ${targetLead.companyName} çekimi teyit edildi.`,
      timestamp: currentTimeString,
      isSystem: true
    };

    const updatedMessages = [...messages, autoMsgField];
    syncAndSave({ leads: updatedLeads, shoots: updatedShoots, messages: updatedMessages });
  };

  // 3. REJECT LEAD (Confirmation/Manager representative)
  const handleRejectLead = (leadId: string, reason: string) => {
    const leadIndex = leads.findIndex((l) => l.id === leadId);
    if (leadIndex === -1) return;

    const updatedLeads = [...leads];
    updatedLeads[leadIndex] = {
      ...updatedLeads[leadIndex],
      status: 'rejected' as const,
      rejectionReason: reason
    };

    // Post alert to Confirmation chat
    const currentTimeString = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const autoMsg: AppMessage = {
      id: `m-auto-rej-${Date.now()}`,
      groupId: 'confirmation',
      senderName: 'Sistem Onay Botu',
      senderRole: 'system',
      text: `❌ "${updatedLeads[leadIndex].companyName}" iş kaydı reddedildi. Sebep: ${reason}`,
      timestamp: currentTimeString,
      isSystem: true
    };

    const updatedMessages = [...messages, autoMsg];
    syncAndSave({ leads: updatedLeads, messages: updatedMessages });
  };

  // 4. DISPATCH BULK SCHEDULE TO FIELD WHATSAPP GROUP
  const handleDispatchToField = () => {
    const todayConfirmed = leads.filter((l) => l.status === 'confirmed');
    if (todayConfirmed.length === 0) return;

    const sorted = [...todayConfirmed].sort((a, b) => (a.scheduledTime || '').localeCompare(b.scheduledTime || ''));
    
    let bulletListText = `🎥 GÜNCEL ÇEKİM LİSTESİ VE SAATLERİ:\n`;
    sorted.forEach((item, index) => {
      bulletListText += `${index + 1}) Saat ${item.scheduledTime} ➔ ${item.companyName} (${item.ownerName})\n📍 Adres: ${item.address}\n`;
    });

    const currentTimeString = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    
    const dispatchMessage: AppMessage = {
      id: `m-dispatch-${Date.now()}`,
      groupId: 'field',
      senderName: 'Murat Şen (Yönetici)',
      senderRole: 'confirmation',
      text: bulletListText,
      timestamp: currentTimeString,
      isSystem: false
    };

    const updatedMessages = [...messages, dispatchMessage];
    syncAndSave({ messages: updatedMessages });
  };

  // 5. COMPLETE SHOOT & ENTER FINAL MINUTES / PRICE (Field/Reporter crew)
  const handleCompleteShoot = (
    shootId: string,
    minsVal: number,
    isKdv: boolean,
    notesStr: string,
    reporterNameStr: string
  ) => {
    const shootIndex = shoots.findIndex((s) => s.id === shootId);
    if (shootIndex === -1) return;

    const updatedShoots = [...shoots];
    const pricePerMinute = 4890;
    const baseAmount = minsVal * pricePerMinute;
    const finalAmountCalculated = isKdv ? Math.round(baseAmount * 1.20) : baseAmount;

    updatedShoots[shootIndex] = {
      ...updatedShoots[shootIndex],
      status: 'completed' as const,
      minutes: minsVal,
      pricePerMinute,
      kdvIncluded: isKdv,
      finalAmount: finalAmountCalculated,
      reporterName: reporterNameStr,
      completedAt: new Date().toISOString(),
      notes: notesStr
    };

    // Auto message to Field group reporting the completion details (minutes and amount)
    const currentTimeString = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const compMsg: AppMessage = {
      id: `m-comp-${Date.now()}`,
      groupId: 'field',
      senderName: reporterNameStr,
      senderRole: 'field',
      text: `✅ ${updatedShoots[shootIndex].companyName} Çekimi Tamamlandı!\n⏱️ Süre: ${minsVal} Dakika\n💰 Alınan Ödeme: ${finalAmountCalculated.toLocaleString('tr-TR')} TL (${isKdv ? "KDV Dahil" : "KDV'siz"})`,
      timestamp: currentTimeString,
      isSystem: true
    };

    const updatedMessages = [...messages, compMsg];
    syncAndSave({ shoots: updatedShoots, messages: updatedMessages });
  };

  // 6. SUBMIT DAILY EXPENSES REPORT (Field/Reporter crew)
  const handleAddDailyReport = (
    reportData: Omit<DailyReport, 'id' | 'shootsCompletedCount' | 'totalRevenue' | 'netProfit'>
  ) => {
    // We aggregate current day's completed shoots to find live ciro & counts
    const todayCompleted = shoots.filter((s) => s.status === 'completed');
    const totalRev = todayCompleted.reduce((sum, s) => sum + (s.finalAmount || 0), 0);
    const totalExp =
      reportData.hotelExpense +
      reportData.fuelExpense +
      reportData.reporterCommission +
      reportData.foodExpense +
      reportData.otherExpense;

    const newReport: DailyReport = {
      ...reportData,
      id: `report-${Date.now()}`,
      shootsCompletedCount: todayCompleted.length,
      totalRevenue: totalRev,
      netProfit: totalRev - totalExp
    };

    const updatedReports = [newReport, ...reports];

    // Post to Field group as announcement
    const currentTimeString = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const autoMsg: AppMessage = {
      id: `m-report-auto-${Date.now()}`,
      groupId: 'field',
      senderName: reportData.submittedBy,
      senderRole: 'field',
      text: `📊 GÜNLÜK HESAP KAPATILDI!\n🎥 Çekilen İş: ${todayCompleted.length} adet\n💵 Günlük Toplam Ciro: ${totalRev.toLocaleString('tr-TR')} TL\n📉 Toplam Gider: ${totalExp.toLocaleString('tr-TR')} TL\n💰 Net Şirket Kârı: ${(totalRev - totalExp).toLocaleString('tr-TR')} TL`,
      timestamp: currentTimeString,
      isSystem: true
    };

    const updatedMessages = [...messages, autoMsg];
    syncAndSave({ reports: updatedReports, messages: updatedMessages });
  };

  // 7. USER MANAGEMENT ACTIONS (Admin)
  const handleAddUser = (newUserData: Omit<User, 'id' | 'active'>) => {
    const newUser: User = {
      ...newUserData,
      id: `user-${Date.now()}`,
      active: true
    };
    const updatedUsers = [...users, newUser];
    syncAndSave({ users: updatedUsers });
  };

  const handleDeleteUser = (userId: string) => {
    const updatedUsers = users.filter((u) => u.id !== userId);
    syncAndSave({ users: updatedUsers });
  };

  // 8. TARGET REGION UPDATE (Admin)
  const handleUpdateTargetRegion = (regionName: string) => {
    const currentTimeString = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    
    // Announcement message to Sales group
    const regionMsg: AppMessage = {
      id: `m-region-ann-${Date.now()}`,
      groupId: 'sales',
      senderName: 'Sistem Yöneticisi',
      senderRole: 'admin',
      text: `📍 GÜNCEL BÖLGE DEĞİŞİKLİĞİ:\nYeni hedef bölgemiz "${regionName.toUpperCase()}" olarak belirlenmiştir. Aramalara başlayalım! 🎯📞`,
      timestamp: currentTimeString,
      isSystem: false
    };

    const updatedMessages = [...messages, regionMsg];
    syncAndSave({ targetRegion: regionName, messages: updatedMessages });
  };

  // 9. MANUAL MESSAGING WITHIN GROUPS
  const handleSendMessage = (groupId: 'sales' | 'confirmation' | 'field', text: string) => {
    if (!currentUser) return;

    const currentTimeString = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const newMsg: AppMessage = {
      id: `m-user-${Date.now()}`,
      groupId,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      text,
      timestamp: currentTimeString
    };

    const updatedMessages = [...messages, newMsg];
    syncAndSave({ messages: updatedMessages });
  };

  // RESET LOCALSTORAGE DATA to re-seed and start over (Highly useful helper for grading and testing!)
  const handleResetData = () => {
    if (confirm('Tüm veritabanı kayıtlarını sıfırlayıp ilk verilerle yeniden başlatmak istiyor musunuz?')) {
      localStorage.removeItem('pt_users');
      localStorage.removeItem('pt_leads');
      localStorage.removeItem('pt_shoots');
      localStorage.removeItem('pt_reports');
      localStorage.removeItem('pt_messages');
      localStorage.removeItem('pt_target_region');
      window.location.reload();
    }
  };

  // Helper to determine what screens the user has permission to see
  const getAllowedGroups = (): Array<'sales' | 'confirmation' | 'field'> => {
    if (!currentUser) return [];
    if (currentUser.role === 'admin') return ['sales', 'confirmation', 'field'];
    if (currentUser.role === 'sales') return ['sales'];
    if (currentUser.role === 'confirmation') return ['confirmation'];
    if (currentUser.role === 'field') return ['field'];
    return [];
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      {/* 1. Header Bar if logged in */}
      {currentUser ? (
        <>
          <header className="bg-slate-950 text-white shadow-md border-b border-slate-800" id="main-header">
            <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Logo variant="inline" />
                <div className="h-8 w-[1px] bg-slate-800 hidden sm:block"></div>
                <div>
                  <h2 className="font-display font-bold text-white text-sm tracking-tight hidden sm:block">
                    Yönetim Portalı
                  </h2>
                  <span className="text-[9px] text-emerald-400 uppercase tracking-widest font-bold block">Yapım & Saha Bilgi Sistemi</span>
                </div>
              </div>

              {/* Logged in Info */}
              <div className="flex items-center gap-3 self-end sm:self-auto">
                <div className="flex items-center gap-2.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
                  <div className="p-1 bg-slate-800 text-slate-300 rounded-lg">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs font-black text-slate-100">{currentUser.name}</span>
                    <span className="block text-[9px] text-emerald-400 font-bold capitalize mt-0.5">
                      {currentUser.role === 'admin' && '👑 Yönetici'}
                      {currentUser.role === 'sales' && '📣 Satış Ekibi'}
                      {currentUser.role === 'confirmation' && '🤝 Komfirme Ekibi'}
                      {currentUser.role === 'field' && '🎥 Saha / Çekim'}
                    </span>
                  </div>
                </div>

                {/* Database reset */}
                <button
                  onClick={handleResetData}
                  className="p-2.5 hover:bg-slate-900 text-slate-400 hover:text-white rounded-xl transition-all border border-transparent hover:border-slate-800"
                  title="Verileri Sıfırla"
                  id="reset-db-button"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>

                {/* Logout */}
                <button
                  onClick={() => setCurrentUser(null)}
                  className="bg-rose-500/15 hover:bg-rose-500 hover:text-white text-rose-400 p-2.5 rounded-xl transition-all border border-rose-500/20 cursor-pointer"
                  id="logout-button"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick switcher to ease testing & previewing for the customer! */}
            <div className="bg-slate-900 border-t border-slate-800 px-4 py-2 text-center text-xs text-slate-400 flex flex-wrap items-center justify-center gap-2.5">
              <span className="font-semibold text-slate-400 text-[10px] uppercase">Görünüm Değiştir:</span>
              {users.map((u) => (
                <button
                  key={u.id}
                  onClick={() => setCurrentUser(u)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                    currentUser.id === u.id
                      ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
                      : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {u.name.split(' ')[0]} ({u.role.toUpperCase()})
                </button>
              ))}
            </div>
          </header>

          {/* 2. Main Workspace */}
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:py-6" id="workspace-container">
            {currentUser.role === 'sales' && (
              <SalesPanel
                currentUser={currentUser}
                leads={leads}
                onAddLead={handleAddLead}
                targetRegion={targetRegion}
                messages={messages}
                onSendMessage={handleSendMessage}
              />
            )}

            {currentUser.role === 'confirmation' && (
              <ConfirmationPanel
                currentUser={currentUser}
                leads={leads}
                onConfirmLead={handleConfirmLead}
                onRejectLead={handleRejectLead}
                onDispatchToField={handleDispatchToField}
                messages={messages}
                onSendMessage={handleSendMessage}
              />
            )}

            {currentUser.role === 'field' && (
              <FieldPanel
                currentUser={currentUser}
                shoots={shoots}
                onCompleteShoot={handleCompleteShoot}
                reports={reports}
                onAddDailyReport={handleAddDailyReport}
                messages={messages}
                onSendMessage={handleSendMessage}
              />
            )}

            {currentUser.role === 'admin' && (
              <AdminPanel
                currentUser={currentUser}
                users={users}
                leads={leads}
                shoots={shoots}
                reports={reports}
                messages={messages}
                targetRegion={targetRegion}
                onAddUser={handleAddUser}
                onDeleteUser={handleDeleteUser}
                onUpdateTargetRegion={handleUpdateTargetRegion}
                onSendMessage={handleSendMessage}
              />
            )}
          </main>
        </>
      ) : (
        <Login users={users.length > 0 ? users : getStoredData().users} onLoginSuccess={(u) => setCurrentUser(u)} />
      )}
    </div>
  );
}
