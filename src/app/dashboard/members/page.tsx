'use client';

import { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  Edit, 
  Trash2, 
  CreditCard,
  UserCheck,
  UserX,
  X,
  Upload,
  Building,
  Phone,
  Mail,
  Calendar
} from 'lucide-react';
import { cn, formatDate, getCardStatusColor, getUserCategoryLabel, getInstitutionLabel } from '@/lib/utils';
import { users as initialUsers } from '@/lib/data';
import { User, UserCategory, CardStatus, InstitutionType } from '@/types';

export default function MembersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<CardStatus | 'all'>('all');
  const [filterCategory, setFilterCategory] = useState<UserCategory | 'all'>('all');
  const [filterInstitution, setFilterInstitution] = useState<InstitutionType | 'all'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          user.memberId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          user.rfidUid.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || user.cardStatus === filterStatus;
    const matchesCategory = filterCategory === 'all' || user.category === filterCategory;
    const matchesInstitution = filterInstitution === 'all' || user.institution === filterInstitution;
    return matchesSearch && matchesStatus && matchesCategory && matchesInstitution;
  });

  const handleBlockUser = (userId: string) => {
    setUsers(users.map(u => 
      u.id === userId ? { ...u, cardStatus: 'blocked' as CardStatus } : u
    ));
  };

  const handleActivateUser = (userId: string) => {
    setUsers(users.map(u => 
      u.id === userId ? { ...u, cardStatus: 'active' as CardStatus } : u
    ));
  };

  const handleDeactivateUser = (userId: string) => {
    setUsers(users.map(u => 
      u.id === userId ? { ...u, cardStatus: 'inactive' as CardStatus } : u
    ));
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter(u => u.id !== userId));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Member & Kartu Akses</h1>
          <p className="text-slate-500 text-sm">Kelola member dan kartu RFID</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary"
        >
          <Plus className="w-4 h-4 mr-2" />
          Tambah Member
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
              placeholder="Cari nama, ID member, atau UID RFID..."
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
              onChange={(e) => setFilterStatus(e.target.value as CardStatus | 'all')}
              className="input w-auto"
            >
              <option value="all">Semua Status</option>
              <option value="active">Aktif</option>
              <option value="inactive">Nonaktif</option>
              <option value="blocked">Diblokir</option>
            </select>
          </div>

          {/* Category Filter */}
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as UserCategory | 'all')}
            className="input w-auto"
          >
            <option value="all">Semua Kategori</option>
            <option value="staff">Staff</option>
            <option value="pengurus_gereja">Pengurus Gereja</option>
            <option value="dosen">Dosen</option>
            <option value="mahasiswa">Mahasiswa</option>
            <option value="operator">Operator</option>
            <option value="tamu">Tamu</option>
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

      {/* Users Table */}
      <div className="card overflow-hidden">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Member</th>
                <th>ID Member</th>
                <th>UID RFID</th>
                <th>Kategori</th>
                <th>Institusi</th>
                <th>Status Kartu</th>
                <th>Registrasi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 font-semibold text-sm">
                          {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{user.name}</p>
                        {user.email && (
                          <p className="text-xs text-slate-500">{user.email}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="font-mono text-sm">{user.memberId}</span>
                  </td>
                  <td>
                    <span className="font-mono text-sm bg-slate-100 px-2 py-1 rounded">
                      {user.rfidUid}
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-info">
                      {getUserCategoryLabel(user.category)}
                    </span>
                  </td>
                  <td>
                    <span className="flex items-center gap-1 text-sm">
                      <Building className="w-3 h-3" />
                      {getInstitutionLabel(user.institution)}
                    </span>
                  </td>
                  <td>
                    <span className={cn(
                      'badge',
                      user.cardStatus === 'active' && 'badge-success',
                      user.cardStatus === 'inactive' && 'badge-neutral',
                      user.cardStatus === 'blocked' && 'badge-danger'
                    )}>
                      {user.cardStatus === 'active' && <UserCheck className="w-3 h-3 mr-1" />}
                      {user.cardStatus === 'inactive' && <UserX className="w-3 h-3 mr-1" />}
                      {user.cardStatus === 'blocked' && <CreditCard className="w-3 h-3 mr-1" />}
                      {user.cardStatus === 'active' && 'Aktif'}
                      {user.cardStatus === 'inactive' && 'Nonaktif'}
                      {user.cardStatus === 'blocked' && 'Diblokir'}
                    </span>
                  </td>
                  <td>
                    <span className="text-sm text-slate-500">
                      {formatDate(user.registrationDate)}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => setSelectedUser(user)}
                        className="p-2 hover:bg-slate-100 rounded-lg"
                        title="Lihat Detail"
                      >
                        <Users className="w-4 h-4 text-slate-600" />
                      </button>
                      <button 
                        onClick={() => handleBlockUser(user.id)}
                        className="p-2 hover:bg-slate-100 rounded-lg"
                        title="Blokir"
                        disabled={user.cardStatus === 'blocked'}
                      >
                        <CreditCard className="w-4 h-4 text-slate-600" />
                      </button>
                      <button 
                        onClick={() => handleDeleteUser(user.id)}
                        className="p-2 hover:bg-danger-50 rounded-lg"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4 text-danger-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 border-t border-slate-200 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Menampilkan {filteredUsers.length} dari {users.length} member
          </p>
          <div className="flex items-center gap-2">
            <button className="btn btn-secondary btn-sm" disabled>
              Previous
            </button>
            <button className="btn btn-secondary btn-sm" disabled>
              Next
            </button>
          </div>
        </div>
      </div>

      {/* No Results */}
      {filteredUsers.length === 0 && (
        <div className="card p-12 text-center">
          <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Tidak ada member</h3>
          <p className="text-slate-500">Coba ubah filter atau kata kunci pencarian</p>
        </div>
      )}

      {/* Add Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Tambah Member Baru</h2>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
            </div>

            <form className="p-6 space-y-4">
              {/* Photo Upload */}
              <div className="flex items-center justify-center mb-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
                    <Users className="w-10 h-10 text-primary-400" />
                  </div>
                  <button 
                    type="button"
                    className="absolute bottom-0 right-0 p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700"
                  >
                    <Upload className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Form Fields */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nama Lengkap *
                </label>
                <input type="text" className="input" placeholder="Masukkan nama lengkap" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    ID Member
                  </label>
                  <input type="text" className="input" placeholder="Auto-generated" disabled />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    UID RFID *
                  </label>
                  <input type="text" className="input" placeholder="Scan kartu RFID" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Kategori *
                  </label>
                  <select className="input">
                    <option value="">Pilih kategori</option>
                    <option value="staff">Staff</option>
                    <option value="pengurus_gereja">Pengurus Gereja</option>
                    <option value="dosen">Dosen</option>
                    <option value="mahasiswa">Mahasiswa</option>
                    <option value="operator">Operator</option>
                    <option value="tamu">Tamu</option>
                  </select>
                </div>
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
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email
                  </label>
                  <input type="email" className="input" placeholder="email@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    No. Telepon
                  </label>
                  <input type="tel" className="input" placeholder="+6281234567890" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Lokasi Akses *
                </label>
                <div className="space-y-2 mt-2">
                  <label className="flex items-center gap-2 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span>Pintu Utama Gereja</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span>Ruang Multimedia Gereja</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span>Lab Komputer Prodi</span>
                  </label>
                </div>
              </div>

              {/* Actions */}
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
                  Simpan Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* User Detail Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Detail Member</h2>
                <button 
                  onClick={() => setSelectedUser(null)}
                  className="p-2 hover:bg-slate-100 rounded-lg"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Profile */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-bold text-xl">
                    {selectedUser.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{selectedUser.name}</h3>
                  <p className="text-sm text-slate-500">{selectedUser.memberId}</p>
                  <span className={cn(
                    'badge mt-1',
                    selectedUser.cardStatus === 'active' && 'badge-success',
                    selectedUser.cardStatus === 'inactive' && 'badge-neutral',
                    selectedUser.cardStatus === 'blocked' && 'badge-danger'
                  )}>
                    {selectedUser.cardStatus}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <CreditCard className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-500 w-24">UID RFID</span>
                  <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">
                    {selectedUser.rfidUid}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Building className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-500 w-24">Institusi</span>
                  <span>{getInstitutionLabel(selectedUser.institution)}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Users className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-500 w-24">Kategori</span>
                  <span>{getUserCategoryLabel(selectedUser.category)}</span>
                </div>
                {selectedUser.email && (
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-500 w-24">Email</span>
                    <span>{selectedUser.email}</span>
                  </div>
                )}
                {selectedUser.phone && (
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-500 w-24">Telepon</span>
                    <span>{selectedUser.phone}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-500 w-24">Registrasi</span>
                  <span>{formatDate(selectedUser.registrationDate)}</span>
                </div>
              </div>

              {/* Allowed Locations */}
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Lokasi Akses</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedUser.allowedLocations.map((loc) => (
                    <span key={loc} className="badge badge-info">Lokasi {loc}</span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="btn btn-secondary flex-1">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </button>
                {selectedUser.cardStatus === 'active' ? (
                  <button 
                    onClick={() => handleBlockUser(selectedUser.id)}
                    className="btn btn-secondary flex-1"
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    Blokir
                  </button>
                ) : (
                  <button 
                    onClick={() => handleActivateUser(selectedUser.id)}
                    className="btn btn-primary flex-1"
                  >
                    <UserCheck className="w-4 h-4 mr-2" />
                    Aktifkan
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
