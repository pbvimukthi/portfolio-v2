"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Settings2,
} from "lucide-react";
import {
  DEFAULT_CMS_API_URL,
  loginWithCredentials,
  type AdminSession,
} from "@/lib/github-cms";

const API_URL_STORAGE_KEY = "bvp_cms_api_url";

interface AdminLoginProps {
  onAuthenticated: (session: AdminSession) => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onAuthenticated }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [apiUrl, setApiUrl] = useState(DEFAULT_CMS_API_URL);
  const [showServerConfig, setShowServerConfig] = useState(!DEFAULT_CMS_API_URL);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!DEFAULT_CMS_API_URL) {
      const savedUrl = window.localStorage.getItem(API_URL_STORAGE_KEY);
      if (savedUrl) {
        setApiUrl(savedUrl);
        setShowServerConfig(false);
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const targetApi = apiUrl.trim();
    if (!targetApi) {
      setShowServerConfig(true);
      setError(
        "Please enter your CMS Backend URL (deployed from cms-worker/) before signing in."
      );
      return;
    }

    setLoading(true);
    try {
      const session = await loginWithCredentials(username, password, targetApi);
      if (!DEFAULT_CMS_API_URL) {
        window.localStorage.setItem(API_URL_STORAGE_KEY, session.apiBase);
      }
      setPassword("");
      onAuthenticated(session);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Invalid username or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08090b] text-slate-100 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-400 hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="rounded-2xl bg-[#0d0f15] border border-white/[0.11] shadow-2xl p-7 sm:p-8">
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white tracking-tight">
                  Admin Sign In
                </h1>
                <p className="font-mono text-[11px] text-slate-400">
                  Portfolio Content Management
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowServerConfig((prev) => !prev)}
              title="Backend connection settings"
              aria-label="Toggle backend connection settings"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <Settings2 className="w-4 h-4" />
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-2.5 text-xs text-rose-200 leading-relaxed"
            >
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
              >
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-username"
                  name="username"
                  type="text"
                  required
                  autoComplete="username"
                  placeholder="Enter admin username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.12] text-sm text-white placeholder-slate-500 focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.12] text-sm text-white placeholder-slate-500 focus:border-accent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {showServerConfig && (
              <div className="pt-1">
                <label
                  htmlFor="cms-api-url"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5"
                >
                  CMS Backend URL (Cloudflare Worker)
                </label>
                <input
                  id="cms-api-url"
                  type="url"
                  placeholder="https://portfolio-bvp-cms.your-subdomain.workers.dev"
                  value={apiUrl}
                  onChange={(e) => setApiUrl(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.10] text-xs font-mono text-slate-200 placeholder-slate-500 focus:border-accent"
                />
                <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                  Deploy <code className="text-slate-300">cms-worker/</code> on
                  Cloudflare&apos;s free plan so credentials &amp; direct GitHub
                  commits stay 100% server-side.
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !username.trim() || !password}
              className="w-full h-11 mt-1 rounded-xl bg-accent hover:bg-[#7af2df] text-[#08090b] font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>

          <p className="mt-6 pt-5 border-t border-white/[0.08] text-[11px] text-slate-500 leading-relaxed text-center">
            Protected by server-side credential verification &amp; signed
            12-hour sessions.
          </p>
        </div>
      </div>
    </div>
  );
};
