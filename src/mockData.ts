import { User, SalesLead, ShootSession, DailyReport, AppMessage } from './types';

export const INITIAL_USERS: User[] = [
  { id: '1', name: 'Hakan Yılmaz', phone: '5551234567', role: 'admin', active: true, password: '123' },
  { id: '2', name: 'Esra Kaya', phone: '5551112222', role: 'sales', active: true, password: '123' },
  { id: '3', name: 'Caner Demir', phone: '5552223333', role: 'sales', active: true, password: '123' },
  { id: '4', name: 'Murat Şen', phone: '5553334444', role: 'confirmation', active: true, password: '123' },
  { id: '5', name: 'Ayşe Yıldız', phone: '5554445555', role: 'confirmation', active: true, password: '123' },
  { id: '6', name: 'Can Arslan (Muhabir)', phone: '5555556666', role: 'field', active: true, password: '123' },
  { id: '7', name: 'Burak Yalçın (Kameraman)', phone: '5556667777', role: 'field', active: true, password: '123' }
];

export const INITIAL_LEADS: SalesLead[] = [
  {
    id: 'lead-1',
    companyName: 'Tekno Doğa Kamp Malzemeleri',
    ownerName: 'Ahmet Yılmaz',
    phone: '0532 999 88 77',
    address: 'Çankaya Cad. No: 45, Çankaya/Ankara',
    saleAmount: 4890,
    salespersonId: '2',
    salespersonName: 'Esra Kaya',
    targetRegion: 'Ankara Çankaya',
    createdAt: '2026-06-30T09:15:00Z',
    status: 'confirmed',
    scheduledTime: '13:00'
  },
  {
    id: 'lead-2',
    companyName: 'Gourmet Lezzet Restoran',
    ownerName: 'Selin Karaca',
    phone: '0544 111 22 33',
    address: 'Tunalı Hilmi Cad. No: 112, Çankaya/Ankara',
    saleAmount: 4890,
    salespersonId: '2',
    salespersonName: 'Esra Kaya',
    targetRegion: 'Ankara Çankaya',
    createdAt: '2026-06-30T10:30:00Z',
    status: 'confirmed',
    scheduledTime: '14:30'
  },
  {
    id: 'lead-3',
    companyName: 'Ada Dental Diş Polikliniği',
    ownerName: 'Dr. Mehmet Öz',
    phone: '0312 444 55 66',
    address: 'Arjantin Cad. No: 12, Çankaya/Ankara',
    saleAmount: 4890,
    salespersonId: '3',
    salespersonName: 'Caner Demir',
    targetRegion: 'Ankara Çankaya',
    createdAt: '2026-06-30T11:00:00Z',
    status: 'pending'
  },
  {
    id: 'lead-4',
    companyName: 'Akdeniz Zeytinyağları Fabrikası',
    ownerName: 'Kemal Akdeniz',
    phone: '0533 555 12 34',
    address: 'Atatürk Bulvarı No: 201, Çankaya/Ankara',
    saleAmount: 4890,
    salespersonId: '3',
    salespersonName: 'Caner Demir',
    targetRegion: 'Ankara Çankaya',
    createdAt: '2026-06-30T11:45:00Z',
    status: 'confirmed',
    scheduledTime: '16:00'
  },
  {
    id: 'lead-5',
    companyName: 'Lotus Güzellik & Estetik',
    ownerName: 'Fidan Erdem',
    phone: '0505 777 88 99',
    address: 'Yıldız Mah. 4. Cadde No: 8, Çankaya/Ankara',
    saleAmount: 4890,
    salespersonId: '2',
    salespersonName: 'Esra Kaya',
    targetRegion: 'Ankara Çankaya',
    createdAt: '2026-06-30T12:10:00Z',
    status: 'rejected',
    rejectionReason: 'Bütçe yetersizliğinden dolayı vazgeçti.'
  }
];

export const INITIAL_SHOOTS: ShootSession[] = [
  {
    id: 'shoot-1',
    leadId: 'lead-1',
    companyName: 'Tekno Doğa Kamp Malzemeleri',
    ownerName: 'Ahmet Yılmaz',
    phone: '0532 999 88 77',
    address: 'Çankaya Cad. No: 45, Çankaya/Ankara',
    scheduledTime: '13:00',
    confirmerId: '4',
    confirmerName: 'Murat Şen',
    status: 'completed',
    minutes: 3,
    pricePerMinute: 4890,
    kdvIncluded: true,
    finalAmount: 17604, // 3 * 4890 = 14670 + 20% KDV = 17604
    reporterName: 'Can Arslan (Muhabir)',
    completedAt: '2026-06-30T13:45:00Z',
    notes: 'Çekim harika geçti, kamp malzemeleri tanıtıldı. 3 dakika satın aldılar.'
  },
  {
    id: 'shoot-2',
    leadId: 'lead-2',
    companyName: 'Gourmet Lezzet Restoran',
    ownerName: 'Selin Karaca',
    phone: '0544 111 22 33',
    address: 'Tunalı Hilmi Cad. No: 112, Çankaya/Ankara',
    scheduledTime: '14:30',
    confirmerId: '4',
    confirmerName: 'Murat Şen',
    status: 'completed',
    minutes: 5,
    pricePerMinute: 4890,
    kdvIncluded: false, // KDV'siz anlaştılar
    finalAmount: 24450, // 5 * 4890 = 24450 (KDV'siz)
    reporterName: 'Can Arslan (Muhabir)',
    completedAt: '2026-06-30T15:15:00Z',
    notes: 'Restoranın mutfağından ve özel yemeklerinden 5 dakikalık çekim yapıldı. KDV\'siz ödeme elden alındı.'
  },
  {
    id: 'shoot-3',
    leadId: 'lead-4',
    companyName: 'Akdeniz Zeytinyağları Fabrikası',
    ownerName: 'Kemal Akdeniz',
    phone: '0533 555 12 34',
    address: 'Atatürk Bulvarı No: 201, Çankaya/Ankara',
    scheduledTime: '16:00',
    confirmerId: '5',
    confirmerName: 'Ayşe Yıldız',
    status: 'scheduled'
  }
];

export const INITIAL_DAILY_REPORTS: DailyReport[] = [
  {
    id: 'report-1',
    date: '2026-06-29',
    submittedBy: 'Can Arslan (Muhabir)',
    hotelExpense: 2500,
    fuelExpense: 1800,
    reporterCommission: 1500,
    foodExpense: 850,
    otherExpense: 300,
    otherExpenseNotes: 'Kamera için yedek pil ve şarj kablosu',
    shootsCompletedCount: 4,
    totalRevenue: 58680, // e.g. previous day
    netProfit: 51730
  }
];

export const INITIAL_MESSAGES: AppMessage[] = [
  // Sales group (Satış Ekibi Grubu)
  {
    id: 'm-1',
    groupId: 'sales',
    senderName: 'Murat Şen (Yönetici)',
    senderRole: 'confirmation',
    text: 'Arkadaşlar günaydın! Bugünün hedef bölgesi: 📍 ANKARA ÇANKAYA. Bölgedeki tüm potansiyel işletmeleri arıyoruz. Haydi bereketli işler!',
    timestamp: '09:00',
    isSystem: false
  },
  {
    id: 'm-2',
    groupId: 'sales',
    senderName: 'Esra Kaya',
    senderRole: 'sales',
    text: 'Günaydın Murat Bey, listemizi hazırladık aramalara başlıyoruz. 👍',
    timestamp: '09:05',
    isSystem: false
  },
  {
    id: 'm-3',
    groupId: 'sales',
    senderName: 'Esra Kaya',
    senderRole: 'sales',
    text: 'Yeni Satış Girişi! 📣 Tekno Doğa Kamp Malzemeleri ikna edildi, detayları forma girdim komfirme grubuna düştü.',
    timestamp: '09:16',
    isSystem: true
  },
  {
    id: 'm-4',
    groupId: 'sales',
    senderName: 'Caner Demir',
    senderRole: 'sales',
    text: 'Gourmet Lezzet Restoran ile görüşüyorum, çok olumlular.',
    timestamp: '10:15',
    isSystem: false
  },
  
  // Confirmation group (Komfirme Grubu)
  {
    id: 'm-5',
    groupId: 'confirmation',
    senderName: 'Sistem',
    senderRole: 'system',
    text: '🆕 Esra Kaya yeni bir iş ekledi: "Tekno Doğa Kamp Malzemeleri" - Teyit bekleniyor.',
    timestamp: '09:15',
    isSystem: true
  },
  {
    id: 'm-6',
    groupId: 'confirmation',
    senderName: 'Murat Şen',
    senderRole: 'confirmation',
    text: 'Tekno Doğa aranıp teyit edildi. Bilgiler teyitlendi. Çekim saati: 13:00 olarak kararlaştırıldı. Saha ekibi grubuna iletildi.',
    timestamp: '09:30',
    isSystem: false
  },
  {
    id: 'm-7',
    groupId: 'confirmation',
    senderName: 'Sistem',
    senderRole: 'system',
    text: '🆕 Esra Kaya yeni bir iş ekledi: "Gourmet Lezzet Restoran" - Teyit bekleniyor.',
    timestamp: '10:30',
    isSystem: true
  },
  {
    id: 'm-8',
    groupId: 'confirmation',
    senderName: 'Murat Şen',
    senderRole: 'confirmation',
    text: 'Gourmet Lezzet onaylandı. Saat 14:30 için anlaşıldı.',
    timestamp: '10:45',
    isSystem: false
  },

  // Field group (Saha Ekibi Grubu)
  {
    id: 'm-9',
    groupId: 'field',
    senderName: 'Murat Şen (Yönetici)',
    senderRole: 'confirmation',
    text: 'Saha Ekibi merhaba! 🎥 Bugün Çankaya bölgesindeyiz. Çekim Listesi:\n1) 13:00 - Tekno Doğa Kamp Malzemeleri\n2) 14:30 - Gourmet Lezzet Restoran\n3) 16:00 - Akdeniz Zeytinyağları Fabrikası',
    timestamp: '11:50',
    isSystem: false
  },
  {
    id: 'm-10',
    groupId: 'field',
    senderName: 'Can Arslan (Muhabir)',
    senderRole: 'field',
    text: 'Aldık listeyi Murat Bey, yoldayız ekiple birlikte. 🚗🎥',
    timestamp: '11:55',
    isSystem: false
  },
  {
    id: 'm-11',
    groupId: 'field',
    senderName: 'Can Arslan (Muhabir)',
    senderRole: 'field',
    text: 'Tekno Doğa Kamp Çekimi Tamamlandı! ✅\nSüre: 3 Dakika\nÖdeme: 17,604 TL (KDV Dahil) nakit/havale alındı. Sıradaki çekime geçiyoruz.',
    timestamp: '13:50',
    isSystem: true
  },
  {
    id: 'm-12',
    groupId: 'field',
    senderName: 'Can Arslan (Muhabir)',
    senderRole: 'field',
    text: 'Gourmet Lezzet Çekimi Bitti! ✅\nSüre: 5 Dakika\nÖdeme: 24,450 TL (KDV\'siz) tahsil edildi. Akdeniz Zeytinyağları\'na geçiyoruz.',
    timestamp: '15:20',
    isSystem: true
  }
];

// LocalStorage helpers to load and save states
export const getStoredData = () => {
  if (typeof window === 'undefined') {
    return {
      users: INITIAL_USERS,
      leads: INITIAL_LEADS,
      shoots: INITIAL_SHOOTS,
      reports: INITIAL_DAILY_REPORTS,
      messages: INITIAL_MESSAGES,
      targetRegion: 'Ankara Çankaya'
    };
  }

  const users = localStorage.getItem('pt_users');
  const leads = localStorage.getItem('pt_leads');
  const shoots = localStorage.getItem('pt_shoots');
  const reports = localStorage.getItem('pt_reports');
  const messages = localStorage.getItem('pt_messages');
  const targetRegion = localStorage.getItem('pt_target_region') || 'Ankara Çankaya';

  return {
    users: users ? JSON.parse(users) : INITIAL_USERS,
    leads: leads ? JSON.parse(leads) : INITIAL_LEADS,
    shoots: shoots ? JSON.parse(shoots) : INITIAL_SHOOTS,
    reports: reports ? JSON.parse(reports) : INITIAL_DAILY_REPORTS,
    messages: messages ? JSON.parse(messages) : INITIAL_MESSAGES,
    targetRegion
  };
};

export const saveStoredData = (data: {
  users?: User[];
  leads?: SalesLead[];
  shoots?: ShootSession[];
  reports?: DailyReport[];
  messages?: AppMessage[];
  targetRegion?: string;
}) => {
  if (typeof window === 'undefined') return;

  if (data.users) localStorage.setItem('pt_users', JSON.stringify(data.users));
  if (data.leads) localStorage.setItem('pt_leads', JSON.stringify(data.leads));
  if (data.shoots) localStorage.setItem('pt_shoots', JSON.stringify(data.shoots));
  if (data.reports) localStorage.setItem('pt_reports', JSON.stringify(data.reports));
  if (data.messages) localStorage.setItem('pt_messages', JSON.stringify(data.messages));
  if (data.targetRegion) localStorage.setItem('pt_target_region', data.targetRegion);
};
