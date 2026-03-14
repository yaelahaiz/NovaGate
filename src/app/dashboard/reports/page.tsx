'use client';

import { useState } from 'react';
import { 
  BarChart3, 
  Download, 
  Calendar,
  TrendingUp,
  TrendingDown,
  Users,
  MapPin,
  Clock,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { cn, formatDate } from '@/lib/utils';
import { reportData } from '@/lib/data';

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState('week');
  const [reportType, setReportType] = useState('access');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Laporan</h1>
          <p className="text-slate-500 text-sm">Statistik dan laporan akses pintu</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="input w-auto"
          >
            <option value="today">Hari Ini</option>
            <option value="week">Minggu Ini</option>
            <option value="month">Bulan Ini</option>
            <option value="year">Tahun Ini</option>
          </select>
          <button className="btn btn-primary">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <BarChart3 className="w-5 h-5 text-primary-600" />
            </div>
            <span className="flex items-center text-xs text-success-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12%
            </span>
          </div>
          <p className="text-sm text-slate-500">Total Akses</p>
          <p className="text-2xl font-bold text-slate-900">412</p>
          <p className="text-xs text-slate-400">periode ini</p>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-success-100 rounded-lg">
              <CheckCircle className="w-5 h-5 text-success-600" />
            </div>
            <span className="flex items-center text-xs text-success-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              +8%
            </span>
          </div>
          <p className="text-sm text-slate-500">Akses Berhasil</p>
          <p className="text-2xl font-bold text-slate-900">380</p>
          <p className="text-xs text-slate-400">92.2%成功率</p>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-danger-100 rounded-lg">
              <AlertCircle className="w-5 h-5 text-danger-600" />
            </div>
            <span className="flex items-center text-xs text-danger-600">
              <TrendingDown className="w-3 h-3 mr-1" />
              -3%
            </span>
          </div>
          <p className="text-sm text-slate-500">Akses Ditolak</p>
          <p className="text-2xl font-bold text-slate-900">32</p>
          <p className="text-xs text-slate-400">7.8% ditolak</p>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-warning-100 rounded-lg">
              <Clock className="w-5 h-5 text-warning-600" />
            </div>
          </div>
          <p className="text-sm text-slate-500">Rata-rata Durasi</p>
          <p className="text-2xl font-bold text-slate-900">45 menit</p>
          <p className="text-xs text-slate-400">per akses</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Access Chart */}
        <div className="card p-5">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Akses Harian</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportData.dailyStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  tickFormatter={(value) => formatDate(value).split(' ')[0]}
                />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="granted" fill="#22c55e" name="Berhasil" radius={[4, 4, 0, 0]} />
                <Bar dataKey="denied" fill="#ef4444" name="Ditolak" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Access Trend */}
        <div className="card p-5">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Tren Akses</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reportData.dailyStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  tickFormatter={(value) => formatDate(value).split(' ')[0]}
                />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#0ea5e9" 
                  strokeWidth={2}
                  name="Total"
                  dot={{ fill: '#0ea5e9' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="granted" 
                  stroke="#22c55e" 
                  strokeWidth={2}
                  name="Berhasil"
                  dot={{ fill: '#22c55e' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Users */}
        <div className="card">
          <div className="p-5 border-b border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary-600" />
              User Paling Aktif
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {reportData.topUsers.map((user, index) => (
              <div key={index} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-semibold text-sm">
                      {index + 1}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{user.userName}</p>
                    <p className="text-xs text-slate-500">akses</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-primary-600">{user.accessCount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Locations */}
        <div className="card">
          <div className="p-5 border-b border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary-600" />
              Lokasi Paling Aktif
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {reportData.topLocations.map((loc, index) => (
              <div key={index} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center">
                    <span className="text-cyan-600 font-semibold text-sm">
                      {index + 1}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{loc.locationName}</p>
                    <p className="text-xs text-slate-500">akses</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-cyan-600">{loc.accessCount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="card p-5">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Ringkasan Periode</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-slate-50 rounded-xl">
            <p className="text-3xl font-bold text-primary-600 mb-1">7</p>
            <p className="text-sm text-slate-500">Hari dengan aktivitas</p>
          </div>
          <div className="text-center p-4 bg-slate-50 rounded-xl">
            <p className="text-3xl font-bold text-success-600 mb-1">92.2%</p>
            <p className="text-sm text-slate-500">Tingkat keberhasilan</p>
          </div>
          <div className="text-center p-4 bg-slate-50 rounded-xl">
            <p className="text-3xl font-bold text-warning-600 mb-1">45 min</p>
            <p className="text-sm text-slate-500">Rata-rata durasi</p>
          </div>
        </div>
      </div>
    </div>
  );
}
