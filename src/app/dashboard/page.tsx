'use client';

import { useState, useEffect } from 'react';
import { 
  DoorOpen, 
  MapPin, 
  Users, 
  Footprints, 
  CheckCircle, 
  XCircle, 
  Lock, 
  Unlock,
  AlertTriangle,
  Activity,
  Clock,
  RefreshCw,
  ChevronRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { cn, formatRelativeTime, getDoorStatusColor, getDeviceStatusColor, getAccessResultColor } from '@/lib/utils';
import { dashboardStats, hourlyAccess, activityEvents, devices, accessLogs } from '@/lib/data';

const statusColors = {
  success: '#22c55e',
  warning: '#eab308',
  danger: '#ef4444',
  primary: '#0ea5e9',
  neutral: '#64748b',
};

export default function DashboardPage() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentStats, setCurrentStats] = useState(dashboardStats);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  // Pie chart data for access results
  const accessPieData = [
    { name: 'Berhasil', value: currentStats.successfulAccess, color: statusColors.success },
    { name: 'Ditolak', value: currentStats.deniedAccess, color: statusColors.danger },
  ];

  // Door status data
  const doorStatusData = [
    { name: 'Terkunci', value: currentStats.doorsLocked, color: statusColors.success },
    { name: 'Terbuka', value: currentStats.doorsOpen, color: statusColors.primary },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500 text-sm">Monitoring sistem akses pintu RFID</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">
            Terakhir diperbarui: {new Date().toLocaleTimeString('id-ID')}
          </span>
          <button 
            onClick={handleRefresh}
            className={cn(
              'p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors',
              isRefreshing && 'animate-spin'
            )}
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Devices */}
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Perangkat</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{currentStats.totalDevices}</p>
            </div>
            <div className="p-3 bg-primary-100 rounded-xl">
              <DoorOpen className="w-6 h-6 text-primary-600" />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs">
            <span className="flex items-center gap-1 text-success-600">
              <span className="w-2 h-2 bg-success-500 rounded-full"></span>
              {devices.filter(d => d.deviceStatus === 'online').length} online
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500">
              {devices.filter(d => d.deviceStatus === 'offline').length} offline
            </span>
          </div>
        </div>

        {/* Total Locations */}
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Lokasi</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{currentStats.totalLocations}</p>
            </div>
            <div className="p-3 bg-cyan-100 rounded-xl">
              <MapPin className="w-6 h-6 text-cyan-600" />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs">
            <span className="text-slate-500">
              {locations.filter(l => l.institution === 'gereja').length} Gereja
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500">
              {locations.filter(l => l.institution === 'prodi').length} Prodi
            </span>
          </div>
        </div>

        {/* Total Members */}
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Member</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{currentStats.totalMembers}</p>
            </div>
            <div className="p-3 bg-success-100 rounded-xl">
              <Users className="w-6 h-6 text-success-600" />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs">
            <span className="text-success-600">
              {users.filter(u => u.cardStatus === 'active').length} aktif
            </span>
          </div>
        </div>

        {/* Today's Access */}
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Akses Hari Ini</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{currentStats.todayAccess}</p>
            </div>
            <div className="p-3 bg-warning-100 rounded-xl">
              <Footprints className="w-6 h-6 text-warning-600" />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 text-success-600">
              <CheckCircle className="w-3 h-3" />
              {currentStats.successfulAccess}
            </span>
            <span className="flex items-center gap-1 text-danger-600">
              <XCircle className="w-3 h-3" />
              {currentStats.deniedAccess}
            </span>
          </div>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Door Status */}
        <div className="card p-4 flex items-center gap-4">
          <div className="p-2 bg-success-100 rounded-lg">
            <Lock className="w-5 h-5 text-success-600" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Pintu Terkunci</p>
            <p className="text-xl font-bold text-slate-900">{currentStats.doorsLocked}</p>
          </div>
        </div>

        <div className="card p-4 flex items-center gap-4">
          <div className="p-2 bg-primary-100 rounded-lg">
            <Unlock className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Pintu Terbuka</p>
            <p className="text-xl font-bold text-slate-900">{currentStats.doorsOpen}</p>
          </div>
        </div>

        <div className="card p-4 flex items-center gap-4">
          <div className="p-2 bg-success-100 rounded-lg">
            <CheckCircle className="w-5 h-5 text-success-600" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Akses Berhasil</p>
            <p className="text-xl font-bold text-slate-900">
              {Math.round((currentStats.successfulAccess / currentStats.todayAccess) * 100)}%
            </p>
          </div>
        </div>

        <div className="card p-4 flex items-center gap-4">
          <div className="p-2 bg-danger-100 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-danger-600" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Akses Ditolak</p>
            <p className="text-xl font-bold text-slate-900">
              {Math.round((currentStats.deniedAccess / currentStats.todayAccess) * 100)}%
            </p>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Access Activity Chart */}
        <div className="card p-5 lg:col-span-2">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Aktivitas Akses per Jam</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyAccess}>
                <defs>
                  <linearGradient id="colorSuccessful" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={statusColors.success} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={statusColors.success} stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorDenied" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={statusColors.danger} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={statusColors.danger} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="hour" 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  axisLine={{ stroke: '#e2e8f0' }}
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  axisLine={{ stroke: '#e2e8f0' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="successful" 
                  stroke={statusColors.success} 
                  fillOpacity={1} 
                  fill="url(#colorSuccessful)" 
                  name="Berhasil"
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  dataKey="denied" 
                  stroke={statusColors.danger} 
                  fillOpacity={1} 
                  fill="url(#colorDenied)" 
                  name="Ditolak"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Access Distribution Pie Chart */}
        <div className="card p-5">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Distribusi Akses</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={accessPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {accessPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            {accessPieData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-slate-600">
                  {item.name}: {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Activity Feed */}
        <div className="card">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary-600" />
              Aktivitas Realtime
            </h3>
            <span className="flex items-center gap-1 text-xs text-success-600">
              <span className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></span>
              Live
            </span>
          </div>
          <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            {activityEvents.map((event) => (
              <div key={event.id} className="p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className={cn(
                    'p-2 rounded-lg',
                    event.type === 'access_granted' && 'bg-success-100',
                    event.type === 'access_denied' && 'bg-danger-100',
                    event.type === 'door_opened' && 'bg-primary-100',
                    event.type === 'door_closed' && 'bg-slate-100',
                    event.type === 'card_detected' && 'bg-cyan-100',
                    event.type === 'alarm' && 'bg-warning-100'
                  )}>
                    {event.type === 'access_granted' && <CheckCircle className="w-4 h-4 text-success-600" />}
                    {event.type === 'access_denied' && <XCircle className="w-4 h-4 text-danger-600" />}
                    {event.type === 'door_opened' && <Unlock className="w-4 h-4 text-primary-600" />}
                    {event.type === 'door_closed' && <Lock className="w-4 h-4 text-slate-600" />}
                    {event.type === 'card_detected' && <Activity className="w-4 h-4 text-cyan-600" />}
                    {event.type === 'alarm' && <AlertTriangle className="w-4 h-4 text-warning-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900">{event.message}</p>
                    <p className="text-xs text-slate-500">{event.locationName}</p>
                    {event.userName && (
                      <p className="text-xs text-primary-600 mt-0.5">{event.userName}</p>
                    )}
                  </div>
                  <span className="text-xs text-slate-400 whitespace-nowrap">
                    {formatRelativeTime(event.timestamp)}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-slate-100">
            <button className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center justify-center gap-1">
              Lihat Semua Aktivitas
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Device Status Panel */}
        <div className="card">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <DoorOpen className="w-5 h-5 text-primary-600" />
              Status Perangkat
            </h3>
            <span className="text-sm text-slate-500">
              {devices.filter(d => d.deviceStatus === 'online').length}/{devices.length} online
            </span>
          </div>
          <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            {devices.map((device) => (
              <div key={device.id} className="p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'p-2 rounded-lg',
                      device.deviceStatus === 'online' && 'bg-success-100',
                      device.deviceStatus === 'offline' && 'bg-slate-100',
                      device.deviceStatus === 'maintenance' && 'bg-warning-100'
                    )}>
                      <DoorOpen className={cn(
                        'w-4 h-4',
                        device.deviceStatus === 'online' && 'text-success-600',
                        device.deviceStatus === 'offline' && 'text-slate-400',
                        device.deviceStatus === 'maintenance' && 'text-warning-600'
                      )} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{device.locationName}</p>
                      <p className="text-xs text-slate-500">{device.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={cn(
                      'badge',
                      device.doorStatus === 'locked' && 'badge-success',
                      device.doorStatus === 'unlocked' && 'badge-warning',
                      device.doorStatus === 'open' && 'badge-info',
                      device.doorStatus === 'forced_open' && 'badge-danger'
                    )}>
                      {device.doorStatus === 'locked' && 'Terkunci'}
                      {device.doorStatus === 'unlocked' && 'Terbuka'}
                      {device.doorStatus === 'open' && 'Dibuka'}
                      {device.doorStatus === 'forced_open' && 'Paksa'}
                    </span>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1 justify-end">
                      <Clock className="w-3 h-3" />
                      {formatRelativeTime(device.lastSeen)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-slate-100">
            <button className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center justify-center gap-1">
              Lihat Semua Perangkat
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Import missing data
import { locations, users } from '@/lib/data';
