export interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
  language: string;
  readme_summary?: string;
  fork: boolean;
}

export async function getRepositories(): Promise<GitHubRepo[]> {
  const username = 'ajaynukala';
  const token = process.env.GITHUB_TOKEN; // Optional PAT

  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
  };

  if (token) {
    headers.Authorization = `token ${token}`;
  }

  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, {
      headers,
      next: { revalidate: 3600 }, // ISR: Cache for 1 hour
    });

    if (!res.ok) {
      console.error('Failed to fetch repositories:', res.statusText);
      return [];
    }

    const repos: GitHubRepo[] = await res.json();
    
    // Filter out forks and profile README repo
    const originalRepos = repos.filter(repo => !repo.fork && repo.name !== username);

    // Optionally fetch READMEs for the top featured repos to generate summaries
    // Due to rate limits, we'll just return the description for now,
    // but the structure is here to expand with an AI summarizer API later.
    return originalRepos.map(repo => ({
      ...repo,
      readme_summary: repo.description || "A scalable software engineering project.",
    }));
  } catch (error) {
    console.error('Error fetching repositories:', error);
    return [];
  }
}

export async function getGitHubStats() {
  const username = 'ajaynukala';
  const token = process.env.GITHUB_TOKEN;

  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
  };

  if (token) {
    headers.Authorization = `token ${token}`;
  }

  try {
    const res = await fetch(`https://api.github.com/users/${username}`, {
      headers,
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error('Error fetching GitHub stats:', error);
    return null;
  }
}
