import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  Download,
  FileJson,
  Loader2,
  LogOut,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { DevOrbitLogo } from './DevOrbitLogo';
import {
  checkIsAuthorizedAdmin,
  deleteWaitlistSignup,
  fetchWaitlistSignupsPage,
  signInAdminWithGoogle,
  signOutAdmin,
  subscribeToAuthState,
} from '../services/adminWaitlistService';
import { isFirebaseConfigured } from '../services/firebase';
import {
  computeWaitlistSummary,
  filterWaitlistRecords,
  formatEmailsForCopy,
  formatSignupTimestamp,
  serializeWaitlistToCsv,
  serializeWaitlistToJson,
  type WaitlistRecord,
} from '../utils/waitlistExport';

interface AdminDashboardProps {
  onExitAdmin: () => void;
}

function triggerFileDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return 'Sign-in popup was closed before completing. Click "Sign in with Google" to try again.';
  }
  if (code === 'auth/popup-blocked') {
    return 'Your browser blocked the Google sign-in popup. Allow popups for this site and try again.';
  }
  if (code === 'auth/unauthorized-domain') {
    return 'This domain is not listed under Firebase Console → Authentication → Settings → Authorized domains yet. Add this domain there to sign in.';
  }
  return error instanceof Error ? error.message : 'Unable to complete Google sign-in right now.';
}

function getQueryErrorMessage(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';
  const message = error instanceof Error ? error.message : String(error);

  if (code === 'permission-denied' || message.includes('Missing or insufficient permissions')) {
    return 'Firestore denied access to waitlist_signups. Make sure you are signed in with a verified admin account and that the latest Firestore rules are deployed.';
  }
  if (code === 'resource-exhausted' || message.toLowerCase().includes('quota')) {
    return 'Daily Firestore read quota exceeded. Free tier limits reset daily at midnight Pacific time.';
  }
  return 'Could not load waitlist signups from Firestore. Check your connection and try refreshing.';
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onExitAdmin }) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [records, setRecords] = useState<WaitlistRecord[]>([]);
  const [lastDoc, setLastDoc] = useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loadingRecords, setLoadingRecords] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [queryError, setQueryError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [campusFilter, setCampusFilter] = useState('all');
  const [copiedEmails, setCopiedEmails] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const firebaseReady = isFirebaseConfigured();

  // Auth readiness gate
  useEffect(() => {
    const unsubscribe = subscribeToAuthState((nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      setAuthError(null);
    });
    return unsubscribe;
  }, []);

  // Verify admin authorization once auth settles
  useEffect(() => {
    let active = true;
    if (!authReady) return;

    if (!user) {
      setIsAuthorized(false);
      setRecords([]);
      setLastDoc(null);
      setHasMore(false);
      return;
    }

    setIsAuthorized(null);
    checkIsAuthorizedAdmin(user).then((allowed) => {
      if (active) setIsAuthorized(allowed);
    });

    return () => {
      active = false;
    };
  }, [authReady, user]);

  const loadInitialSignups = useCallback(async () => {
    setLoadingRecords(true);
    setQueryError(null);
    try {
      const page = await fetchWaitlistSignupsPage(null);
      setRecords(page.records);
      setLastDoc(page.lastDoc);
      setHasMore(page.hasMore);
    } catch (error) {
      setQueryError(getQueryErrorMessage(error));
    } finally {
      setLoadingRecords(false);
    }
  }, []);

  const loadMoreSignups = useCallback(async () => {
    if (!lastDoc || loadingMore) return;
    setLoadingMore(true);
    setQueryError(null);
    try {
      const page = await fetchWaitlistSignupsPage(lastDoc);
      setRecords((prev) => {
        const seen = new Set(prev.map((r) => r.id));
        const merged = [...prev];
        for (const item of page.records) {
          if (!seen.has(item.id)) merged.push(item);
        }
        return merged;
      });
      setLastDoc(page.lastDoc);
      setHasMore(page.hasMore);
    } catch (error) {
      setQueryError(getQueryErrorMessage(error));
    } finally {
      setLoadingMore(false);
    }
  }, [lastDoc, loadingMore]);

  useEffect(() => {
    if (authReady && user && isAuthorized === true) {
      void loadInitialSignups();
    }
  }, [authReady, user, isAuthorized, loadInitialSignups]);

  const summary = useMemo(() => computeWaitlistSummary(records), [records]);
  const filteredRecords = useMemo(
    () => filterWaitlistRecords(records, { search, campusFilter }),
    [records, search, campusFilter]
  );

  const distinctCampuses = useMemo(
    () => summary.topCampuses.map((item) => item.campus),
    [summary.topCampuses]
  );

  const handleSignIn = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInAdminWithGoogle();
    } catch (error) {
      setAuthError(getAuthErrorMessage(error));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signOutAdmin();
    } finally {
      setAuthBusy(false);
    }
  };

  const handleDownloadCsv = () => {
    if (filteredRecords.length === 0) return;
    const dateStamp = new Date().toISOString().slice(0, 10);
    const suffix = search.trim() || campusFilter !== 'all' ? '-filtered' : '';
    const csv = serializeWaitlistToCsv(filteredRecords);
    triggerFileDownload(
      csv,
      `dev-orbit-waitlist${suffix}-${dateStamp}.csv`,
      'text/csv;charset=utf-8;'
    );
  };

  const handleDownloadJson = () => {
    if (filteredRecords.length === 0) return;
    const dateStamp = new Date().toISOString().slice(0, 10);
    const suffix = search.trim() || campusFilter !== 'all' ? '-filtered' : '';
    const json = serializeWaitlistToJson(filteredRecords);
    triggerFileDownload(
      json,
      `dev-orbit-waitlist${suffix}-${dateStamp}.json`,
      'application/json;charset=utf-8;'
    );
  };

  const handleCopyEmails = async () => {
    const emailList = formatEmailsForCopy(filteredRecords);
    if (!emailList) return;
    try {
      await navigator.clipboard.writeText(emailList);
      setCopiedEmails(true);
      window.setTimeout(() => setCopiedEmails(false), 2200);
    } catch {
      setQueryError('Clipboard access was denied by the browser. Use Download CSV instead.');
    }
  };

  const handleDeleteRecord = async (recordId: string) => {
    setDeletingId(recordId);
    setQueryError(null);
    try {
      await deleteWaitlistSignup(recordId);
      setRecords((prev) => prev.filter((item) => item.id !== recordId));
      setConfirmDeleteId(null);
    } catch (error) {
      setQueryError(getQueryErrorMessage(error));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col bg-white text-[#0A0B09]">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#0A0B09]/10 bg-white/92 backdrop-blur-md">
        <div className="max-w-[1200px] h-full mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-[#0A0B09] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to site</span>
            </button>
            <span className="text-[#0A0B09]/20" aria-hidden="true">
              /
            </span>
            <DevOrbitLogo size="sm" />
            <span className="hidden sm:inline text-[#0A0B09]/20" aria-hidden="true">
              /
            </span>
            <span className="hidden sm:inline font-mono text-xs font-medium text-[#2C7A00] whitespace-nowrap">
              Waitlist Admin
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {user && (
              <>
                <span className="hidden md:inline text-xs text-neutral-600 truncate max-w-[220px]">
                  {user.email}
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={authBusy}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 border border-[#0A0B09]/20 text-xs font-medium text-neutral-800 hover:border-[#0A0B09] hover:text-[#0A0B09] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Sign out</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-10 sm:py-14">
        {!firebaseReady ? (
          <div className="max-w-xl mx-auto border border-[#0A0B09]/14 bg-[#F6F8F4] p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-amber-800">
              <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h1 className="font-display font-bold text-3xl text-[#0A0B09]">
                Firebase not configured
              </h1>
            </div>
            <p className="text-sm text-neutral-700 leading-relaxed">
              This deployment does not have an active Firebase configuration, so waitlist records
              cannot be loaded.
            </p>
          </div>
        ) : !authReady || (user && isAuthorized === null) ? (
          <div className="max-w-xl mx-auto border border-[#0A0B09]/14 bg-[#F6F8F4] p-8 flex items-center gap-3 text-neutral-700">
            <Loader2 className="w-5 h-5 animate-spin text-[#2C7A00]" aria-hidden="true" />
            <span className="text-sm">Checking administrator session…</span>
          </div>
        ) : !user ? (
          /* Signed-out Admin Gate */
          <section
            aria-labelledby="admin-signin-heading"
            className="max-w-xl mx-auto border border-[#0A0B09]/14 bg-[#F6F8F4] p-7 sm:p-10 space-y-6"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs font-medium text-[#2C7A00] tracking-[0.06em]">
                Protected access · Firestore waitlist
              </p>
              <h1
                id="admin-signin-heading"
                className="font-display font-extrabold text-[#0A0B09] text-[clamp(2.2rem,4.5vw,3.1rem)] leading-[0.98] tracking-[-0.015em]"
              >
                Dev Orbit Waitlist Console
              </h1>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                Sign in with your authorized Google account to view student signups across
                Pakistani universities and entrance tracks, filter by campus, and export CSV or
                JSON lists.
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 border border-red-300 bg-red-50 text-red-900 text-sm"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleSignIn}
                disabled={authBusy}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 bg-[#75FF00] text-[#0A0B09] text-sm sm:text-base font-semibold hover:bg-[#64E000] active:scale-[0.98] transition-[background-color,transform] cursor-pointer whitespace-nowrap disabled:opacity-60"
              >
                {authBusy ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                    <span>Signing in…</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Sign in with Google</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onExitAdmin}
                className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 border border-[#0A0B09]/20 bg-white text-sm font-medium text-[#0A0B09] hover:border-[#0A0B09] transition-colors cursor-pointer whitespace-nowrap"
              >
                Return to waitlist page
              </button>
            </div>

            <div className="pt-5 border-t border-[#0A0B09]/12 space-y-1.5 text-xs text-neutral-600 leading-relaxed">
              <p>Access is restricted to verified Dev Orbit administrators.</p>
              <p>
                Student emails remain private—public visitors can only submit new signups and
                cannot read or list waitlist records.
              </p>
            </div>
          </section>
        ) : !isAuthorized ? (
          /* Signed in with non-admin account */
          <section
            aria-labelledby="admin-denied-heading"
            className="max-w-xl mx-auto border border-[#0A0B09]/14 bg-[#F6F8F4] p-7 sm:p-10 space-y-5"
          >
            <div className="flex items-center gap-2.5 text-amber-800">
              <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
              <p className="font-mono text-xs font-medium tracking-[0.06em]">Access restricted</p>
            </div>
            <h1
              id="admin-denied-heading"
              className="font-display font-extrabold text-[#0A0B09] text-3xl sm:text-4xl leading-tight"
            >
              This account is not a Dev Orbit admin.
            </h1>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              You are signed in as{' '}
              <span className="font-mono text-[#0A0B09] font-medium">
                {user.email ?? 'an unverified account'}
              </span>
              . Only verified Dev Orbit administrators can view or download student waitlist records.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleSignIn}
                disabled={authBusy}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-[#75FF00] text-[#0A0B09] text-sm font-semibold hover:bg-[#64E000] transition-colors cursor-pointer whitespace-nowrap"
              >
                Switch Google account
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={authBusy}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 border border-[#0A0B09]/20 bg-white text-sm font-medium text-[#0A0B09] hover:border-[#0A0B09] transition-colors cursor-pointer whitespace-nowrap"
              >
                Sign out
              </button>
            </div>
          </section>
        ) : (
          /* Authorized Admin Dashboard */
          <div className="space-y-8">
            {/* Header & Primary Export Actions */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#0A0B09]/12">
              <div className="space-y-2">
                <p className="font-mono text-xs font-medium text-[#2C7A00] tracking-[0.06em]">
                  Firestore · waitlist_signups
                </p>
                <h1 className="font-display font-extrabold text-[#0A0B09] text-[clamp(2.2rem,4vw,3.3rem)] leading-[0.98] tracking-[-0.015em]">
                  Waitlist Signups
                </h1>
                <p className="text-sm text-neutral-600">
                  Review incoming Pakistani university &amp; entrance students and download
                  spreadsheet-ready exports.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  disabled={filteredRecords.length === 0 || loadingRecords}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#75FF00] text-[#0A0B09] text-sm font-semibold hover:bg-[#64E000] active:scale-[0.98] transition-[background-color,transform] cursor-pointer whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Download CSV{filteredRecords.length > 0 ? ` (${filteredRecords.length})` : ''}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadJson}
                  disabled={filteredRecords.length === 0 || loadingRecords}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 border border-[#0A0B09]/20 bg-white text-sm font-medium text-[#0A0B09] hover:border-[#0A0B09] hover:bg-[#F6F8F4] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  <FileJson className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Download JSON</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmails}
                  disabled={filteredRecords.length === 0 || loadingRecords}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 border border-[#0A0B09]/20 bg-white text-sm font-medium text-[#0A0B09] hover:border-[#0A0B09] hover:bg-[#F6F8F4] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  {copiedEmails ? (
                    <>
                      <Check className="w-4 h-4 text-[#2C7A00] shrink-0" aria-hidden="true" />
                      <span className="text-[#2C7A00] font-semibold">Copied emails</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copy emails</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={loadInitialSignups}
                  disabled={loadingRecords}
                  aria-label="Refresh waitlist signups"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 border border-[#0A0B09]/20 bg-white text-sm font-medium text-neutral-800 hover:border-[#0A0B09] hover:text-[#0A0B09] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
                >
                  <RefreshCw
                    className={`w-4 h-4 shrink-0 ${loadingRecords ? 'animate-spin text-[#2C7A00]' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Refresh</span>
                </button>
              </div>
            </div>

            {/* 4-column Hairline Summary Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#0A0B09]/14 divide-y lg:divide-y-0 divide-x divide-[#0A0B09]/12 bg-[#F6F8F4]">
              <div className="p-5">
                <p className="text-xs text-neutral-600">Total loaded</p>
                <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-medium text-[#0A0B09] tabular-nums">
                  {summary.total}
                  {hasMore ? '+' : ''}
                </p>
              </div>
              <div className="p-5">
                <p className="text-xs text-neutral-600">Unique campuses</p>
                <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-medium text-[#0A0B09] tabular-nums">
                  {summary.uniqueCampuses}
                </p>
              </div>
              <div className="p-5">
                <p className="text-xs text-neutral-600">Entrance / Pre-Uni</p>
                <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-medium text-[#2C7A00] tabular-nums">
                  {summary.entranceCount}
                </p>
              </div>
              <div className="p-5">
                <p className="text-xs text-neutral-600">With curiosity note</p>
                <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-medium text-[#0A0B09] tabular-nums">
                  {summary.withCuriosityCount}
                </p>
              </div>
            </div>

            {/* Top Campuses Quick Filter Bar */}
            {summary.topCampuses.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-neutral-600">Top campuses &amp; tracks</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    aria-pressed={campusFilter === 'all'}
                    onClick={() => setCampusFilter('all')}
                    className={`min-h-[34px] px-3 py-1 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                      campusFilter === 'all'
                        ? 'border-[#0A0B09] bg-[#75FF00] text-[#0A0B09] font-semibold'
                        : 'border-[#0A0B09]/15 bg-[#F6F8F4] text-neutral-800 hover:border-[#0A0B09]/40'
                    }`}
                  >
                    All ({summary.total})
                  </button>
                  {summary.entranceCount > 0 && (
                    <button
                      type="button"
                      aria-pressed={campusFilter === 'entrance'}
                      onClick={() =>
                        setCampusFilter(campusFilter === 'entrance' ? 'all' : 'entrance')
                      }
                      className={`min-h-[34px] px-3 py-1 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                        campusFilter === 'entrance'
                          ? 'border-[#0A0B09] bg-[#75FF00] text-[#0A0B09] font-semibold'
                          : 'border-[#0A0B09]/15 bg-[#F6F8F4] text-neutral-800 hover:border-[#0A0B09]/40'
                      }`}
                    >
                      Entrance / Pre-University ({summary.entranceCount})
                    </button>
                  )}
                  {summary.topCampuses.slice(0, 6).map((item) => {
                    const active = campusFilter === item.campus;
                    return (
                      <button
                        key={item.campus}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setCampusFilter(active ? 'all' : item.campus)}
                        className={`min-h-[34px] px-3 py-1 text-xs border transition-colors cursor-pointer max-w-[260px] truncate ${
                          active
                            ? 'border-[#0A0B09] bg-[#75FF00] text-[#0A0B09] font-semibold'
                            : 'border-[#0A0B09]/15 bg-[#F6F8F4] text-neutral-800 hover:border-[#0A0B09]/40'
                        }`}
                        title={item.campus}
                      >
                        {item.campus} ({item.count})
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Search & Campus Select Toolbar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-7 relative">
                <label htmlFor="admin-search" className="sr-only">
                  Search signups
                </label>
                <Search
                  className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="admin-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, email, university, or curiosity topic..."
                  className="w-full min-h-[44px] pl-10 pr-4 py-2 bg-white border border-[#0A0B09]/20 text-sm text-[#0A0B09] placeholder:text-neutral-500 focus:outline-none focus:border-[#0A0B09] transition-colors"
                />
              </div>

              <div className="md:col-span-5">
                <label htmlFor="admin-campus-filter" className="sr-only">
                  Filter by university or track
                </label>
                <select
                  id="admin-campus-filter"
                  value={campusFilter}
                  onChange={(e) => setCampusFilter(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-[#0A0B09]/20 text-sm text-[#0A0B09] focus:outline-none focus:border-[#0A0B09] transition-colors"
                >
                  <option value="all">All universities &amp; tracks ({summary.total})</option>
                  <option value="entrance">
                    Entrance / Pre-University ({summary.entranceCount})
                  </option>
                  {distinctCampuses.map((campus) => (
                    <option key={campus} value={campus}>
                      {campus}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {queryError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-4 border border-red-300 bg-red-50 text-red-900 text-sm"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
                <span>{queryError}</span>
              </div>
            )}

            {/* Data Table / States */}
            {loadingRecords ? (
              <div className="border border-[#0A0B09]/14 bg-white divide-y divide-[#0A0B09]/10">
                {[0, 1, 2, 3, 4].map((row) => (
                  <div key={row} className="px-5 py-4 flex items-center justify-between gap-4">
                    <div className="h-4 w-44 bg-[#0A0B09]/10" />
                    <div className="h-4 w-56 bg-[#0A0B09]/10 hidden sm:block" />
                    <div className="h-4 w-28 bg-[#0A0B09]/10" />
                  </div>
                ))}
              </div>
            ) : records.length === 0 ? (
              <div className="border border-[#0A0B09]/14 bg-[#F6F8F4] p-10 text-center space-y-3">
                <h2 className="font-display font-bold text-2xl text-[#0A0B09]">
                  No waitlist signups yet
                </h2>
                <p className="text-sm text-neutral-600 max-w-md mx-auto">
                  As soon as students submit the Dev Orbit waitlist form, their name, email,
                  university or entrance track, and curiosity notes will appear here.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onExitAdmin}
                    className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 border border-[#0A0B09]/25 bg-white text-sm font-medium text-[#0A0B09] hover:border-[#0A0B09] hover:bg-[#75FF00] transition-colors cursor-pointer"
                  >
                    Open public waitlist form
                  </button>
                </div>
              </div>
            ) : filteredRecords.length === 0 ? (
              <div className="border border-[#0A0B09]/14 bg-[#F6F8F4] p-10 text-center space-y-3">
                <h2 className="font-display font-bold text-2xl text-[#0A0B09]">
                  No matching students
                </h2>
                <p className="text-sm text-neutral-600">
                  Try clearing your search or selecting a different university filter.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setCampusFilter('all');
                    }}
                    className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 border border-[#0A0B09]/25 bg-white text-sm font-medium text-[#0A0B09] hover:border-[#0A0B09] hover:bg-[#75FF00] transition-colors cursor-pointer"
                  >
                    Clear filters
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-neutral-600">
                  <span className="font-mono tabular-nums">
                    Showing {filteredRecords.length} of {records.length} loaded signups
                  </span>
                  <span>Newest first</span>
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block border border-[#0A0B09]/14 bg-white overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-[#F6F8F4]">
                      <tr className="border-b border-[#0A0B09]/14 text-xs text-neutral-700 font-medium">
                        <th className="py-3 px-4 font-mono w-12">#</th>
                        <th className="py-3 px-4">Student</th>
                        <th className="py-3 px-4">University / Track</th>
                        <th className="py-3 px-4">Curiosity Note</th>
                        <th className="py-3 px-4 whitespace-nowrap">Signed Up</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0A0B09]/10 text-sm">
                      {filteredRecords.map((record, index) => {
                        const isConfirming = confirmDeleteId === record.id;
                        const isDeleting = deletingId === record.id;
                        return (
                          <tr
                            key={record.id}
                            className="hover:bg-[#F6F8F4]/75 transition-colors align-top"
                          >
                            <td className="py-3.5 px-4 font-mono text-xs text-neutral-500 tabular-nums">
                              {index + 1}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="font-medium text-[#0A0B09]">{record.name}</div>
                              <div className="font-mono text-xs text-neutral-600 mt-0.5 break-all">
                                {record.email}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-neutral-800 max-w-[240px]">
                              {record.university}
                            </td>
                            <td className="py-3.5 px-4 text-neutral-700 max-w-[280px]">
                              {record.curiosity ? (
                                record.curiosity
                              ) : (
                                <span className="text-neutral-400">—</span>
                              )}
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-neutral-600 whitespace-nowrap tabular-nums">
                              {formatSignupTimestamp(record.createdAtIso)}
                            </td>
                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              {isConfirming ? (
                                <div className="inline-flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteRecord(record.id)}
                                    disabled={isDeleting}
                                    className="px-2.5 py-1 text-xs font-medium bg-red-50 border border-red-300 text-red-800 hover:bg-red-100 cursor-pointer"
                                  >
                                    {isDeleting ? 'Removing…' : 'Confirm'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    disabled={isDeleting}
                                    className="px-2 py-1 text-xs text-neutral-600 hover:text-[#0A0B09] cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(record.id)}
                                  aria-label={`Remove signup for ${record.name}`}
                                  className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-red-700 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Remove</span>
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Stacked List */}
                <ul className="md:hidden border border-[#0A0B09]/14 divide-y divide-[#0A0B09]/12 bg-white">
                  {filteredRecords.map((record, index) => {
                    const isConfirming = confirmDeleteId === record.id;
                    const isDeleting = deletingId === record.id;
                    return (
                      <li key={record.id} className="p-4 space-y-2.5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-medium text-[#0A0B09]">
                              <span className="font-mono text-xs text-neutral-500 mr-2 tabular-nums">
                                {index + 1}.
                              </span>
                              {record.name}
                            </p>
                            <p className="font-mono text-xs text-neutral-600 break-all mt-0.5">
                              {record.email}
                            </p>
                          </div>
                          {isConfirming ? (
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleDeleteRecord(record.id)}
                                disabled={isDeleting}
                                className="min-h-[34px] px-2.5 py-1 text-xs font-medium bg-red-50 border border-red-300 text-red-800 cursor-pointer"
                              >
                                {isDeleting ? '…' : 'Confirm'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="min-h-[34px] px-2 py-1 text-xs text-neutral-600 cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(record.id)}
                              aria-label={`Remove signup for ${record.name}`}
                              className="min-h-[34px] px-2 text-xs text-neutral-500 hover:text-red-700 cursor-pointer shrink-0"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                        <p className="text-sm text-neutral-800">{record.university}</p>
                        {record.curiosity && (
                          <p className="text-xs text-neutral-600 leading-relaxed">
                            {record.curiosity}
                          </p>
                        )}
                        <p className="font-mono text-xs text-neutral-500 tabular-nums">
                          {formatSignupTimestamp(record.createdAtIso)}
                        </p>
                      </li>
                    );
                  })}
                </ul>

                {hasMore && (
                  <div className="flex justify-center pt-2">
                    <button
                      type="button"
                      onClick={loadMoreSignups}
                      disabled={loadingMore}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 border border-[#0A0B09]/25 bg-white text-sm font-medium text-[#0A0B09] hover:border-[#0A0B09] hover:bg-[#75FF00] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {loadingMore ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Loading more…</span>
                        </>
                      ) : (
                        <span>Load more signups</span>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
