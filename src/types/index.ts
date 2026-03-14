export type UserRole = 'super_admin' | 'admin' | 'operator';

export type InstitutionType = 'gereja' | 'prodi';

export type DoorStatus = 'locked' | 'unlocked' | 'open' | 'forced_open';

export type DeviceStatus = 'online' | 'offline' | 'maintenance';

export type CardStatus = 'active' | 'inactive' | 'blocked';

export type UserCategory = 'staff' | 'pengurus_gereja' | 'dosen' | 'mahasiswa' | 'operator' | 'tamu';

export type AccessResult = 'granted' | 'denied';

export type AccessType = 'masuk' | 'keluar';

export type DenialReason = 'kartu_tidak_terdaftar' | 'kartu_expired' | 'tidak_otorisasi' | 'waktu_tidak_izinkan' | 'kartu_diblokir';

export interface User {
  id: string;
  name: string;
  memberId: string;
  rfidUid: string;
  category: UserCategory;
  institution: InstitutionType;
  allowedLocations: string[];
  cardStatus: CardStatus;
  photoUrl?: string;
  registrationDate: string;
  email?: string;
  phone?: string;
}

export interface Location {
  id: string;
  name: string;
  institution: InstitutionType;
  building: string;
  floor: string;
  room: string;
  doorName: string;
  deviceStatus: DeviceStatus;
  userCount: number;
}

export interface Device {
  id: string;
  name: string;
  locationId: string;
  locationName: string;
  institution: InstitutionType;
  doorStatus: DoorStatus;
  deviceStatus: DeviceStatus;
  lastSeen: string;
  rfidReaderStatus: 'active' | 'inactive' | 'error';
  magneticLockStatus: 'locked' | 'unlocked' | 'error';
  microcontrollerConnection: 'connected' | 'disconnected' | 'error';
  temperature?: number;
}

export interface AccessLog {
  id: string;
  dateTime: string;
  userName: string;
  userId: string;
  rfidUid: string;
  locationName: string;
  institution: InstitutionType;
  accessType: AccessType;
  result: AccessResult;
  denialReason?: DenialReason;
  duration?: number; // in minutes
  deviceId: string;
}

export interface ActivityEvent {
  id: string;
  timestamp: string;
  type: 'card_detected' | 'access_granted' | 'access_denied' | 'door_opened' | 'door_closed' | 'alarm';
  message: string;
  locationName: string;
  userName?: string;
  rfidUid?: string;
}

export interface DashboardStats {
  totalDevices: number;
  totalLocations: number;
  totalMembers: number;
  todayAccess: number;
  successfulAccess: number;
  deniedAccess: number;
  doorsOpen: number;
  doorsLocked: number;
  activeAlerts: number;
}

export interface HourlyAccess {
  hour: string;
  successful: number;
  denied: number;
}

export interface ReportData {
  dailyStats: {
    date: string;
    total: number;
    granted: number;
    denied: number;
  }[];
  topUsers: {
    userName: string;
    accessCount: number;
  }[];
  topLocations: {
    locationName: string;
    accessCount: number;
  }[];
  deniedPercentage: number;
  averageDuration: number;
}

export interface SystemSettings {
  institutionName: string;
  institutionType: InstitutionType;
  defaultAccessHours: {
    start: string;
    end: string;
  };
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  theme: 'light' | 'dark' | 'system';
}
