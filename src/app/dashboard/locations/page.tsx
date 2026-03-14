'use client';

import { useState } from 'react';
import { 
  MapPin, 
  Search, 
  Filter, 
  Plus, 
  MoreVertical,
  Building,
  Layers,
  DoorOpen,
  Users,
  Edit,
  Trash2,
  X,
  Wifi,
  WifiOff
} from 'lucide-react';
import { cn, getDeviceStatusColor } from '@/lib/utils';
import { locations as initialLocations } from '@/lib/data';
import { Location, InstitutionType } from '@/types';

export default function LocationsPage() {
  const [locations, setLocations] = useState(initialLocations);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterInstitution, setFilterInstitution] = useState<InstitutionType | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'online' | 'offline'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  const filteredLocations = locations.filter(loc => {
    const matchesSearch = loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          loc.building.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesInstitution = filterInstitution === 'all' || loc.institution === filterInstitution;
    const matchesStatus = filterStatus === 'all' || loc.deviceStatus === filterStatus;
    return matchesSearch && matchesInstitution && matchesStatus;
  });

  const handleDeleteLocation = (locId: string) => {
    setLocations(locations.filter(l => l.id !== locId));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Lokasi</h1>
          <p className="text-slate-500 text-sm">Kelola area dan lokasi pintu</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary"
        >
          <Plus className="w-4 h-4 mr-2" />
          Tambah Lokasi
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <MapPin className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Lokasi</p>
              <p className="text-xl font-bold text-slate-900">{locations.length}</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-success-100 rounded-lg">
              <Building className="w-5 h-5 text-success-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Gedung</p>
              <p className="text-xl font-bold text-slate-900">
                {new Set(locations.map(l => l.building)).size}
              </p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-100 rounded-lg">
              <Layers className="w-5 h-5 text-cyan-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Lantai</p>
              <p className="text-xl font-bold text-slate-900">
                {new Set(locations.map(l => l.floor)).size}
              </p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-warning-100 rounded-lg">
              <Wifi className="w-5 h-5 text-warning-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Online</p>
              <p className="text-xl font-bold text-slate-900">
                {locations.filter(l => l.deviceStatus === 'online').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari lokasi atau gedung..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10"
            />
          </div>

          {/* Institution Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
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

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as 'all' | 'online' | 'offline')}
            className="input w-auto"
          >
            <option value="all">Semua Status</option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
          </select>
        </div>
      </div>

      {/* Locations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLocations.map((loc) => (
          <div key={loc.id} className="card p-5 card-hover">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={cn(
                  'p-2.5 rounded-xl',
                  loc.deviceStatus === 'online' ? 'bg-success-100' : 'bg-slate-100'
                )}>
                  <MapPin className={cn(
                    'w-5 h-5',
                    loc.deviceStatus === 'online' ? 'text-success-600' : 'text-slate-400'
                  )} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{loc.name}</h3>
                  <p className="text-xs text-slate-500">{loc.id}</p>
                </div>
              </div>
              <button className="p-1 hover:bg-slate-100 rounded">
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Institution Badge */}
            <div className="mb-4">
              <span className={cn(
                'badge',
                loc.institution === 'gereja' ? 'badge-info' : 'badge-warning'
              )}>
                {loc.institution === 'gereja' ? 'Gereja' : 'Program Studi'}
              </span>
              <span className={cn(
                'badge ml-2',
                loc.deviceStatus === 'online' ? 'badge-success' : 'badge-neutral'
              )}>
                {loc.deviceStatus === 'online' && <Wifi className="w-3 h-3 mr-1" />}
                {loc.deviceStatus === 'offline' && <WifiOff className="w-3 h-3 mr-1" />}
                {loc.deviceStatus}
              </span>
            </div>

            {/* Location Details */}
            <div className="space-y-2 text-sm mb-4">
              <div className="flex items-center gap-2 text-slate-600">
                <Building className="w-4 h-4 text-slate-400" />
                <span>{loc.building}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Layers className="w-4 h-4 text-slate-400" />
                <span>{loc.floor}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <DoorOpen className="w-4 h-4 text-slate-400" />
                <span>{loc.room}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Users className="w-4 h-4 text-slate-400" />
                <span>{loc.userCount} user memiliki akses</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button 
                onClick={() => setSelectedLocation(loc)}
                className="btn btn-secondary btn-sm flex-1"
              >
                <Edit className="w-3 h-3 mr-1" />
                Edit
              </button>
              <button 
                onClick={() => handleDeleteLocation(loc.id)}
                className="btn btn-sm px-2 text-danger-600 hover:bg-danger-50"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredLocations.length === 0 && (
        <div className="card p-12 text-center">
          <MapPin className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Tidak ada lokasi</h3>
          <p className="text-slate-500">Coba ubah filter atau kata kunci pencarian</p>
        </div>
      )}

      {/* Add Location Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Tambah Lokasi Baru</h2>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
            </div>

            <form className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nama Lokasi *
                </label>
                <input type="text" className="input" placeholder="Contoh: Pintu Utama Gereja" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Institusi *
                  </label>
                  <select className="input">
                    <option value="">Pilih institusi</option>
                    <option value="gereja">Gereja</option>
                    <option value="prodi">Program Studi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Nama Pintu
                  </label>
                  <input type="text" className="input" placeholder="Contoh: Pintu Utama" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Gedung *
                  </label>
                  <input type="text" className="input" placeholder="Contoh: Gedung Utama" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Lantai *
                  </label>
                  <input type="text" className="input" placeholder="Contoh: Lantai 1" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Ruangan
                  </label>
                  <input type="text" className="input" placeholder="Contoh: Lobby" />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="btn btn-secondary flex-1"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="btn btn-primary flex-1"
                >
                  Simpan Lokasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Location Modal */}
      {selectedLocation && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Edit Lokasi</h2>
                <button 
                  onClick={() => setSelectedLocation(null)}
                  className="p-2 hover:bg-slate-100 rounded-lg"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
            </div>

            <form className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nama Lokasi
                </label>
                <input 
                  type="text" 
                  className="input" 
                  defaultValue={selectedLocation.name}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Institusi
                  </label>
                  <select 
                    className="input" 
                    defaultValue={selectedLocation.institution}
                  >
                    <option value="gereja">Gereja</option>
                    <option value="prodi">Program Studi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Nama Pintu
                  </label>
                  <input 
                    type="text" 
                    className="input" 
                    defaultValue={selectedLocation.doorName}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Gedung
                  </label>
                  <input 
                    type="text" 
                    className="input" 
                    defaultValue={selectedLocation.building}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Lantai
                  </label>
                  <input 
                    type="text" 
                    className="input" 
                    defaultValue={selectedLocation.floor}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Ruangan
                  </label>
                  <input 
                    type="text" 
                    className="input" 
                    defaultValue={selectedLocation.room}
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setSelectedLocation(null)}
                  className="btn btn-secondary flex-1"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="btn btn-primary flex-1"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
