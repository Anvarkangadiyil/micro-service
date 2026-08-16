"use client";

import { Container } from '@/components/layout/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { getUserSessions, revokeSession } from '@/features/auth/api/auth-api';
import { UserSession } from '@/features/auth/types/auth.types';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Shield, Smartphone, Laptop, Trash2, Key, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Page() {
  const { isAuthenticated, user, token, session, logout } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [sessions, setSessions] = useState<UserSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [loadingSessions, setLoadingSessions] = useState(false);
  const [revokingId, setRevokingId] = useState<string | null>(null);

  const fetchSessions = useCallback(async () => {
    if (!token) return;
    try {
      setLoadingSessions(true);
      const res = await getUserSessions(token);
      if (res.success && res.sessions) {
        setSessions(res.sessions);
        setCurrentSessionId(res.currentSessionId || session?._id || null);
      }
    } catch (err) {
      console.error('Error fetching sessions:', err);
    } finally {
      setLoadingSessions(false);
    }
  }, [token, session]);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated) {
      router.push('/login');
    } else {
      fetchSessions();
    }
  }, [isAuthenticated, router, fetchSessions]);

  const handleRevoke = async (sessionId: string) => {
    if (!token) return;
    try {
      setRevokingId(sessionId);
      const res = await revokeSession(sessionId, token);
      if (res.success) {
        setSessions((prev) => prev.filter((s) => s._id !== sessionId));
        if (sessionId === currentSessionId) {
          logout();
          router.push('/login');
        }
      }
    } catch (err) {
      console.error('Error revoking session:', err);
    } finally {
      setRevokingId(null);
    }
  };

  if (!mounted || !isAuthenticated || !user) return null;

  return (
    <Container className="py-12 md:py-24">
      <SectionHeading title="My Account" subtitle="Manage your profile, credentials, and active sessions." className="mb-12" />
      
      <div className="flex flex-col md:flex-row gap-12">
        <aside className="w-full md:w-64 shrink-0 flex flex-col gap-4">
          <Link href="/profile" className="font-medium text-stone-900 border-l-2 border-stone-900 pl-4 py-1">
            Profile &amp; Sessions
          </Link>
          <Link href="/orders" className="text-stone-500 hover:text-stone-900 border-l-2 border-transparent pl-4 py-1">
            Order History
          </Link>
          <button 
            onClick={() => {
              logout();
              router.push('/');
            }} 
            className="text-stone-500 hover:text-stone-900 text-left border-l-2 border-transparent pl-4 py-1 mt-4 transition-colors"
          >
            Sign out
          </button>
        </aside>
        
        <main className="flex-1 space-y-10">
          {/* Profile Details */}
          <div className="bg-stone-50 p-8 rounded-lg border border-stone-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-serif text-stone-900">Profile Details</h2>
              <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" /> Authenticated (JWT)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-500 mb-1">Full Name</label>
                <div className="text-stone-900 bg-white p-3 border border-stone-200 font-medium">{user.name}</div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-500 mb-1">Email Address</label>
                <div className="text-stone-900 bg-white p-3 border border-stone-200 font-medium">{user.email}</div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-500 mb-1">Role</label>
                <div className="text-stone-900 bg-white p-3 border border-stone-200 font-medium uppercase text-xs tracking-wider">
                  {user.role || 'customer'}
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-500 mb-1">User ID</label>
                <div className="text-stone-600 bg-white p-3 border border-stone-200 text-xs font-mono truncate">{user._id}</div>
              </div>
            </div>

            {token && (
              <div className="mt-4 pt-4 border-t border-stone-200">
                <label className="block text-xs uppercase tracking-wider text-stone-500 mb-1 flex items-center gap-1">
                  <Key className="w-3.5 h-3.5 text-amber-700" /> Active JWT Token
                </label>
                <div className="text-stone-500 bg-stone-100 p-2.5 rounded text-[11px] font-mono break-all line-clamp-1 border border-stone-200">
                  {token}
                </div>
              </div>
            )}
          </div>

          {/* Active Sessions Table */}
          <div className="bg-stone-50 p-8 rounded-lg border border-stone-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <h2 className="text-xl font-serif text-stone-900 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-amber-700" /> Active Session Table
                </h2>
                <p className="text-stone-500 text-xs mt-1">
                  Manage active sessions stored in the microservice session collection.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={fetchSessions}
                disabled={loadingSessions}
                className="text-xs self-start sm:self-auto border-stone-300"
              >
                {loadingSessions ? 'Refreshing...' : 'Refresh Sessions'}
              </Button>
            </div>

            {sessions.length === 0 ? (
              <div className="py-8 text-center text-stone-500 text-sm bg-white border border-stone-200 rounded">
                No active sessions found.
              </div>
            ) : (
              <div className="overflow-x-auto border border-stone-200 rounded-md bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-stone-100/70 border-b border-stone-200 text-stone-600 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Device &amp; Client</th>
                      <th className="py-3 px-4">IP Address</th>
                      <th className="py-3 px-4">Created At</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {sessions.map((s) => {
                      const isCurrent = s._id === currentSessionId || s._id === session?._id;
                      const isMobile = s.userAgent.toLowerCase().includes('mobile');
                      return (
                        <tr key={s._id} className="hover:bg-stone-50/50 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2.5">
                              {isMobile ? (
                                <Smartphone className="w-4 h-4 text-stone-500 shrink-0" />
                              ) : (
                                <Laptop className="w-4 h-4 text-stone-500 shrink-0" />
                              )}
                              <div>
                                <p className="font-medium text-stone-900 text-xs max-w-[200px] truncate" title={s.userAgent}>
                                  {s.userAgent}
                                </p>
                                <p className="text-[10px] text-stone-400 font-mono">ID: {s._id.slice(-8)}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 font-mono text-xs text-stone-600">
                            {s.ipAddress || '127.0.0.1'}
                          </td>
                          <td className="py-3 px-4 text-xs text-stone-500">
                            {new Date(s.createdAt).toLocaleString()}
                          </td>
                          <td className="py-3 px-4">
                            {isCurrent ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Current
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-stone-100 text-stone-600">
                                Active
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => handleRevoke(s._id)}
                              disabled={revokingId === s._id}
                              className="text-stone-400 hover:text-red-600 p-1.5 transition-colors"
                              title="Revoke session"
                            >
                              <Trash2 className="w-4 h-4" />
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
        </main>
      </div>
    </Container>
  );
}
