import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function formatDateTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatRelativeTime(date: string | Date): string {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'baru saja';
  if (diffMins < 60) return `${diffMins} menit lalu`;
  if (diffHours < 24) return `${diffHours} jam lalu`;
  if (diffDays < 7) return `${diffDays} hari lalu`;
  return formatDate(date);
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} menit`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) return `${hours} jam`;
  return `${hours} jam ${mins} menit`;
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function getDoorStatusColor(status: string): string {
  switch (status) {
    case 'locked':
      return 'success';
    case 'unlocked':
      return 'warning';
    case 'open':
      return 'primary';
    case 'forced_open':
      return 'danger';
    default:
      return 'neutral';
  }
}

export function getDeviceStatusColor(status: string): string {
  switch (status) {
    case 'online':
      return 'success';
    case 'offline':
      return 'neutral';
    case 'maintenance':
      return 'warning';
    default:
      return 'neutral';
  }
}

export function getCardStatusColor(status: string): string {
  switch (status) {
    case 'active':
      return 'success';
    case 'inactive':
      return 'neutral';
    case 'blocked':
      return 'danger';
    default:
      return 'neutral';
  }
}

export function getAccessResultColor(result: string): string {
  switch (result) {
    case 'granted':
      return 'success';
    case 'denied':
      return 'danger';
    default:
      return 'neutral';
  }
}

export function getUserCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    staff: 'Staff',
    pengurus_gereja: 'Pengurus Gereja',
    dosen: 'Dosen',
    mahasiswa: 'Mahasiswa',
    operator: 'Operator',
    tamu: 'Tamu',
  };
  return labels[category] || category;
}

export function getInstitutionLabel(type: string): string {
  const labels: Record<string, string> = {
    gereja: 'Gereja',
    prodi: 'Program Studi',
  };
  return labels[type] || type;
}

export function getDenialReasonLabel(reason: string): string {
  const labels: Record<string, string> = {
    kartu_tidak_terdaftar: 'Kartu Tidak Terdaftar',
    kartu_expired: 'Kartu Expired',
    tidak_otorisasi: 'Tidak Otorisasi',
    waktu_tidak_izinkan: 'Waktu Tidak Izinkan',
    kartu_diblokir: 'Kartu Diblokir',
  };
  return labels[reason] || reason;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}
