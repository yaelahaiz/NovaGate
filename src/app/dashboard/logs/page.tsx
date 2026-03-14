'use client';

import { useState, useMemo } from 'react';
import { 
  ClipboardList, 
  Search, 
  Filter, 
  Download, 
  Calendar,
  Clock,
  User,
  MapPin,
  Timer,
  List
} from 'lucide-react';
import { cn, formatDateTime, formatTime, formatDuration } from '@/lib/utils';
import { accessLogs as initialLogs } from '@/lib/data';
import { AccessLog, AccessResult, InstitutionType } from '@/types';

interface Session {
  id: string;
  userName: string;
  rfidUid: string;
  locationName: string;
  institution: InstitutionType;
  entryTime: string;
  exitTime?: string;
  duration?: number; // in minutes
  status: 'in_progress' | 'completed';
}

export default function LogsPage() {
  const [logs] = useState(initialLogs);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterResult, setFilterResult] = useState<AccessResult | 'all'>('all');
  const [filterInstitution, setFilterInstitution] = useState<InstitutionType | 'all'>('all');
  const [filterLocation, setFilterLocation] = useState('all');
  const [viewMode, setViewMode] = useState<'sessions' | 'raw'>('sessions');

  // Group logs into sessions (pairing masuk/keluar)
  const sessions = useMemo(() => {
    // Sort logs by time
    const sortedLogs = [...logs].sort((a, b) => 
      new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
    );

    const sessionList: Session[] = [];
    const userSessions: Record<string, Session> = {};

    sortedLogs.forEach(log => {
      if (log.result !== 'granted') return; // Skip denied access

      const userKey = `${log.rfidUid}-${log.locationName}`;
      
      if (log.accessType === 'masuk') {
        // Start new session
        userSessions[userKey] = {
          id: log.id,
          userName: log.userName,
          rfidUid: log.rfidUid,
          locationName: log.locationName,
          institution: log.institution,
          entryTime: log.dateTime,
          status: 'in_progress'
        };
      } else if (log.accessType === 'keluar' && userSessions[userKey]) {
        // Close existing session
        const session = userSessions[userKey];
        const entryDate = new Date(session.entryTime);
        const exitDate = new Date(log.dateTime);
        const duration = Math.round((exitDate.getTime() - entryDate.getTime()) / 60000);

        sessionList.push({
          ...session,
          exitTime: log.dateTime,
          duration: duration > 0 ? duration : undefined,
          status: 'completed'
        });

        delete userSessions[userKey];
      }
    });

    // Add in-progress sessions
    Object.values(userSessions).forEach(session => {
      sessionList.push(session);
    });

    return sessionList.sort((a, b) => 
      new Date(b.entryTime).getTime() - new Date(a.entryTime).getTime()
    );
  }, [logs]);

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = session.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          session.rfidUid.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          session.locationName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesInstitution = filterInstitution === 'all' || session.institution === filterInstitution;
    const matchesLocation = filterLocation === 'all' || session.locationName === filterLocation;
    const matchesStatus = filterResult === 'all' || 
      (filterResult === 'granted' && session.status === 'completed') ||
      (filterResult === 'denied' && session.status === 'in_progress');
    return matchesSearch && matchesInstitution && matchesLocation;
  });

  const uniqueLocations = Array.from(new Set(logs.map(l => l.locationName)));

  // Calculate stats
  const completedSessions = filteredSessions.filter(s => s.status === 'completed');
  const inProgressSessions = filteredSessions.filter(s => s.status === 'in_progress');
  const averageDuration = completedSessions.length > 0
    ? Math.round(completedSessions.reduce((sum, s) => sum + (s.duration || 0), 0) / completedSessions.length)
    : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Riwayat Akses</h1>
          <p className="text-slate-500 text-sm">Log sesi masuk dan keluar</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </button>
        </div>
      </div>

      {/* View Toggle */}
      <div className="card p-1 inline-flex">
        <button
          onClick={() => setViewMode('sessions')}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
            viewMode === 'sessions' 
              ? 'bg-primary-600 text-white' 
              : 'text-slate-600 hover:bg-slate-100'
          )}
        >
          <List className="w-4 h-4" />
          Sesi
        </button>
        <button
          onClick={() => setViewMode('raw')}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
            viewMode === 'raw' 
              ? 'bg-primary-600 text-white' 
              : 'text-slate-600 hover:bg-slate-100'
          )}
        >
          <ClipboardList className="w-4 h-4" />
          Log RAW
        </button>
      </div>

      {/* Session Stats */}
      {viewMode === 'sessions' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success-100 rounded-lg">
                <Clock className="w-5 h-5 text-success-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Sesi Selesai</p>
                <p className="text-xl font-bold text-slate-900">{completedSessions.length}</p>
              </div>
            </div>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning-100 rounded-lg">
                <Timer className="w-5 h-5 text-warning-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Sedang Berlangsung</p>
                <p className="text-xl font-bold text-slate-900">{inProgressSessions.length}</p>
              </div>
            </div>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-100 rounded-lg">
                <Clock className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Rata-rata Durasi</p>
                <p className="text-xl font-bold text-slate-900">{averageDuration} menit</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari nama, UID, atau lokasi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10"
            />
          </div>

          {/* Location Filter */}
          <select
            value={filterLocation}
            onChange={(e) => setFilterLocation(e.target.value)}
            className="input w-auto"
          >
            <option value="all">Semua Lokasi</option>
            {uniqueLocations.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>

          {/* Institution Filter */}
          <select
            value={filterInstitution}
            onChange={(e) => setFilterInstitution(e.target.value as InstitutionType | 'all')}
            className="input w-auto"
          >
            <option value="all">Semua Institusi</option>
            <option value="gereja">Gereja</option>
            <option value="prodi">Program Studi</option>
          </select>
        </div>
      </div>

      {/* Sessions Table (New View) */}
      {viewMode === 'sessions' && (
        <div className="card overflow-hidden">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Lokasi</th>
                  <th>Jam Masuk</th>
                  <th>Jam Keluar</th>
                  <th>Durasi</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredSessions.map((session) => (
                  <tr key={session.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{session.userName}</p>
                          <p className="text-xs text-slate-500 font-mono">{session.rfidUid}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="text-sm">{session.locationName}</span>
                      </div>
                    </td>
                    <td>
                      <span className="text-sm font-medium text-slate-900">
                        {formatTime(session.entryTime)}
                      </span>
                    </td>
                    <td>
                      {session.exitTime ? (
                        <span className="text-sm text-slate-900">
                          {formatTime(session.exitTime)}
                        </span>
                      ) : (
                        <span className="text-sm text-slate-400">-</span>
                      )}
                    </td>
                    <td>
                      {session.duration ? (
                        <span className="text-sm text-slate-600">
                          {formatDuration(session.duration)}
                        </span>
                      ) : session.status === 'in_progress' ? (
                        <span className="text-sm text-warning-600 flex items-center gap-1">
                          <Timer className="w-3 h-3" />
                          Berlangsung
                        </span>
                      ) : (
                        <span className="text-sm text-slate-400">-</span>
                      )}
                    </td>
                    <td>
                      <span className={cn(
                        'badge',
                        session.status === 'completed' ? 'badge-success' : 'badge-warning'
                      )}>
                        {session.status === 'completed' ? 'Selesai' : 'Berlangsung'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="p-4 border-t border-slate-200">
            <p className="text-sm text-slate-500">
              Menampilkan {filteredSessions.length} sesi
            </p>
          </div>
        </div>
      )}

      {/* Raw Logs Table (Old View) */}
      {viewMode === 'raw' && (
        <div className="card overflow-hidden">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Waktu</th>
                  <th>Pengguna</th>
                  <th>Lokasi</th>
                  <th>Jenis</th>
                  <th>Hasil</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td>
                      <div>
                        <p className="font-medium text-slate-900 text-sm">
                          {formatDateTime(log.dateTime)}
                        </p>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-primary-600" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 text-sm">{log.userName}</p>
                          <p className="text-xs text-slate-500 font-mono">{log.rfidUid}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="text-sm">{log.locationName}</span>
                      </div>
                    </td>
                    <td>
                      <span className={cn(
                        'badge',
                        log.accessType === 'masuk' ? 'badge-info' : 'badge-warning'
                      )}>
                        {log.accessType === 'masuk' ? 'Masuk' : 'Keluar'}
                      </span>
                    </td>
                    <td>
                      <span className={cn(
                        'badge',
                        log.result === 'granted' ? 'badge-success' : 'badge-danger'
                      )}>
                        {log.result === 'granted' ? 'Diterima' : 'Ditolak'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-slate-200">
            <p className="text-sm text-slate-500">
              Menampilkan {logs.length} log
            </p>
          </div>
        </div>
      )}

      {/* No Results */}
      {filteredSessions.length === 0 && viewMode === 'sessions' && (
        <div className="card p-12 text-center">
          <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Tidak ada sesi</h3>
          <p className="text-slate-500">Coba ubah filter atau kata kunci pencarian</p>
        </div>
      )}
    </div>
  );
}
