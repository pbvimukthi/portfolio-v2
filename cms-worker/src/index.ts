/**
 * Free Cloudflare Worker CMS Backend for Bhashitha's Portfolio Admin Panel.
 *
 * Architecture:
 * - Authenticates the admin via Username + Password stored as encrypted Worker secrets.
 * - Issues an HMAC-SHA256 signed 12-hour session token (zero GitHub tokens exposed to browser).
 * - Uses server-side encrypted GITHUB_TOKEN to read content/media and push atomic Git commits
 *   directly to pbvimukthi/portfolio-v2 (main), triggering automatic Firebase Hosting deploys.
 * - Enforces a strict file path allowlist (src/content/*.json & public/images/* only).
 */

export interface Env {
  ADMIN_USERNAME: string;
  ADMIN_PASSWORD: string;
  SESSION_SECRET: string;
  GITHUB_TOKEN: string;
  GITHUB_OWNER: string;
  GITHUB_REPO: string;
  GITHUB_BRANCH: string;
  ALLOWED_ORIGIN: string;
  ALLOWED_ORIGINS?: string;
  ALLOW_LOCALHOST?: string;
}

const CONTENT_FILES: Record<string, string> = {
  profile: "src/content/profile.json",
  projects: "src/content/projects.json",
  skills: "src/content/skills.json",
  experience: "src/content/experience.json",
  education: "src/content/education.json",
  certifications: "src/content/certifications.json",
  achievements: "src/content/achievements.json",
  contact: "src/content/contact.json",
};

const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(input: string): Uint8Array {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") +
    "===".slice((input.length + 3) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

async function constantTimeEqual(a: string, b: string): Promise<boolean> {
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest("SHA-256", textEncoder.encode(a)),
    crypto.subtle.digest("SHA-256", textEncoder.encode(b)),
  ]);
  const bytesA = new Uint8Array(hashA);
  const bytesB = new Uint8Array(hashB);
  let diff = 0;
  for (let i = 0; i < bytesA.length; i++) {
    diff |= bytesA[i] ^ bytesB[i];
  }
  return diff === 0;
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    textEncoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function signSessionToken(
  username: string,
  secret: string
): Promise<{ token: string; expiresAt: number }> {
  const now = Math.floor(Date.now() / 1000);
  const exp = now + SESSION_TTL_SECONDS;
  const payload = toBase64Url(
    textEncoder.encode(JSON.stringify({ sub: username, iat: now, exp }))
  );
  const key = await getHmacKey(secret);
  const sig = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, textEncoder.encode(payload))
  );
  return { token: `${payload}.${toBase64Url(sig)}`, expiresAt: exp * 1000 };
}

async function verifySessionToken(
  token: string,
  secret: string
): Promise<{ username: string; expiresAt: number } | null> {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  try {
    const key = await getHmacKey(secret);
    const sigBytes = fromBase64Url(sigB64);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      sigBytes,
      textEncoder.encode(payloadB64)
    );
    if (!valid) return null;

    const parsed = JSON.parse(
      textDecoder.decode(fromBase64Url(payloadB64))
    ) as { sub?: string; exp?: number };
    if (!parsed.sub || !parsed.exp) return null;
    if (Math.floor(Date.now() / 1000) >= parsed.exp) return null;

    return { username: parsed.sub, expiresAt: parsed.exp * 1000 };
  } catch {
    return null;
  }
}

function getCorsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = (request.headers.get("Origin") || "").replace(/\/$/, "");
  const primary = (env.ALLOWED_ORIGIN || "https://portfolio-bvp.web.app").replace(
    /\/$/,
    ""
  );
  const allowedList = (
    env.ALLOWED_ORIGINS ||
    `${primary},https://portfolio-bvp.firebaseapp.com`
  )
    .split(",")
    .map((o) => o.trim().replace(/\/$/, ""))
    .filter(Boolean);

  const allowLocal =
    env.ALLOW_LOCALHOST === "true" &&
    (origin === "http://localhost:3000" || origin === "http://127.0.0.1:3000");

  const resolvedOrigin =
    allowedList.includes(origin) || allowLocal ? origin : primary;

  return {
    "Access-Control-Allow-Origin": resolvedOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function jsonResponse(
  data: unknown,
  status: number,
  cors: Record<string, string>
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...cors,
    },
  });
}

async function githubApi<T>(
  url: string,
  env: Env,
  init: RequestInit = {}
): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "portfolio-bvp-cms-worker",
      ...(init.headers || {}),
    },
  });

  if (!res.ok) {
    let msg = `GitHub API error (${res.status})`;
    try {
      const body = (await res.json()) as { message?: string };
      if (body.message) msg = body.message;
    } catch {
      // ignore
    }
    throw new Error(msg);
  }
  return (await res.json()) as T;
}

function decodeBase64Utf8(b64: string): string {
  const clean = b64.replace(/\s+/g, "");
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return textDecoder.decode(bytes);
}

function isSafeImageRepoPath(path: string): boolean {
  if (!path.startsWith("public/images/")) return false;
  if (path.includes("..") || path.includes("\\")) return false;
  return /^public\/images\/[a-zA-Z0-9._/-]+\.(webp|png|jpe?g|avif|gif|svg)$/i.test(
    path
  );
}

async function requireAuth(
  request: Request,
  env: Env
): Promise<{ username: string; expiresAt: number } | null> {
  const header = request.headers.get("Authorization") || "";
  if (!header.startsWith("Bearer ")) return null;
  const token = header.slice(7).trim();
  if (!token || !env.SESSION_SECRET) return null;
  return verifySessionToken(token, env.SESSION_SECRET);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const cors = getCorsHeaders(request, env);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);
    const owner = env.GITHUB_OWNER || "pbvimukthi";
    const repo = env.GITHUB_REPO || "portfolio-v2";
    const branch = env.GITHUB_BRANCH || "main";
    const baseRepoUrl = `https://api.github.com/repos/${owner}/${repo}`;

    try {
      // Health check
      if (url.pathname === "/api/health" || url.pathname === "/") {
        return jsonResponse(
          {
            ok: true,
            service: "portfolio-bvp-cms-api",
            configured: Boolean(
              env.ADMIN_USERNAME &&
                env.ADMIN_PASSWORD &&
                env.SESSION_SECRET &&
                env.GITHUB_TOKEN
            ),
          },
          200,
          cors
        );
      }

      // POST /api/login — Username & Password authentication
      if (url.pathname === "/api/login" && request.method === "POST") {
        if (
          !env.ADMIN_USERNAME ||
          !env.ADMIN_PASSWORD ||
          !env.SESSION_SECRET ||
          !env.GITHUB_TOKEN
        ) {
          return jsonResponse(
            {
              error:
                "CMS Worker secrets are not configured yet. Set ADMIN_USERNAME, ADMIN_PASSWORD, SESSION_SECRET, and GITHUB_TOKEN.",
            },
            503,
            cors
          );
        }

        const body = (await request.json()) as {
          username?: string;
          password?: string;
        };
        const inputUser = (body.username || "").trim();
        const inputPass = body.password || "";

        const [userOk, passOk] = await Promise.all([
          constantTimeEqual(inputUser, env.ADMIN_USERNAME),
          constantTimeEqual(inputPass, env.ADMIN_PASSWORD),
        ]);

        if (!userOk || !passOk) {
          console.log(
            JSON.stringify({ event: "admin_login_failed", path: url.pathname })
          );
          // Small uniform delay to slow brute-force guesses
          await new Promise((r) => setTimeout(r, 400));
          return jsonResponse(
            { error: "Invalid username or password." },
            401,
            cors
          );
        }

        const { token, expiresAt } = await signSessionToken(
          env.ADMIN_USERNAME,
          env.SESSION_SECRET
        );

        console.log(
          JSON.stringify({ event: "admin_login_succeeded", path: url.pathname })
        );

        return jsonResponse(
          {
            token,
            username: env.ADMIN_USERNAME,
            expiresAt,
            repo: `${owner}/${repo}`,
            branch,
          },
          200,
          cors
        );
      }

      // All endpoints below require a valid signed session token
      const session = await requireAuth(request, env);
      if (!session) {
        return jsonResponse(
          { error: "Unauthorized. Please sign in again." },
          401,
          cors
        );
      }

      // GET /api/session
      if (url.pathname === "/api/session" && request.method === "GET") {
        return jsonResponse(
          {
            username: session.username,
            expiresAt: session.expiresAt,
            repo: `${owner}/${repo}`,
            branch,
          },
          200,
          cors
        );
      }

      // GET /api/workspace — Loads all content JSON files, public/images media & deploy status
      if (url.pathname === "/api/workspace" && request.method === "GET") {
        const commit = await githubApi<{
          sha: string;
          commit: {
            message: string;
            tree: { sha: string };
            author?: { date?: string };
          };
        }>(`${baseRepoUrl}/commits/${branch}`, env);

        const treeRes = await githubApi<{
          tree: { path: string; type: string; size?: number; sha: string }[];
        }>(`${baseRepoUrl}/git/trees/${commit.commit.tree.sha}?recursive=1`, env);

        const contentEntries = await Promise.all(
          Object.entries(CONTENT_FILES).map(async ([key, path]) => {
            const exists = treeRes.tree.some((n) => n.path === path);
            if (!exists) return [key, null] as const;
            try {
              const fileRes = await githubApi<{ content?: string }>(
                `${baseRepoUrl}/contents/${path}?ref=${branch}`,
                env
              );
              if (!fileRes.content) return [key, null] as const;
              return [key, JSON.parse(decodeBase64Utf8(fileRes.content))] as const;
            } catch {
              return [key, null] as const;
            }
          })
        );

        const content = Object.fromEntries(contentEntries);

        const imageExts = /\.(webp|png|jpe?g|avif|gif|svg)$/i;
        const media = treeRes.tree
          .filter(
            (n) =>
              n.type === "blob" &&
              n.path.startsWith("public/images/") &&
              imageExts.test(n.path)
          )
          .map((n) => {
            const publicPath = n.path.replace(/^public/, "");
            const segments = publicPath.split("/").filter(Boolean);
            return {
              repoPath: n.path,
              publicPath,
              name: segments[segments.length - 1] || n.path,
              folder: segments.length > 2 ? segments[1] : "root",
              size: n.size || 0,
              previewUrl: publicPath,
            };
          })
          .sort((a, b) => a.publicPath.localeCompare(b.publicPath));

        let latestWorkflowStatus: string | undefined;
        let latestWorkflowConclusion: string | null | undefined;
        let latestWorkflowUrl: string | undefined;

        try {
          const runs = await githubApi<{
            workflow_runs?: {
              status: string;
              conclusion: string | null;
              html_url: string;
            }[];
          }>(
            `${baseRepoUrl}/actions/workflows/firebase-hosting-merge.yml/runs?per_page=1`,
            env
          );
          const first = runs.workflow_runs?.[0];
          if (first) {
            latestWorkflowStatus = first.status;
            latestWorkflowConclusion = first.conclusion;
            latestWorkflowUrl = first.html_url;
          }
        } catch {
          // Actions read scope is optional
        }

        return jsonResponse(
          {
            content,
            media,
            repoStatus: {
              latestCommitSha: commit.sha,
              latestCommitMessage: commit.commit.message.split("\n")[0],
              latestCommitDate: commit.commit.author?.date || "",
              latestWorkflowStatus,
              latestWorkflowConclusion,
              latestWorkflowUrl,
            },
          },
          200,
          cors
        );
      }

      // POST /api/publish — Atomic Git Data API commit directly to main
      if (url.pathname === "/api/publish" && request.method === "POST") {
        const body = (await request.json()) as {
          changedContent?: Record<string, unknown>;
          uploads?: { repoPath: string; base64: string }[];
          deletions?: string[];
          commitMessage?: string;
        };

        const changedContent = body.changedContent || {};
        const uploads = body.uploads || [];
        const deletions = body.deletions || [];
        const commitMessage =
          (body.commitMessage || "").trim().slice(0, 200) ||
          "cms: update portfolio content";

        // Validate every path against strict allowlist
        for (const key of Object.keys(changedContent)) {
          if (!CONTENT_FILES[key]) {
            return jsonResponse(
              { error: `Invalid content key: ${key}` },
              400,
              cors
            );
          }
        }
        for (const u of uploads) {
          if (!isSafeImageRepoPath(u.repoPath)) {
            return jsonResponse(
              { error: `Invalid upload path: ${u.repoPath}` },
              400,
              cors
            );
          }
        }
        for (const d of deletions) {
          if (!isSafeImageRepoPath(d)) {
            return jsonResponse(
              { error: `Invalid delete path: ${d}` },
              400,
              cors
            );
          }
        }

        const ref = await githubApi<{ object: { sha: string } }>(
          `${baseRepoUrl}/git/ref/heads/${branch}`,
          env
        );
        const headSha = ref.object.sha;

        const headCommit = await githubApi<{ tree: { sha: string } }>(
          `${baseRepoUrl}/git/commits/${headSha}`,
          env
        );
        const baseTreeSha = headCommit.tree.sha;

        const treeEntries: {
          path: string;
          mode: "100644";
          type: "blob";
          sha: string | null;
        }[] = [];

        for (const [key, payload] of Object.entries(changedContent)) {
          if (payload === undefined) continue;
          const jsonString = `${JSON.stringify(payload, null, 2)}\n`;
          const blob = await githubApi<{ sha: string }>(
            `${baseRepoUrl}/git/blobs`,
            env,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ content: jsonString, encoding: "utf-8" }),
            }
          );
          treeEntries.push({
            path: CONTENT_FILES[key],
            mode: "100644",
            type: "blob",
            sha: blob.sha,
          });
        }

        for (const u of uploads) {
          const blob = await githubApi<{ sha: string }>(
            `${baseRepoUrl}/git/blobs`,
            env,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ content: u.base64, encoding: "base64" }),
            }
          );
          treeEntries.push({
            path: u.repoPath,
            mode: "100644",
            type: "blob",
            sha: blob.sha,
          });
        }

        for (const d of deletions) {
          treeEntries.push({
            path: d,
            mode: "100644",
            type: "blob",
            sha: null,
          });
        }

        if (treeEntries.length === 0) {
          return jsonResponse(
            { error: "No changes provided to publish." },
            400,
            cors
          );
        }

        const newTree = await githubApi<{ sha: string }>(
          `${baseRepoUrl}/git/trees`,
          env,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              base_tree: baseTreeSha,
              tree: treeEntries,
            }),
          }
        );

        const newCommit = await githubApi<{ sha: string }>(
          `${baseRepoUrl}/git/commits`,
          env,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: commitMessage,
              tree: newTree.sha,
              parents: [headSha],
            }),
          }
        );

        await githubApi(`${baseRepoUrl}/git/refs/heads/${branch}`, env, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sha: newCommit.sha, force: false }),
        });

        console.log(
          JSON.stringify({
            event: "cms_publish_succeeded",
            commitSha: newCommit.sha,
            fileCount: treeEntries.length,
          })
        );

        return jsonResponse(
          {
            commitSha: newCommit.sha,
            commitUrl: `https://github.com/${owner}/${repo}/commit/${newCommit.sha}`,
          },
          200,
          cors
        );
      }

      return jsonResponse({ error: "Not found" }, 404, cors);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Internal Worker error";
      console.error(
        JSON.stringify({
          event: "cms_request_error",
          path: url.pathname,
          method: request.method,
          error: message,
        })
      );
      return jsonResponse({ error: message }, 500, cors);
    }
  },
};
