/**
 * Types for Patronlarla Türkiye Management System
 */

export type UserRole = 'admin' | 'sales' | 'confirmation' | 'field';

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  active: boolean;
  password?: string; // used for verification
}

export interface SalesLead {
  id: string;
  companyName: string;      // Firma ismi
  ownerName: string;        // İşletme sahibi/ismi
  phone: string;            // İletişim numarası
  address: string;          // Adresi
  saleAmount: number;       // Teklif edilen/Satılan miktar (e.g., standard price or agreed price)
  salespersonId: string;    // Satan personelin ID'si
  salespersonName: string;  // Satan personelin adı
  targetRegion: string;     // Aranılan bölge (e.g. Ankara Çankaya)
  createdAt: string;        // Oluşturulma tarihi
  status: 'pending' | 'confirmed' | 'rejected';
  rejectionReason?: string;
  scheduledTime?: string;   // Teyit edilmiş çekim saati (e.g. 14:00)
}

export interface ShootSession {
  id: string;
  leadId: string;
  companyName: string;
  ownerName: string;
  phone: string;
  address: string;
  scheduledTime: string;    // e.g. "14:00"
  confirmerId: string;      // Onaylayan yönetici ID
  confirmerName: string;    // Onaylayan yönetici adı
  status: 'scheduled' | 'completed' | 'cancelled';
  minutes?: number;         // Çekilen/alınan dakika (e.g. 10 dakika)
  pricePerMinute?: number;  // Dakika ücreti (varsayılan: 4890 TL)
  kdvIncluded?: boolean;    // KDV dahil mi hariç mi
  finalAmount?: number;     // Nihai toplam tutar (dakika * 4890 + %20 KDV veya KDV'siz)
  reporterName?: string;    // Çekimi yapan muhabir adı
  completedAt?: string;     // Tamamlanma tarihi
  notes?: string;           // Çekim notları
}

export interface DailyReport {
  id: string;
  date: string;              // Rapor tarihi (YYYY-MM-DD)
  submittedBy: string;       // Saha/Muhabir ismi
  hotelExpense: number;      // Otel Gideri
  fuelExpense: number;       // Yakıt Gideri
  reporterCommission: number;// Muhabir Primi
  foodExpense: number;       // Yemek Ödemesi
  otherExpense: number;      // Diğer Giderler (pil, vb.)
  otherExpenseNotes: string; // Diğer gider açıklaması
  shootsCompletedCount: number; // Çekilen film sayısı
  totalRevenue: number;      // O günkü çekimlerden kazanılan toplam ciro
  netProfit: number;         // Toplam Ciro - Toplam Gider
}

export interface AppGroup {
  id: 'sales' | 'confirmation' | 'field';
  name: string;
  description: string;
}

export interface AppMessage {
  id: string;
  groupId: 'sales' | 'confirmation' | 'field';
  senderName: string;
  senderRole: string;
  text: string;
  timestamp: string;
  isSystem?: boolean;
}
