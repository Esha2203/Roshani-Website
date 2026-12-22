import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  FolderOpen,
  Inbox,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Menu,
  Phone,
  RefreshCw,
  Search,
  Settings,
  X,
} from 'lucide-react';
import { BRAND, PORTFOLIO_PROJECTS } from '../data/content.js';
import roshaniLogo from '../assets/roshani-logo.png';

const STORAGE_KEY = 'rt_admin_api_key';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'inquiries', label: 'Inquiries', icon: Inbox },
  { id: 'catalog', label: 'Services & Solutions', icon: Layers },
  { id: 'projects', label: 'Portfolio', icon: FolderOpen },
  { id: 'settings', label: 'System Status', icon: Settings },
];

const STATUS_META = {
  new: { label: 'New', className: 'bg-cyan-brand text-ink border-cyan-brand' },
  in_review: { label: 'In Review', className: 'bg-ink text-canvas border-ink' },
  resolved: { label: 'Resolved', className: 'bg-canvas text-ink border-ink/30' },
};

function formatDate(iso) {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  return `"${str.replace(/"/g, '""')}"`;
}

export function AdminPanel({ onBackHome }) {
  const [apiKey, setApiKey] = useState(() => sessionStorage.getItem(STORAGE_KEY) || '');
  const [keyInput, setKeyInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(Boolean(sessionStorage.getItem(STORAGE_KEY)));
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [health, setHealth] = useState(null);
  const [content, setContent] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [storageMode, setStorageMode] = useState('unknown');
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchAllData = useCallback(async (keyToUse) => {
    setDataLoading(true);
    setDataError('');

    try {
      const [inquiriesRes, healthRes, contentRes] = await Promise.all([
        fetch('/api/inquiries', { headers: { 'x-api-key': keyToUse } }),
        fetch('/api/health'),
        fetch('/api/content'),
      ]);

      if (inquiriesRes.status === 401 || inquiriesRes.status === 403) {
        const errBody = await inquiriesRes.json().catch(() => ({}));
        setIsAuthenticated(false);
        sessionStorage.removeItem(STORAGE_KEY);
        setAuthError(errBody.error || 'Invalid or unauthorized API key.');
        return false;
      }

      if (!inquiriesRes.ok) {
        const errBody = await inquiriesRes.json().catch(() => ({}));
        throw new Error(errBody.error || 'Failed to load inquiries from backend.');
      }

      const inquiriesJson = await inquiriesRes.json();
      setInquiries(Array.isArray(inquiriesJson.inquiries) ? inquiriesJson.inquiries : []);
      setStorageMode(inquiriesJson.storage || 'unknown');

      if (healthRes.ok) setHealth(await healthRes.json());
      if (contentRes.ok) setContent(await contentRes.json());

      setIsAuthenticated(true);
      setApiKey(keyToUse);
      sessionStorage.setItem(STORAGE_KEY, keyToUse);
      setAuthError('');
      return true;
    } catch (error) {
      setDataError(error.message || 'Unable to reach backend API server.');
      return false;
    } finally {
      setDataLoading(false);
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      fetchAllData(saved);
    } else {
      setAuthLoading(false);
    }
  }, [fetchAllData]);

  const handleLogin = async (event) => {
    event.preventDefault();
    const trimmed = keyInput.trim();
    if (!trimmed) {
      setAuthError('Please enter your ADMIN_API_KEY from .env.');
      return;
    }
    setAuthLoading(true);
    setAuthError('');
    await fetchAllData(trimmed);
  };

  const handleLogout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setApiKey('');
    setKeyInput('');
    setIsAuthenticated(false);
    setInquiries([]);
    setSelectedInquiry(null);
    setAuthError('');
  };

  const handleStatusChange = async (inquiryId, nextStatus) => {
    setUpdatingId(inquiryId);
    setDataError('');
    try {
      const response = await fetch(`/api/inquiries/${inquiryId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(body.error || 'Failed to update inquiry status.');
      }

      setInquiries((prev) =>
        prev.map((item) => (item.id === inquiryId ? body.inquiry : item))
      );
      setSelectedInquiry((prev) => (prev?.id === inquiryId ? body.inquiry : prev));
    } catch (error) {
      setDataError(error.message || 'Could not update status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Reference ID',
      'Name',
      'Email',
      'Phone',
      'Subject',
      'Status',
      'Created At',
      'Message',
    ];
    const rows = filteredInquiries.map((item) =>
      [
        item.referenceId,
        item.name,
        item.email,
        item.phone || '',
        item.subject,
        item.status,
        item.createdAt,
        item.message,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `roshani-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const stats = useMemo(() => {
    return inquiries.reduce(
      (acc, item) => {
        acc.total += 1;
        if (item.status === 'new') acc.newCount += 1;
        else if (item.status === 'in_review') acc.inReview += 1;
        else if (item.status === 'resolved') acc.resolved += 1;
        return acc;
      },
      { total: 0, newCount: 0, inReview: 0, resolved: 0 }
    );
  }, [inquiries]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.referenceId?.toLowerCase().includes(q) ||
        item.name?.toLowerCase().includes(q) ||
        item.email?.toLowerCase().includes(q) ||
        item.subject?.toLowerCase().includes(q) ||
        item.message?.toLowerCase().includes(q)
      );
    });
  }, [inquiries, searchQuery, statusFilter]);

  // ---------- Login Gate ----------
  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-5 py-12 text-canvas">
        <div className="w-full max-w-md rounded-[4px] border border-canvas/15 bg-ink p-8">
          <div className="mb-8 flex items-center justify-between gap-4 border-b border-canvas/15 pb-6">
            <div className="inline-flex items-center rounded-[4px] bg-canvas px-3 py-2">
              <img
                src={roshaniLogo}
                alt={BRAND.legalName}
                className="h-8 w-auto object-contain"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-cyan-brand/40 px-2.5 py-1 text-[12px] font-bold uppercase tracking-[0.1em] text-cyan-brand">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Admin</span>
            </span>
          </div>

          <h1 className="font-display text-2xl font-bold text-canvas">Admin Console</h1>
          <p className="mt-2 text-meta text-canvas/70">
            Enter your <code className="rounded-[4px] bg-canvas/10 px-1.5 py-0.5 text-cyan-brand">ADMIN_API_KEY</code> from <code className="rounded-[4px] bg-canvas/10 px-1.5 py-0.5">.env</code> to manage inquiries and monitor system status.
          </p>

          {(authError || dataError) && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-[4px] border border-canvas/30 bg-canvas/10 p-3.5 text-meta text-canvas"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-cyan-brand" aria-hidden="true" />
              <span>{authError || dataError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-api-key" className="mb-2 block text-meta font-bold text-canvas">
                Admin API Key
              </label>
              <input
                id="admin-api-key"
                type="password"
                autoComplete="current-password"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="Enter ADMIN_API_KEY"
                className="w-full rounded-[4px] border border-canvas/25 bg-canvas/5 px-4 py-3 text-[15px] text-canvas placeholder:text-canvas/40 focus:border-cyan-brand focus:outline-none focus:ring-2 focus:ring-cyan-brand"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="btn-primary-on-dark w-full disabled:opacity-60"
            >
              {authLoading ? 'Verifying...' : 'Sign In to Admin'}
            </button>
          </form>

          <div className="mt-6 border-t border-canvas/15 pt-5 text-center">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-meta text-canvas/70 transition-colors hover:text-cyan-brand"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Website</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Authenticated Admin Console ----------
  return (
    <div className="flex min-h-screen bg-canvas text-ink">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-ink/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col justify-between border-r border-canvas/15 bg-ink text-canvas transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="flex h-20 items-center justify-between border-b border-canvas/15 px-5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center rounded-[4px] bg-canvas px-2.5 py-1.5"
              aria-label="Back to website"
            >
              <img
                src={roshaniLogo}
                alt={BRAND.legalName}
                className="h-7 w-auto object-contain"
              />
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-canvas/20 text-canvas lg:hidden"
              aria-label="Close sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="space-y-1 p-4" aria-label="Admin modules">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-[4px] px-4 py-3 text-[14px] font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-brand font-bold text-ink'
                      : 'text-canvas/75 hover:bg-canvas/10 hover:text-canvas'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  {item.id === 'inquiries' && stats.newCount > 0 && (
                    <span
                      className={`rounded-[4px] px-1.5 py-0.5 text-[11px] font-bold ${
                        isActive ? 'bg-ink text-cyan-brand' : 'bg-cyan-brand text-ink'
                      }`}
                    >
                      {stats.newCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-canvas/15 p-4">
          <button
            type="button"
            onClick={onBackHome}
            className="flex w-full items-center gap-2.5 rounded-[4px] border border-canvas/20 px-4 py-2.5 text-[14px] font-medium text-canvas/80 transition-colors hover:border-cyan-brand hover:text-cyan-brand"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>View Public Site</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-[4px] px-4 py-2.5 text-[14px] font-medium text-canvas/65 transition-colors hover:bg-canvas/10 hover:text-canvas"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between gap-4 border-b border-ink/15 bg-canvas/95 px-5 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-ink/15 text-ink lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-xl font-bold text-ink">
                {NAV_ITEMS.find((i) => i.id === activeTab)?.label || 'Admin'}
              </h1>
              <p className="hidden text-[12px] uppercase tracking-[0.12em] text-ink/55 sm:block">
                {BRAND.legalName} · Control Panel
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-[4px] border border-ink/15 px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-ink sm:inline-flex">
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>DB: {storageMode}</span>
            </span>
            <button
              type="button"
              onClick={() => fetchAllData(apiKey)}
              disabled={dataLoading}
              className="inline-flex items-center gap-2 rounded-[4px] border border-ink/20 px-3.5 py-2 text-[14px] font-medium text-ink transition-colors hover:bg-ink hover:text-canvas disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${dataLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </header>

        {/* Body */}
        <main className="flex-1 p-5 sm:p-8">
          {dataError && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-3 rounded-[4px] border border-ink bg-ink/[0.04] p-4 text-meta text-ink"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{dataError}</span>
            </div>
          )}

          {/* OVERVIEW MODULE */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: 'Total Inquiries', value: stats.total, accent: false },
                  { label: 'New / Unread', value: stats.newCount, accent: true },
                  { label: 'In Review', value: stats.inReview, accent: false },
                  { label: 'Resolved', value: stats.resolved, accent: false },
                ].map((card) => (
                  <div
                    key={card.label}
                    className={`rounded-[4px] border p-6 ${
                      card.accent
                        ? 'border-ink bg-ink text-canvas'
                        : 'border-ink/15 bg-canvas text-ink'
                    }`}
                  >
                    <p
                      className={`text-[12px] font-bold uppercase tracking-[0.12em] ${
                        card.accent ? 'text-cyan-brand' : 'text-ink/55'
                      }`}
                    >
                      {card.label}
                    </p>
                    <p className="mt-3 font-display text-4xl font-bold">{card.value}</p>
                  </div>
                ))}
              </div>

              {/* Recent Inquiries */}
              <div className="rounded-[4px] border border-ink/15">
                <div className="flex items-center justify-between border-b border-ink/15 px-6 py-4">
                  <h2 className="font-display text-lg font-bold text-ink">Recent Inquiries</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('inquiries')}
                    className="text-meta font-bold text-ink underline decoration-cyan-brand decoration-2 underline-offset-4 hover:text-ink/70"
                  >
                    View all
                  </button>
                </div>

                {inquiries.length === 0 ? (
                  <div className="p-10 text-center text-secondary-copy text-ink/60">
                    No inquiries submitted yet. New contact form messages will appear here automatically.
                  </div>
                ) : (
                  <div className="divide-y divide-ink/10">
                    {inquiries.slice(0, 5).map((item) => {
                      const meta = STATUS_META[item.status] || STATUS_META.new;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedInquiry(item)}
                          className="flex w-full flex-col justify-between gap-2 px-6 py-4 text-left transition-colors hover:bg-ink/[0.025] sm:flex-row sm:items-center"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-medium text-ink">{item.subject}</p>
                            <p className="mt-0.5 text-meta text-ink/60">
                              {item.name} · {item.email} · {item.referenceId}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-3">
                            <span
                              className={`rounded-[4px] border px-2.5 py-0.5 text-[12px] font-bold ${meta.className}`}
                            >
                              {meta.label}
                            </span>
                            <span className="text-[12px] text-ink/50">
                              {formatDate(item.createdAt)}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* INQUIRIES MODULE */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              {/* Controls */}
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative flex-1 lg:max-w-md">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/45"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, email, subject, or ref ID..."
                    className="w-full rounded-[4px] border border-ink/20 bg-canvas py-2.5 pl-10 pr-4 text-[14px] text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none focus:ring-2 focus:ring-cyan-brand"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'all', label: `All (${stats.total})` },
                    { id: 'new', label: `New (${stats.newCount})` },
                    { id: 'in_review', label: `In Review (${stats.inReview})` },
                    { id: 'resolved', label: `Resolved (${stats.resolved})` },
                  ].map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setStatusFilter(pill.id)}
                      className={`rounded-[4px] border px-3 py-2 text-[13px] font-bold transition-colors ${
                        statusFilter === pill.id
                          ? 'border-ink bg-ink text-cyan-brand'
                          : 'border-ink/20 bg-canvas text-ink/75 hover:border-ink hover:text-ink'
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={handleExportCsv}
                    disabled={filteredInquiries.length === 0}
                    className="inline-flex items-center gap-2 rounded-[4px] border border-ink bg-canvas px-3.5 py-2 text-[13px] font-bold text-ink transition-colors hover:bg-cyan-brand disabled:opacity-40"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-hidden rounded-[4px] border border-ink/15">
                {filteredInquiries.length === 0 ? (
                  <div className="p-12 text-center text-secondary-copy text-ink/60">
                    No matching inquiries found.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left text-[14px]">
                      <thead className="border-b border-ink/15 bg-ink/[0.03] text-[12px] font-bold uppercase tracking-[0.1em] text-ink/65">
                        <tr>
                          <th className="px-5 py-3.5">Ref ID</th>
                          <th className="px-5 py-3.5">Sender</th>
                          <th className="px-5 py-3.5">Subject</th>
                          <th className="px-5 py-3.5">Status</th>
                          <th className="px-5 py-3.5">Submitted</th>
                          <th className="px-5 py-3.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ink/10">
                        {filteredInquiries.map((item) => {
                          const meta = STATUS_META[item.status] || STATUS_META.new;
                          return (
                            <tr key={item.id} className="transition-colors hover:bg-ink/[0.02]">
                              <td className="whitespace-nowrap px-5 py-4 font-mono text-[13px] font-bold text-ink">
                                {item.referenceId}
                              </td>
                              <td className="px-5 py-4">
                                <p className="font-medium text-ink">{item.name}</p>
                                <p className="text-[13px] text-ink/60">{item.email}</p>
                              </td>
                              <td className="max-w-xs truncate px-5 py-4 text-ink/85">
                                {item.subject}
                              </td>
                              <td className="whitespace-nowrap px-5 py-4">
                                <span
                                  className={`inline-block rounded-[4px] border px-2.5 py-0.5 text-[12px] font-bold ${meta.className}`}
                                >
                                  {meta.label}
                                </span>
                              </td>
                              <td className="whitespace-nowrap px-5 py-4 text-[13px] text-ink/60">
                                {formatDate(item.createdAt)}
                              </td>
                              <td className="whitespace-nowrap px-5 py-4 text-right">
                                <button
                                  type="button"
                                  onClick={() => setSelectedInquiry(item)}
                                  className="rounded-[4px] border border-ink/20 px-3 py-1.5 text-[13px] font-bold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
                                >
                                  Open
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* CATALOG MODULE */}
          {activeTab === 'catalog' && (
            <div className="space-y-8">
              <div className="flex flex-col gap-2 rounded-[4px] border border-ink/15 bg-ink/[0.025] px-5 py-4 text-meta text-ink/75 sm:flex-row sm:items-center sm:justify-between">
                <span>
                  Data source:{' '}
                  <strong className="uppercase text-ink">
                    {content?.source || 'static_content'}
                  </strong>
                  . Edit records directly in Supabase Table Editor (`public.services` / `public.solutions`) or `src/data/content.js`.
                </span>
              </div>

              <div>
                <h2 className="mb-4 font-display text-xl font-bold text-ink">
                  Services ({content?.services?.length || 0})
                </h2>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {(content?.services || []).map((service) => (
                    <div
                      key={service.id}
                      className="rounded-[4px] border border-ink/15 bg-canvas p-5"
                    >
                      <div className="mb-3 flex items-center justify-between text-[12px] font-bold uppercase tracking-[0.1em] text-ink/50">
                        <span>{service.category}</span>
                        <span>{service.highlights?.length || 0} focus areas</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-ink">{service.title}</h3>
                      <p className="mt-2 text-meta text-ink/70">{service.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-4 font-display text-xl font-bold text-ink">
                  Solutions ({content?.solutions?.length || 0})
                </h2>
                <div className="grid gap-4 md:grid-cols-3">
                  {(content?.solutions || []).map((solution) => (
                    <div
                      key={solution.id}
                      className="rounded-[4px] border border-ink/15 bg-canvas p-5"
                    >
                      <span className="inline-block rounded-[4px] bg-ink px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-cyan-brand">
                        {solution.category}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-bold text-ink">
                        {solution.title}
                      </h3>
                      <p className="mt-2 text-meta text-ink/70">{solution.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PORTFOLIO MODULE */}
          {activeTab === 'projects' && (
            <div className="space-y-8">
              <div className="flex flex-col gap-2 rounded-[4px] border border-ink/15 bg-ink/[0.025] px-5 py-4 text-meta text-ink/75 sm:flex-row sm:items-center sm:justify-between">
                <span>
                  Portfolio entries are managed in{' '}
                  <code className="rounded-[4px] bg-ink/[0.07] px-1.5 py-0.5 text-[13px]">src/data/content.js</code>{' '}
                  under <code className="rounded-[4px] bg-ink/[0.07] px-1.5 py-0.5 text-[13px]">PORTFOLIO_PROJECTS</code>. Replace sample placeholders with actual project references.
                </span>
              </div>

              <div>
                <h2 className="mb-4 font-display text-xl font-bold text-ink">
                  Portfolio Projects ({PORTFOLIO_PROJECTS.length})
                </h2>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {PORTFOLIO_PROJECTS.map((project) => (
                    <div
                      key={project.id}
                      className="rounded-[4px] border border-ink/15 bg-canvas p-5"
                    >
                      <div className="mb-3 flex items-center justify-between text-[12px] font-bold uppercase tracking-[0.1em] text-ink/50">
                        <span className="rounded-[4px] bg-ink px-2 py-0.5 text-cyan-brand">{project.category}</span>
                        <span>{project.tags.length} tags</span>
                      </div>
                      <h3 className="font-display text-[16px] font-bold text-ink">{project.title}</h3>
                      <p className="mt-2 text-meta text-ink/70 line-clamp-2">{project.description}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span key={tag} className="rounded-[4px] border border-ink/15 px-2 py-0.5 text-[12px] text-ink/60">{tag}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SYSTEM STATUS MODULE */}
          {activeTab === 'settings' && (
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[4px] border border-ink/15 p-6">
                <h2 className="font-display text-lg font-bold text-ink">Live API Diagnostics</h2>
                <dl className="mt-5 divide-y divide-ink/10 text-[14px]">
                  {[
                    { label: 'API Status', value: health?.status || '—' },
                    { label: 'Environment', value: health?.environment || '—' },
                    { label: 'Database Mode', value: health?.database || storageMode },
                    {
                      label: 'Supabase Configured',
                      value: health?.supabaseConfigured ? 'Yes' : 'No',
                    },
                    {
                      label: 'SMTP Notifications',
                      value: health?.smtpConfigured ? 'Configured' : 'Not configured',
                    },
                    { label: 'Last Checked', value: formatDate(health?.timestamp) },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between py-3">
                      <dt className="text-ink/65">{row.label}</dt>
                      <dd className="font-bold text-ink">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-[4px] border border-ink/15 bg-ink p-6 text-canvas">
                <h2 className="font-display text-lg font-bold text-canvas">Security Checklist</h2>
                <ul className="mt-5 space-y-3 text-meta text-canvas/80">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-brand" />
                    <span>
                      Admin API key is stored only in browser <code className="text-canvas">sessionStorage</code> and cleared when you close the tab or sign out.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-brand" />
                    <span>
                      Supabase secret key stays strictly on the Node.js server inside <code className="text-canvas">.env</code> (gitignored).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-brand" />
                    <span>
                      Row Level Security (RLS) protects <code className="text-canvas">public.inquiries</code> from anonymous reads.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Inquiry Detail Drawer Modal */}
      {selectedInquiry && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Inquiry details"
        >
          <div
            className="absolute inset-0 bg-ink/70"
            onClick={() => setSelectedInquiry(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-ink/20 bg-canvas text-ink">
            <div className="flex items-start justify-between gap-4 border-b border-ink/15 p-6">
              <div>
                <span className="font-mono text-[13px] font-bold text-ink/60">
                  {selectedInquiry.referenceId}
                </span>
                <h2 className="mt-1 font-display text-xl font-bold text-ink">
                  {selectedInquiry.subject}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-ink/15 text-ink hover:bg-ink hover:text-canvas"
                aria-label="Close inquiry details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-6 p-6">
              <div className="space-y-2 rounded-[4px] border border-ink/15 bg-ink/[0.025] p-4 text-[14px]">
                <p className="font-bold text-ink">{selectedInquiry.name}</p>
                <a
                  href={`mailto:${selectedInquiry.email}`}
                  className="flex items-center gap-2 text-ink/80 hover:underline"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{selectedInquiry.email}</span>
                </a>
                {selectedInquiry.phone && (
                  <a
                    href={`tel:${selectedInquiry.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2 text-ink/80 hover:underline"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{selectedInquiry.phone}</span>
                  </a>
                )}
                <p className="pt-1 text-[12px] text-ink/55">
                  Submitted: {formatDate(selectedInquiry.createdAt)}
                </p>
              </div>

              <div>
                <h3 className="mb-2 text-[12px] font-bold uppercase tracking-[0.12em] text-ink/60">
                  Message
                </h3>
                <p className="whitespace-pre-wrap rounded-[4px] border border-ink/15 p-4 text-[15px] leading-relaxed text-ink/90">
                  {selectedInquiry.message}
                </p>
              </div>

              <div>
                <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.12em] text-ink/60">
                  Update Status
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {['new', 'in_review', 'resolved'].map((statusKey) => {
                    const isCurrent = selectedInquiry.status === statusKey;
                    return (
                      <button
                        key={statusKey}
                        type="button"
                        disabled={updatingId === selectedInquiry.id || isCurrent}
                        onClick={() => handleStatusChange(selectedInquiry.id, statusKey)}
                        className={`rounded-[4px] border px-3 py-2.5 text-[13px] font-bold transition-colors disabled:cursor-default ${
                          isCurrent
                            ? 'border-ink bg-cyan-brand text-ink'
                            : 'border-ink/20 bg-canvas text-ink hover:border-ink hover:bg-ink hover:text-canvas'
                        }`}
                      >
                        {STATUS_META[statusKey].label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-ink/15 p-6">
              <a
                href={`mailto:${selectedInquiry.email}?subject=${encodeURIComponent(
                  `Re: ${selectedInquiry.subject} (${selectedInquiry.referenceId})`
                )}`}
                className="btn-primary flex-1 text-[14px]"
              >
                <span>Reply via Email</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="btn-secondary text-[14px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
