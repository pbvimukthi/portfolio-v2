import type { PortfolioContentBundle } from "@/types/portfolio";
import { initialContentBundle } from "@/data/portfolio";

export const GITHUB_OWNER =
  process.env.NEXT_PUBLIC_GITHUB_OWNER || "pbvimukthi";
export const GITHUB_REPO =
  process.env.NEXT_PUBLIC_GITHUB_REPO || "portfolio-v2";
export const GITHUB_BRANCH =
  process.env.NEXT_PUBLIC_GITHUB_BRANCH || "main";
export const DEFAULT_CMS_API_URL = (
  process.env.NEXT_PUBLIC_CMS_API_URL ||
  "https://portfolio-bvp-cms.pbvimukthi.workers.dev"
).replace(/\/$/, "");

export type ContentKey = keyof PortfolioContentBundle;

export const CONTENT_FILE_PATHS: Record<ContentKey, string> = {
  profile: "src/content/profile.json",
  projects: "src/content/projects.json",
  skills: "src/content/skills.json",
  experience: "src/content/experience.json",
  education: "src/content/education.json",
  certifications: "src/content/certifications.json",
  achievements: "src/content/achievements.json",
  contact: "src/content/contact.json",
};

export interface AdminSession {
  token: string;
  username: string;
  expiresAt: number;
  apiBase: string;
}

export interface MediaAsset {
  /** Repository path, e.g. public/images/projects/lims.webp */
  repoPath: string;
  /** Public URL path used by Next.js, e.g. /images/projects/lims.webp */
  publicPath: string;
  name: string;
  folder: string;
  size: number;
  previewUrl: string;
  staged?: boolean;
}

export interface StagedUpload {
  repoPath: string;
  publicPath: string;
  base64: string;
  previewUrl: string;
  size: number;
  folder: string;
  name: string;
}

export interface RepoStatusInfo {
  latestCommitSha: string;
  latestCommitMessage: string;
  latestCommitDate: string;
  latestWorkflowStatus?: string;
  latestWorkflowConclusion?: string | null;
  latestWorkflowUrl?: string;
}

function normalizeApiBase(raw: string): string {
  const trimmed = raw.trim().replace(/\/$/, "");
  if (!trimmed) {
    throw new Error(
      "CMS API URL is not configured yet. Deploy cms-worker/ and enter your Cloudflare Worker URL."
    );
  }
  return trimmed;
}

async function cmsFetch<T>(
  apiBase: string,
  path: string,
  init: RequestInit = {},
  token?: string
): Promise<T> {
  const base = normalizeApiBase(apiBase);
  const headers: Record<string, string> = {
    Accept: "application/json",
    ...(init.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(`${base}${path}`, {
      ...init,
      headers,
      cache: "no-store",
    });
  } catch {
    throw new Error(
      "Could not reach the CMS backend server. Verify your Worker URL is deployed and reachable."
    );
  }

  const data = (await res.json().catch(() => ({}))) as {
    error?: string;
    message?: string;
  };

  if (!res.ok) {
    throw new Error(
      data.error || data.message || `CMS server error (${res.status})`
    );
  }

  return data as T;
}

export async function loginWithCredentials(
  username: string,
  password: string,
  apiBase: string
): Promise<AdminSession> {
  const cleanBase = normalizeApiBase(apiBase);
  const res = await cmsFetch<{
    token: string;
    username: string;
    expiresAt: number;
  }>(cleanBase, "/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: username.trim(), password }),
  });

  return {
    token: res.token,
    username: res.username,
    expiresAt: res.expiresAt,
    apiBase: cleanBase,
  };
}

export async function verifyAdminSession(
  token: string,
  apiBase: string
): Promise<AdminSession> {
  const cleanBase = normalizeApiBase(apiBase);
  const res = await cmsFetch<{
    username: string;
    expiresAt: number;
  }>(cleanBase, "/api/session", { method: "GET" }, token);

  return {
    token,
    username: res.username,
    expiresAt: res.expiresAt,
    apiBase: cleanBase,
  };
}

export async function loadPortfolioWorkspace(
  token: string,
  apiBase: string
): Promise<{
  content: PortfolioContentBundle;
  media: MediaAsset[];
  repoStatus: RepoStatusInfo;
}> {
  const res = await cmsFetch<{
    content: Partial<Record<ContentKey, unknown>>;
    media: MediaAsset[];
    repoStatus: RepoStatusInfo;
  }>(apiBase, "/api/workspace", { method: "GET" }, token);

  const keys = Object.keys(CONTENT_FILE_PATHS) as ContentKey[];
  const merged = {} as PortfolioContentBundle;
  for (const key of keys) {
    const remoteVal = res.content?.[key];
    (merged as Record<ContentKey, unknown>)[key] =
      remoteVal != null ? remoteVal : structuredClone(initialContentBundle[key]);
  }

  // Prefer direct public CDN paths (/images/...) so previews work on public & private repos alike
  const normalizedMedia = (res.media || []).map((item) => ({
    ...item,
    previewUrl: item.publicPath || item.previewUrl,
  }));

  return {
    content: merged,
    media: normalizedMedia,
    repoStatus: res.repoStatus,
  };
}

export async function publishAtomicCommit(
  token: string,
  apiBase: string,
  options: {
    changedContent: Partial<PortfolioContentBundle>;
    uploads: StagedUpload[];
    deletions: string[];
    commitMessage: string;
  }
): Promise<{ commitSha: string; commitUrl: string }> {
  return cmsFetch<{ commitSha: string; commitUrl: string }>(
    apiBase,
    "/api/publish",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        changedContent: options.changedContent,
        uploads: options.uploads.map((u) => ({
          repoPath: u.repoPath,
          base64: u.base64,
        })),
        deletions: options.deletions,
        commitMessage: options.commitMessage,
      }),
    },
    token
  );
}
