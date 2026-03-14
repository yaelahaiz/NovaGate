'use client';

import { useState } from 'react';
import { 
  Settings, 
  Building, 
  Clock, 
  Bell, 
  Shield, 
  Users, 
  Palette,
  Save,
  Mail,
  Smartphone,
  Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { systemSettings } from '@/lib/data';

export default function SettingsPage() {
  const [settings, setSettings] = useState(systemSettings);
  const [activeTab, setActiveTab] = useState('general');

  const handleSave = () => {
    // Simulate save
    alert('Pengaturan berhasil disimpan!');
  };

  const tabs = [
    { id: 'general', name: 'Umum', icon: Settings },
    { id: 'access', name: 'Akses & Izin', icon: Shield },
    { id: 'notifications', name: 'Notifikasi', icon: Bell },
    { id: 'users', name: 'User & Role', icon: Users },
    { id: 'appearance', name: 'Tampilan', icon: Palette },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pengaturan</h1>
          <p className="text-slate-500 text-sm">Kelola pengaturan sistem</p>
        </div>
        <button onClick={handleSave} className="btn btn-primary">
          <Save className="w-4 h-4 mr-2" />
          Simpan Perubahan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-2">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    activeTab === tab.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-slate-600 hover:bg-slate-50'
                  )}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="card">
              <div className="p-5 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-900">Pengaturan Umum</h2>
                <p className="text-sm text-slate-500">Pengaturan dasar sistem</p>
              </div>
              <div className="p-5 space-y-6">
                {/* Institution Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Nama Institusi
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={settings.institutionName}
                      onChange={(e) => setSettings({ ...settings, institutionName: e.target.value })}
                      className="input pl-10"
                    />
                  </div>
                </div>

                {/* Institution Type */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Tipe Institusi
                  </label>
                  <div className="flex gap-4">
                    <label className={cn(
                      'flex items-center gap-2 p-4 border-2 rounded-xl cursor-pointer transition-colors flex-1',
                      settings.institutionType === 'gereja' 
                        ? 'border-primary-500 bg-primary-50' 
                        : 'border-slate-200 hover:border-slate-300'
                    )}>
                      <input
                        type="radio"
                        name="institutionType"
                        value="gereja"
                        checked={settings.institutionType === 'gereja'}
                        onChange={() => setSettings({ ...settings, institutionType: 'gereja' })}
                        className="sr-only"
                      />
                      <Globe className="w-5 h-5 text-primary-600" />
                      <div>
                        <p className="font-medium text-slate-900">Gereja</p>
                        <p className="text-xs text-slate-500">Untuk organisasi gereja</p>
                      </div>
                    </label>
                    <label className={cn(
                      'flex items-center gap-2 p-4 border-2 rounded-xl cursor-pointer transition-colors flex-1',
                      settings.institutionType === 'prodi' 
                        ? 'border-primary-500 bg-primary-50' 
                        : 'border-slate-200 hover:border-slate-300'
                    )}>
                      <input
                        type="radio"
                        name="institutionType"
                        value="prodi"
                        checked={settings.institutionType === 'prodi'}
                        onChange={() => setSettings({ ...settings, institutionType: 'prodi' })}
                        className="sr-only"
                      />
                      <Building className="w-5 h-5 text-primary-600" />
                      <div>
                        <p className="font-medium text-slate-900">Program Studi</p>
                        <p className="text-xs text-slate-500">Untuk program studi</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Access Settings */}
          {activeTab === 'access' && (
            <div className="card">
              <div className="p-5 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-900">Akses & Izin</h2>
                <p className="text-sm text-slate-500">Pengaturan jam akses default</p>
              </div>
              <div className="p-5 space-y-6">
                {/* Default Access Hours */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Jam Akses Default
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="relative flex-1">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="time"
                        value={settings.defaultAccessHours.start}
                        onChange={(e) => setSettings({ 
                          ...settings, 
                          defaultAccessHours: { 
                            ...settings.defaultAccessHours, 
                            start: e.target.value 
                          } 
                        })}
                        className="input pl-10"
                      />
                    </div>
                    <span className="text-slate-400">-</span>
                    <div className="relative flex-1">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="time"
                        value={settings.defaultAccessHours.end}
                        onChange={(e) => setSettings({ 
                          ...settings, 
                          defaultAccessHours: { 
                            ...settings.defaultAccessHours, 
                            end: e.target.value 
                          } 
                        })}
                        className="input pl-10"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    User dengan akses default hanya dapat mengakses pada jam ini
                  </p>
                </div>

                {/* Weekend Access */}
                <div>
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900">Akses Weekend</p>
                      <p className="text-sm text-slate-500">Izinkan akses di hari libur</p>
                    </div>
                    <input 
                      type="checkbox" 
                      defaultChecked
                      className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                    />
                  </label>
                </div>

                {/* Emergency Override */}
                <div>
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900">Emergency Override</p>
                      <p className="text-sm text-slate-500">Izinkan bypass darurat untuk panic button</p>
                    </div>
                    <input 
                      type="checkbox" 
                      defaultChecked
                      className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Settings */}
          {activeTab === 'notifications' && (
            <div className="card">
              <div className="p-5 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-900">Notifikasi</h2>
                <p className="text-sm text-slate-500">Pengaturan notifikasi sistem</p>
              </div>
              <div className="p-5 space-y-6">
                {/* Email Notifications */}
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg">
                      <Mail className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Email</p>
                      <p className="text-sm text-slate-500">Terima notifikasi via email</p>
                    </div>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={settings.notifications.email}
                    onChange={(e) => setSettings({ 
                      ...settings, 
                      notifications: { ...settings.notifications, email: e.target.checked }
                    })}
                    className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                  />
                </div>

                {/* Push Notifications */}
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg">
                      <Bell className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Push Notification</p>
                      <p className="text-sm text-slate-500">Terima notifikasi push di browser</p>
                    </div>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={settings.notifications.push}
                    onChange={(e) => setSettings({ 
                      ...settings, 
                      notifications: { ...settings.notifications, push: e.target.checked }
                    })}
                    className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                  />
                </div>

                {/* SMS Notifications */}
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg">
                      <Smartphone className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">SMS</p>
                      <p className="text-sm text-slate-500">Terima notifikasi via SMS</p>
                    </div>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={settings.notifications.sms}
                    onChange={(e) => setSettings({ 
                      ...settings, 
                      notifications: { ...settings.notifications, sms: e.target.checked }
                    })}
                    className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                  />
                </div>

                {/* Alert for denied access */}
                <div>
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900">Notifikasi Akses Ditolak</p>
                      <p className="text-sm text-slate-500">Kirim notifikasi saat akses ditolak</p>
                    </div>
                    <input 
                      type="checkbox" 
                      defaultChecked
                      className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                    />
                  </label>
                </div>

                {/* Alert for offline device */}
                <div>
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900">Notifikasi Device Offline</p>
                      <p className="text-sm text-slate-500">Kirim notifikasi saat device offline</p>
                    </div>
                    <input 
                      type="checkbox" 
                      defaultChecked
                      className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Users & Roles */}
          {activeTab === 'users' && (
            <div className="card">
              <div className="p-5 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-900">User & Role</h2>
                <p className="text-sm text-slate-500">Kelola user dan peran</p>
              </div>
              <div className="p-5">
                {/* Roles */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-danger-100 rounded-lg">
                        <Shield className="w-5 h-5 text-danger-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Super Admin</p>
                        <p className="text-sm text-slate-500">Akses penuh ke semua fitur</p>
                      </div>
                    </div>
                    <span className="badge badge-danger">1 user</span>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary-100 rounded-lg">
                        <Users className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Admin</p>
                        <p className="text-sm text-slate-500">Kelola device, user, dan akses</p>
                      </div>
                    </div>
                    <span className="badge badge-info">3 user</span>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-success-100 rounded-lg">
                        <Users className="w-5 h-5 text-success-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Operator</p>
                        <p className="text-sm text-slate-500">Monitoring dan melihat log</p>
                      </div>
                    </div>
                    <span className="badge badge-success">5 user</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Appearance */}
          {activeTab === 'appearance' && (
            <div className="card">
              <div className="p-5 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-900">Tampilan</h2>
                <p className="text-sm text-slate-500">Kustomisasi tampilan sistem</p>
              </div>
              <div className="p-5 space-y-6">
                {/* Theme */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Tema
                  </label>
                  <div className="flex gap-4">
                    <label className={cn(
                      'flex items-center gap-2 p-4 border-2 rounded-xl cursor-pointer transition-colors flex-1',
                      settings.theme === 'light' 
                        ? 'border-primary-500 bg-primary-50' 
                        : 'border-slate-200 hover:border-slate-300'
                    )}>
                      <input
                        type="radio"
                        name="theme"
                        value="light"
                        checked={settings.theme === 'light'}
                        onChange={() => setSettings({ ...settings, theme: 'light' })}
                        className="sr-only"
                      />
                      <Palette className="w-5 h-5 text-primary-600" />
                      <div>
                        <p className="font-medium text-slate-900">Light</p>
                        <p className="text-xs text-slate-500">Tema terang</p>
                      </div>
                    </label>
                    <label className={cn(
                      'flex items-center gap-2 p-4 border-2 rounded-xl cursor-pointer transition-colors flex-1',
                      settings.theme === 'dark' 
                        ? 'border-primary-500 bg-primary-50' 
                        : 'border-slate-200 hover:border-slate-300'
                    )}>
                      <input
                        type="radio"
                        name="theme"
                        value="dark"
                        checked={settings.theme === 'dark'}
                        onChange={() => setSettings({ ...settings, theme: 'dark' })}
                        className="sr-only"
                      />
                      <Palette className="w-5 h-5 text-primary-600" />
                      <div>
                        <p className="font-medium text-slate-900">Dark</p>
                        <p className="text-xs text-slate-500">Tema gelap</p>
                      </div>
                    </label>
                    <label className={cn(
                      'flex items-center gap-2 p-4 border-2 rounded-xl cursor-pointer transition-colors flex-1',
                      settings.theme === 'system' 
                        ? 'border-primary-500 bg-primary-50' 
                        : 'border-slate-200 hover:border-slate-300'
                    )}>
                      <input
                        type="radio"
                        name="theme"
                        value="system"
                        checked={settings.theme === 'system'}
                        onChange={() => setSettings({ ...settings, theme: 'system' })}
                        className="sr-only"
                      />
                      <Palette className="w-5 h-5 text-primary-600" />
                      <div>
                        <p className="font-medium text-slate-900">System</p>
                        <p className="text-xs text-slate-500">Ikuti sistem</p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Sidebar Compact */}
                <div>
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900">Compact Sidebar</p>
                      <p className="text-sm text-slate-500">Tampilan sidebar lebih ringkas</p>
                    </div>
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
