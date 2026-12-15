const API = "https://api.github.com";

function config() {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO; // "owner/name"
  const branch = process.env.GITHUB_BRANCH || "main";

  if (!token || !repo) {
    throw new Error(
      "GitHub sozlanmagan: GITHUB_TOKEN va GITHUB_REPO env o‘zgaruvchilarini kiriting."
    );
  }

  return { token, repo, branch };
}

class GitHubError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message);
  }
}

async function gh<T>(path: string, init?: RequestInit): Promise<T> {
  const { token, repo } = config();

  const response = await fetch(`${API}/repos/${repo}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new GitHubError(
      response.status,
      `GitHub xatosi (${response.status}): ${text.slice(0, 200)}`
    );
  }

  return (await response.json()) as T;
}

/** Faylni blob sifatida yuklaydi (hali commit qilinmaydi). */
export async function createBlob(data: Buffer): Promise<string> {
  const blob = await gh<{ sha: string }>("/git/blobs", {
    method: "POST",
    body: JSON.stringify({
      content: data.toString("base64"),
      encoding: "base64",
    }),
  });

  return blob.sha;
}

export type CommitFile =
  | { path: string; text: string }
  | { path: string; blobSha: string }
  | { path: string; remove: true };

/** Papkadagi fayllar yo‘llari; papka yoki fayl topilmasa bo‘sh ro‘yxat. */
export async function listFiles(path: string): Promise<string[]> {
  const { branch } = config();

  try {
    const found = await gh<
      { path: string; type: string } | { path: string; type: string }[]
    >(`/contents/${path}?ref=${encodeURIComponent(branch)}`);

    return [found]
      .flat()
      .filter((item) => item.type === "file")
      .map((item) => item.path);
  } catch (problem) {
    if (problem instanceof GitHubError && problem.status === 404) return [];
    throw problem;
  }
}

/** Bir nechta faylni BITTA commit bilan yozadi yoki o‘chiradi (bitta deploy ishga tushadi). */
export async function commitFiles(
  files: CommitFile[],
  message: string
): Promise<string> {
  const { branch } = config();

  const ref = await gh<{ object: { sha: string } }>(
    `/git/ref/heads/${branch}`
  );
  const headSha = ref.object.sha;

  const head = await gh<{ tree: { sha: string } }>(`/git/commits/${headSha}`);

  const tree = await gh<{ sha: string }>("/git/trees", {
    method: "POST",
    body: JSON.stringify({
      base_tree: head.tree.sha,
      tree: files.map((file) =>
        "text" in file
          ? {
              path: file.path,
              mode: "100644",
              type: "blob",
              content: file.text,
            }
          : {
              path: file.path,
              mode: "100644",
              type: "blob",
              // sha: null faylni o‘chiradi.
              sha: "remove" in file ? null : file.blobSha,
            }
      ),
    }),
  });

  const commit = await gh<{ sha: string }>("/git/commits", {
    method: "POST",
    body: JSON.stringify({
      message,
      tree: tree.sha,
      parents: [headSha],
    }),
  });

  await gh(`/git/refs/heads/${branch}`, {
    method: "PATCH",
    body: JSON.stringify({ sha: commit.sha }),
  });

  return commit.sha;
}
