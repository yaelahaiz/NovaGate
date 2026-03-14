'use client';

import { useState } from 'react';
import { 
  DoorOpen, 
  Lock, 
  Unlock, 
  RefreshCw, 
  Search, 
  Filter,
  MoreVertical,
  Wifi,
  WifiOff,
  Thermometer,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Power,
  Settings
} from 'lucide-react';
import { cn, formatRelativeTime, getDoorStatusColor, getDeviceStatusColor } from '@/lib/utils';
import { devices as initialDevices } from '@/lib/data';
import { Device } from '@/types';

export default function DevicesPage() {
  const [devices, setDevices] = useState(initialDevices);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterInstitution, setFilterInstitution] = useState('all');
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const handleLock = (deviceId: string) => {
    setDevices(devices.map(d => 
      d.id === deviceId 
        ? { ...d, doorStatus: 'locked', magneticLockStatus: 'locked' as const }
        : d
    ));
  };

  const handleUnlock = (deviceId: string) => {
    setDevices(devices.map(d => 
      d.id === deviceId 
        ? { ...d, doorStatus: 'unlocked', magneticLockStatus: 'unlocked' as const }
        : d
    ));
  };

  const filteredDevices = devices.filter(device => {
    const matchesSearch = device.locationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          device.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || device.deviceStatus === filterStatus;
    const matchesInstitution = filterInstitution === 'all' || device.institution === filterInstitution;
    return matchesSearch && matchesStatus && matchesInstitution;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Monitoring Pintu</h1>
          <p className="text-slate-500 text-sm">Kelola dan pantau status perangkat door lock</p>
        </div>
        <button 
          onClick={handleRefresh}
          className={cn(
            'btn btn-secondary',
            isRefreshing && 'animate-spin'
          )}
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari pintu atau lokasi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input w-auto"
            >
              <option value="all">Semua Status</option>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>

          {/* Institution Filter */}
          <select
            value={filterInstitution}
            onChange={(e) => setFilterInstitution(e.target.value)}
            className="input w-auto"
          >
            <option value="all">Semua Institusi</option>
            <option value="gereja">Gereja</option>
            <option value="prodi">Program Studi</option>
          </select>
        </div>
      </div>

      {/* Devices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDevices.map((device) => (
          <div key={device.id} className="card p-5 card-hover">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={cn(
                  'p-2.5 rounded-xl',
                  device.deviceStatus === 'online' && 'bg-success-100',
                  device.deviceStatus === 'offline' && 'bg-slate-100',
                  device.deviceStatus === 'maintenance' && 'bg-warning-100'
                )}>
                  <DoorOpen className={cn(
                    'w-5 h-5',
                    device.deviceStatus === 'online' && 'text-success-600',
                    device.deviceStatus === 'offline' && 'text-slate-400',
                    device.deviceStatus === 'maintenance' && 'text-warning-600'
                  )} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{device.locationName}</h3>
                  <p className="text-xs text-slate-500">{device.id}</p>
                </div>
              </div>
              <button className="p-1 hover:bg-slate-100 rounded">
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Status Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className={cn(
                'badge',
                device.deviceStatus === 'online' && 'badge-success',
                device.deviceStatus === 'offline' && 'badge-neutral',
                device.deviceStatus === 'maintenance' && 'badge-warning'
              )}>
                {device.deviceStatus === 'online' && <Wifi className="w-3 h-3 mr-1" />}
                {device.deviceStatus === 'offline' && <WifiOff className="w-3 h-3 mr-1" />}
                {device.deviceStatus}
              </span>
              <span className={cn(
                'badge',
                device.doorStatus === 'locked' && 'badge-success',
                device.doorStatus === 'unlocked' && 'badge-warning',
                device.doorStatus === 'open' && 'badge-info',
                device.doorStatus === 'forced_open' && 'badge-danger'
              )}>
                {device.doorStatus === 'locked' && <Lock className="w-3 h-3 mr-1" />}
                {device.doorStatus === 'unlocked' && <Unlock className="w-3 h-3 mr-1" />}
                {device.doorStatus === 'open' && <DoorOpen className="w-3 h-3 mr-1" />}
                {device.doorStatus === 'forced_open' && <AlertTriangle className="w-3 h-3 mr-1" />}
                {device.doorStatus === 'locked' && 'Terkunci'}
                {device.doorStatus === 'unlocked' && 'Terbuka'}
                {device.doorStatus === 'open' && 'Dibuka'}
                {device.doorStatus === 'forced_open' && 'Paksa'}
              </span>
            </div>

            {/* Device Info */}
            <div className="space-y-2 text-sm mb-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Institusi</span>
                <span className="font-medium text-slate-900 capitalize">{device.institution}</span>
              </div>
              {device.temperature && (
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Thermometer className="w-3 h-3" />
                    Suhu
                  </span>
                  <span className="font-medium text-slate-900">{device.temperature}°C</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Last Seen
                </span>
                <span className="font-medium text-slate-900 text-xs">
                  {formatRelativeTime(device.lastSeen)}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button 
                onClick={() => setSelectedDevice(device)}
                className="btn btn-secondary btn-sm flex-1"
              >
                <Eye className="w-3 h-3 mr-1" />
                Detail
              </button>
              {device.deviceStatus === 'online' && (
                <>
                  <button 
                    onClick={() => handleLock(device.id)}
                    className="btn btn-primary btn-sm"
                    disabled={device.doorStatus === 'locked'}
                  >
                    <Lock className="w-3 h-3" />
                  </button>
                  <button 
                    onClick={() => handleUnlock(device.id)}
                    className="btn btn-secondary btn-sm"
                    disabled={device.doorStatus !== 'locked'}
                  >
                    <Unlock className="w-3 h-3" />
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredDevices.length === 0 && (
        <div className="card p-12 text-center">
          <DoorOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Tidak ada perangkat</h3>
          <p className="text-slate-500">Coba ubah filter atau kata kunci pencarian</p>
        </div>
      )}

      {/* Device Detail Modal */}
      {selectedDevice && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{selectedDevice.locationName}</h2>
                  <p className="text-sm text-slate-500">{selectedDevice.name}</p>
                </div>
                <button 
                  onClick={() => setSelectedDevice(null)}
                  className="p-2 hover:bg-slate-100 rounded-lg"
                >
                  <XCircle className="w-5 h-5 text-slate-400" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Device Status Overview */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">Device ID</p>
                  <p className="font-semibold text-slate-900">{selectedDevice.id}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">Status Device</p>
                  <span className={cn(
                    'badge',
                    selectedDevice.deviceStatus === 'online' && 'badge-success',
                    selectedDevice.deviceStatus === 'offline' && 'badge-neutral',
                    selectedDevice.deviceStatus === 'maintenance' && 'badge-warning'
                  )}>
                    {selectedDevice.deviceStatus}
                  </span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">Status Pintu</p>
                  <span className={cn(
                    'badge',
                    selectedDevice.doorStatus === 'locked' && 'badge-success',
                    selectedDevice.doorStatus === 'unlocked' && 'badge-warning',
                    selectedDevice.doorStatus === 'open' && 'badge-info',
                    selectedDevice.doorStatus === 'forced_open' && 'badge-danger'
                  )}>
                    {selectedDevice.doorStatus}
                  </span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">Suhu</p>
                  <p className="font-semibold text-slate-900">
                    {selectedDevice.temperature ? `${selectedDevice.temperature}°C` : '-'}
                  </p>
                </div>
              </div>

              {/* Component Status */}
              <div>
                <h3 className="font-semibold text-slate-900 mb-4">Status Komponen</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'p-2 rounded-lg',
                        selectedDevice.rfidReaderStatus === 'active' && 'bg-success-100',
                        selectedDevice.rfidReaderStatus === 'inactive' && 'bg-slate-100',
                        selectedDevice.rfidReaderStatus === 'error' && 'bg-danger-100'
                      )}>
                        {selectedDevice.rfidReaderStatus === 'active' && <CheckCircle className="w-4 h-4 text-success-600" />}
                        {selectedDevice.rfidReaderStatus === 'inactive' && <XCircle className="w-4 h-4 text-slate-400" />}
                        {selectedDevice.rfidReaderStatus === 'error' && <AlertTriangle className="w-4 h-4 text-danger-600" />}
                      </div>
                      <span className="font-medium text-slate-900">RFID Reader</span>
                    </div>
                    <span className={cn(
                      'text-sm capitalize',
                      selectedDevice.rfidReaderStatus === 'active' && 'text-success-600',
                      selectedDevice.rfidReaderStatus === 'inactive' && 'text-slate-500',
                      selectedDevice.rfidReaderStatus === 'error' && 'text-danger-600'
                    )}>
                      {selectedDevice.rfidReaderStatus}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'p-2 rounded-lg',
                        selectedDevice.magneticLockStatus === 'locked' && 'bg-success-100',
                        selectedDevice.magneticLockStatus === 'unlocked' && 'bg-warning-100',
                        selectedDevice.magneticLockStatus === 'error' && 'bg-danger-100'
                      )}>
                        {selectedDevice.magneticLockStatus === 'locked' && <Lock className="w-4 h-4 text-success-600" />}
                        {selectedDevice.magneticLockStatus === 'unlocked' && <Unlock className="w-4 h-4 text-warning-600" />}
                        {selectedDevice.magneticLockStatus === 'error' && <AlertTriangle className="w-4 h-4 text-danger-600" />}
                      </div>
                      <span className="font-medium text-slate-900">Magnetic Lock</span>
                    </div>
                    <span className={cn(
                      'text-sm capitalize',
                      selectedDevice.magneticLockStatus === 'locked' && 'text-success-600',
                      selectedDevice.magneticLockStatus === 'unlocked' && 'text-warning-600',
                      selectedDevice.magneticLockStatus === 'error' && 'text-danger-600'
                    )}>
                      {selectedDevice.magneticLockStatus}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'p-2 rounded-lg',
                        selectedDevice.microcontrollerConnection === 'connected' && 'bg-success-100',
                        selectedDevice.microcontrollerConnection === 'disconnected' && 'bg-slate-100',
                        selectedDevice.microcontrollerConnection === 'error' && 'bg-danger-100'
                      )}>
                        {selectedDevice.microcontrollerConnection === 'connected' && <CheckCircle className="w-4 h-4 text-success-600" />}
                        {selectedDevice.microcontrollerConnection === 'disconnected' && <XCircle className="w-4 h-4 text-slate-400" />}
                        {selectedDevice.microcontrollerConnection === 'error' && <AlertTriangle className="w-4 h-4 text-danger-600" />}
                      </div>
                      <span className="font-medium text-slate-900">Mikrokontroler</span>
                    </div>
                    <span className={cn(
                      'text-sm capitalize',
                      selectedDevice.microcontrollerConnection === 'connected' && 'text-success-600',
                      selectedDevice.microcontrollerConnection === 'disconnected' && 'text-slate-500',
                      selectedDevice.microcontrollerConnection === 'error' && 'text-danger-600'
                    )}>
                      {selectedDevice.microcontrollerConnection}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <h3 className="font-semibold text-slate-900 mb-4">Aksi Cepat</h3>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleLock(selectedDevice.id)}
                    className="btn btn-primary flex-1"
                    disabled={selectedDevice.doorStatus === 'locked'}
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Lock Pintu
                  </button>
                  <button 
                    onClick={() => handleUnlock(selectedDevice.id)}
                    className="btn btn-secondary flex-1"
                    disabled={selectedDevice.doorStatus !== 'locked'}
                  >
                    <Unlock className="w-4 h-4 mr-2" />
                    Unlock Pintu
                  </button>
                  <button className="btn btn-secondary">
                    <Power className="w-4 h-4" />
                  </button>
                  <button className="btn btn-secondary">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
