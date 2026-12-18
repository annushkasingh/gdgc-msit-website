import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Database,
  Eye,
  Inbox,
  Layers,
  LogOut,
  RefreshCw,
  Search,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { logoutAuthUser } from '../services/authService';
import {
  fetchAllMembersForAdmin,
  fetchContactMessagesForAdmin,
  fetchPublicEvents,
  fetchPublicMetrics,
  seedInitialCmsCollections,
  updateContactMessageStatus,
  updateMemberStatusByAdmin,
  updateMetricByAdmin,
} from '../services/databaseService';
import {
  ACADEMIC_YEARS,
  DEPARTMENTS,
  filterMembers,
  paginateItems,
} from '../utils/validation';
import type {
  CommunityEvent,
  CommunityMetric,
  ContactMessageRecord,
  ContactStatus,
  MemberProfile,
  MembershipStatus,
} from '../types';

type AdminTab = 'members' | 'inquiries' | 'content';

const PAGE_SIZE = 10;

function formatTimestamp(val: unknown): string {
  if (!val) return '—';
  if (typeof val === 'object' && val !== null && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
  return '—';
}

export function AdminDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<AdminTab>('members');

  // Members state
  const [members, setMembers] = useState<MemberProfile[]>([]);
  const [membersLoading, setMembersLoading] = useState(true);
  const [membersError, setMembersError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMember, setSelectedMember] = useState<MemberProfile | null>(null);
  const [updatingStatusUid, setUpdatingStatusUid] = useState<string | null>(null);

  // Contact inquiries state
  const [inquiries, setInquiries] = useState<ContactMessageRecord[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);

  // Content state
  const [events, setEvents] = useState<CommunityEvent[]>([]);
  const [metrics, setMetrics] = useState<CommunityMetric[]>([]);
  const [seeding, setSeeding] = useState(false);
  const [cmsFeedback, setCmsFeedback] = useState<string | null>(null);

  const loadMembers = useCallback(async () => {
    setMembersLoading(true);
    setMembersError(null);
    try {
      const list = await fetchAllMembersForAdmin();
      setMembers(list);
    } catch (err) {
      setMembersError(
        err instanceof Error ? err.message : 'Failed to load registered members from Firestore.'
      );
    } finally {
      setMembersLoading(false);
    }
  }, []);

  const loadInquiries = useCallback(async () => {
    setInquiriesLoading(true);
    try {
      const list = await fetchContactMessagesForAdmin();
      setInquiries(list);
    } catch {
      // Handled gracefully
    } finally {
      setInquiriesLoading(false);
    }
  }, []);

  const loadCms = useCallback(async () => {
    const [ev, met] = await Promise.all([fetchPublicEvents(), fetchPublicMetrics()]);
    setEvents(ev);
    setMetrics(met);
  }, []);

  useEffect(() => {
    void loadMembers();
    void loadInquiries();
    void loadCms();
  }, [loadMembers, loadInquiries, loadCms]);

  // Filtering and pagination
  const filteredMembers = useMemo(
    () =>
      filterMembers(members, {
        searchQuery,
        academicYear: yearFilter,
        department: deptFilter,
        status: statusFilter,
      }),
    [members, searchQuery, yearFilter, deptFilter, statusFilter]
  );

  const { slice: pagedMembers, totalPages, currentPage: safePage } = useMemo(
    () => paginateItems(filteredMembers, currentPage, PAGE_SIZE),
    [filteredMembers, currentPage]
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, yearFilter, deptFilter, statusFilter]);

  const activeCount = members.filter((m) => m.membershipStatus === 'active').length;
  const pendingCount = members.filter((m) => m.membershipStatus === 'pending').length;

  const handleMemberStatusChange = async (uid: string, nextStatus: MembershipStatus) => {
    setUpdatingStatusUid(uid);
    try {
      await updateMemberStatusByAdmin(uid, nextStatus);
      setMembers((prev) =>
        prev.map((m) => (m.uid === uid ? { ...m, membershipStatus: nextStatus } : m))
      );
      if (selectedMember?.uid === uid) {
        setSelectedMember((prev) => (prev ? { ...prev, membershipStatus: nextStatus } : null));
      }
    } finally {
      setUpdatingStatusUid(null);
    }
  };

  const handleInquiryStatusChange = async (id: string, status: ContactStatus) => {
    await updateContactMessageStatus(id, status);
    setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
  };

  const handleSeedCms = async () => {
    setSeeding(true);
    setCmsFeedback(null);
    try {
      await seedInitialCmsCollections();
      await loadCms();
      setCmsFeedback('Initial community events, projects, team slots, and metrics have been written to Firestore.');
    } catch (err) {
      setCmsFeedback(err instanceof Error ? err.message : 'Unable to seed collections.');
    } finally {
      setSeeding(false);
    }
  };

  const handleSaveMetricValue = async (metric: CommunityMetric, nextValue: string, nextUnit: string) => {
    await updateMetricByAdmin(metric.id, {
      label: metric.label,
      value: nextValue.trim() || 'TBA',
      unit: nextUnit.trim() || metric.unit,
      note: metric.note,
      isPlaceholder: nextValue.trim().toUpperCase() === 'TBA',
      accentColor: metric.accentColor,
      orderIndex: metric.orderIndex,
    });
    await loadCms();
    setCmsFeedback(`Updated metric "${metric.label}" in Cloud Firestore.`);
  };

  const handleLogout = async () => {
    await logoutAuthUser();
    navigate('/admin/login', { replace: true });
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#FAFAFA] dark:bg-[#0D1015] text-neutral-900 dark:text-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-5 space-y-6">
            <div className="space-y-1 pb-4 border-b border-neutral-200 dark:border-neutral-800">
              <p className="text-xs font-mono text-[#4285F4]">Admin Console</p>
              <h1 className="font-display text-lg font-bold text-neutral-950 dark:text-white">
                GDGC MSIT Operations
              </h1>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                {user?.email}
              </p>
            </div>

            <nav aria-label="Admin sections" className="space-y-1.5">
              <button
                type="button"
                onClick={() => setActiveTab('members')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'members'
                    ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950'
                    : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Users className="w-4 h-4" />
                  <span>Members</span>
                </span>
                <span className="font-mono text-xs tabular-nums">{members.length}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('inquiries')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'inquiries'
                    ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950'
                    : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Inbox className="w-4 h-4" />
                  <span>Inquiries</span>
                </span>
                <span className="font-mono text-xs tabular-nums">{inquiries.length}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('content')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'content'
                    ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950'
                    : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Layers className="w-4 h-4" />
                  <span>Site Content</span>
                </span>
              </button>
            </nav>

            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            </div>
          </aside>

          {/* Main Dashboard Viewport */}
          <div className="lg:col-span-9 space-y-6">
            {/* Overview KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-4 space-y-1">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Total Members</p>
                <p className="font-display text-2xl font-bold tabular-nums text-neutral-950 dark:text-white">
                  {members.length}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-4 space-y-1">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Active Members</p>
                <p className="font-display text-2xl font-bold tabular-nums text-[#16A34A] dark:text-[#4ADE80]">
                  {activeCount}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-4 space-y-1">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Pending Review</p>
                <p className="font-display text-2xl font-bold tabular-nums text-[#D97706] dark:text-[#FBBF24]">
                  {pendingCount}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-4 space-y-1">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Inquiries</p>
                <p className="font-display text-2xl font-bold tabular-nums text-[#4285F4]">
                  {inquiries.length}
                </p>
              </div>
            </div>

            {activeTab === 'members' && (
              <section className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                      Registered Members
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Fetched directly from Cloud Firestore (/users). Only authorized admins can view all records.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void loadMembers()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors self-start sm:self-auto"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Refresh</span>
                  </button>
                </div>

                {/* Search & Filters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      aria-label="Search members"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, email, skill..."
                      className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] pl-9 pr-3 py-2 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40"
                    />
                  </div>

                  <select
                    aria-label="Filter by academic year"
                    value={yearFilter}
                    onChange={(e) => setYearFilter(e.target.value)}
                    className="rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3 py-2 text-sm text-neutral-900 dark:text-neutral-100"
                  >
                    <option value="all">All Academic Years</option>
                    {ACADEMIC_YEARS.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Filter by department"
                    value={deptFilter}
                    onChange={(e) => setDeptFilter(e.target.value)}
                    className="rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3 py-2 text-sm text-neutral-900 dark:text-neutral-100"
                  >
                    <option value="all">All Departments</option>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Filter by membership status"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3 py-2 text-sm text-neutral-900 dark:text-neutral-100"
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="active">Active</option>
                    <option value="alumni">Alumni</option>
                  </select>
                </div>

                {/* Loading / Error / Empty / Table States */}
                {membersLoading ? (
                  <div className="space-y-2.5 py-4">
                    {[1, 2, 3, 4].map((row) => (
                      <div
                        key={row}
                        className="h-11 rounded-lg bg-neutral-100 dark:bg-neutral-800/70 animate-pulse"
                      />
                    ))}
                  </div>
                ) : membersError ? (
                  <div
                    role="alert"
                    className="rounded-lg border border-[#EA4335]/40 bg-[#EA4335]/10 p-5 space-y-3"
                  >
                    <p className="text-sm font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                      {membersError}
                    </p>
                    <button
                      type="button"
                      onClick={() => void loadMembers()}
                      className="px-3.5 py-1.5 rounded-lg bg-[#EA4335] text-white text-xs font-medium"
                    >
                      Retry Query
                    </button>
                  </div>
                ) : filteredMembers.length === 0 ? (
                  <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#11151C] p-10 text-center space-y-2">
                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {members.length === 0
                        ? 'No registered members in Firestore yet.'
                        : 'No members match the active search or filters.'}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {members.length === 0
                        ? 'New student registrations from /register will appear here automatically.'
                        : 'Try clearing your search query or switching department/year filters.'}
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Desktop Compact Table */}
                    <div className="hidden md:block overflow-x-auto border border-neutral-200 dark:border-neutral-800 rounded-lg">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#11151C] text-xs font-medium text-neutral-500 dark:text-neutral-400">
                            <th className="py-2.5 px-4">Member</th>
                            <th className="py-2.5 px-4">Department</th>
                            <th className="py-2.5 px-4">Year</th>
                            <th className="py-2.5 px-4">Registered</th>
                            <th className="py-2.5 px-4">Status</th>
                            <th className="py-2.5 px-4 text-right">Details</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                          {pagedMembers.map((member) => (
                            <tr
                              key={member.uid}
                              className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors"
                            >
                              <td className="py-2.5 px-4">
                                <p className="font-medium text-neutral-950 dark:text-white">
                                  {member.fullName}
                                </p>
                                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                  {member.email}
                                </p>
                              </td>
                              <td className="py-2.5 px-4 text-xs text-neutral-700 dark:text-neutral-300 max-w-[200px] truncate">
                                {member.department}
                              </td>
                              <td className="py-2.5 px-4 text-xs text-neutral-700 dark:text-neutral-300 whitespace-nowrap">
                                {member.academicYear}
                              </td>
                              <td className="py-2.5 px-4 text-xs font-mono tabular-nums text-neutral-600 dark:text-neutral-400 whitespace-nowrap">
                                {formatTimestamp(member.createdAt)}
                              </td>
                              <td className="py-2.5 px-4 text-xs font-medium capitalize">
                                <span
                                  className={
                                    member.membershipStatus === 'active'
                                      ? 'text-[#16A34A] dark:text-[#4ADE80]'
                                      : member.membershipStatus === 'alumni'
                                        ? 'text-[#4285F4]'
                                        : 'text-[#D97706] dark:text-[#FBBF24]'
                                  }
                                >
                                  {member.membershipStatus}
                                </span>
                              </td>
                              <td className="py-2.5 px-4 text-right">
                                <button
                                  type="button"
                                  onClick={() => setSelectedMember(member)}
                                  aria-label={`View details for ${member.fullName}`}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#4285F4] hover:underline"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>Inspect</span>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile Cards */}
                    <div className="md:hidden space-y-3">
                      {pagedMembers.map((member) => (
                        <div
                          key={member.uid}
                          className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-4 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-semibold text-sm text-neutral-950 dark:text-white">
                                {member.fullName}
                              </p>
                              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                {member.email}
                              </p>
                            </div>
                            <span className="text-xs font-medium capitalize text-neutral-700 dark:text-neutral-300">
                              {member.membershipStatus}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-600 dark:text-neutral-400">
                            {member.academicYear} · {member.department}
                          </p>
                          <button
                            type="button"
                            onClick={() => setSelectedMember(member)}
                            className="text-xs font-semibold text-[#4285F4]"
                          >
                            View Registration Details
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                      <div className="flex items-center justify-between pt-2 text-xs text-neutral-600 dark:text-neutral-400">
                        <span className="font-mono tabular-nums">
                          Page {safePage} of {totalPages} · {filteredMembers.length} matching records
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={safePage <= 1}
                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                            aria-label="Previous page"
                            className="p-1.5 rounded-md border border-neutral-300 dark:border-neutral-700 disabled:opacity-40"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={safePage >= totalPages}
                            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                            aria-label="Next page"
                            className="p-1.5 rounded-md border border-neutral-300 dark:border-neutral-700 disabled:opacity-40"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </section>
            )}

            {activeTab === 'inquiries' && (
              <section className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                      Contact Inquiries
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Submissions sent from the public website contact form.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void loadInquiries()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-medium"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Refresh</span>
                  </button>
                </div>

                {inquiriesLoading ? (
                  <p className="text-sm text-neutral-500">Loading inquiries...</p>
                ) : inquiries.length === 0 ? (
                  <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
                    No contact inquiries received yet.
                  </div>
                ) : (
                  <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-lg">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="p-5 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <p className="font-semibold text-sm text-neutral-950 dark:text-white">
                              {inq.senderName}{' '}
                              <span className="font-normal text-neutral-500 dark:text-neutral-400">
                                ({inq.senderEmail})
                              </span>
                            </p>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">
                              {inq.topic} · {formatTimestamp(inq.createdAt)}
                            </p>
                          </div>

                          <select
                            aria-label={`Status for inquiry from ${inq.senderName}`}
                            value={inq.status}
                            onChange={(e) =>
                              void handleInquiryStatusChange(inq.id, e.target.value as ContactStatus)
                            }
                            className="rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-2.5 py-1.5 text-xs font-medium"
                          >
                            <option value="new">New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="resolved">Resolved</option>
                          </select>
                        </div>

                        <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                          {inq.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {activeTab === 'content' && (
              <section className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
                  <div>
                    <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                      Public Content & Metrics Management
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Publish initial community records to Firestore or update verified impact metrics live.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleSeedCms()}
                    disabled={seeding}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#4285F4] hover:bg-[#3367D6] disabled:opacity-60 text-white text-xs font-semibold shrink-0"
                  >
                    <Database className="w-3.5 h-3.5" />
                    <span>{seeding ? 'Syncing...' : 'Sync Default Data to Firestore'}</span>
                  </button>
                </div>

                {cmsFeedback && (
                  <div
                    role="status"
                    className="rounded-lg border border-[#34A853]/40 bg-[#34A853]/10 px-4 py-3 text-xs text-[#15803D] dark:text-[#86EFAC]"
                  >
                    {cmsFeedback}
                  </div>
                )}

                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    Impact Metrics (Editable Live)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {metrics.map((metric) => (
                      <MetricEditorRow
                        key={metric.id}
                        metric={metric}
                        onSave={(val, unit) => handleSaveMetricValue(metric, val, unit)}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    Active Events List ({events.length})
                  </h3>
                  <ul className="divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-lg text-sm">
                    {events.map((ev) => (
                      <li key={ev.id} className="p-3.5 flex items-center justify-between gap-4">
                        <div>
                          <p className="font-medium text-neutral-900 dark:text-neutral-100">
                            {ev.title}
                          </p>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            {ev.category} · {ev.dateLabel} · {ev.location}
                          </p>
                        </div>
                        <span className="text-xs font-mono text-neutral-500 capitalize">
                          {ev.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* Member Detail Modal */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Registration details for ${selectedMember.fullName}`}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="max-w-lg w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151A22] p-6 sm:p-7 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
              <div>
                <p className="text-xs font-mono text-[#4285F4]">Member Registration Record</p>
                <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                  {selectedMember.fullName}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {selectedMember.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Close member details"
                className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <dt className="text-xs text-neutral-500 dark:text-neutral-400">Academic Year</dt>
                  <dd className="font-medium">{selectedMember.academicYear}</dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-500 dark:text-neutral-400">Registered On</dt>
                  <dd className="font-mono text-xs tabular-nums">
                    {formatTimestamp(selectedMember.createdAt)}
                  </dd>
                </div>
              </div>

              <div>
                <dt className="text-xs text-neutral-500 dark:text-neutral-400">Department / Course</dt>
                <dd className="font-medium">{selectedMember.department}</dd>
              </div>

              <div>
                <dt className="text-xs text-neutral-500 dark:text-neutral-400">Areas of Interest</dt>
                <dd className="text-xs text-neutral-700 dark:text-neutral-300 mt-0.5">
                  {selectedMember.interests?.length
                    ? selectedMember.interests.join(' · ')
                    : 'None specified'}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-neutral-500 dark:text-neutral-400">Technical Skills</dt>
                <dd className="text-xs font-mono text-neutral-700 dark:text-neutral-300 mt-0.5">
                  {selectedMember.skills?.length
                    ? selectedMember.skills.join(', ')
                    : 'None specified'}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-neutral-500 dark:text-neutral-400">
                  Reason for Joining
                </dt>
                <dd className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed mt-0.5">
                  {selectedMember.reasonForJoining || 'No statement provided.'}
                </dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
              <label
                htmlFor="modal-member-status"
                className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300"
              >
                Update Administrative Membership Status
              </label>
              <div className="flex items-center gap-3">
                <select
                  id="modal-member-status"
                  value={selectedMember.membershipStatus}
                  disabled={updatingStatusUid === selectedMember.uid}
                  onChange={(e) =>
                    void handleMemberStatusChange(
                      selectedMember.uid,
                      e.target.value as MembershipStatus
                    )
                  }
                  className="flex-1 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3 py-2 text-sm capitalize"
                >
                  <option value="pending">Pending</option>
                  <option value="active">Active</option>
                  <option value="alumni">Alumni</option>
                </select>
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  className="px-4 py-2 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-sm font-medium"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function MetricEditorRow({
  metric,
  onSave,
}: {
  metric: CommunityMetric;
  onSave: (val: string, unit: string) => Promise<void>;
}) {
  const [val, setVal] = useState(metric.value);
  const [unit, setUnit] = useState(metric.unit);
  const [saving, setSaving] = useState(false);

  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-4 space-y-3">
      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
        {metric.label}
      </p>
      <div className="grid grid-cols-2 gap-2">
        <input
          type="text"
          aria-label={`${metric.label} value`}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-2.5 py-1.5 text-sm font-mono"
        />
        <input
          type="text"
          aria-label={`${metric.label} unit`}
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-2.5 py-1.5 text-xs"
        />
      </div>
      <button
        type="button"
        disabled={saving}
        onClick={async () => {
          setSaving(true);
          try {
            await onSave(val, unit);
          } finally {
            setSaving(false);
          }
        }}
        className="px-3 py-1.5 rounded-md border border-neutral-300 dark:border-neutral-700 text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800"
      >
        {saving ? 'Saving...' : 'Save Metric'}
      </button>
    </div>
  );
}
