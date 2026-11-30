/**
 * fetch-github.mjs — pulls profile, repositories and languages from the
 * GitHub REST API and writes src/data/github.json, which the site imports.
 *
 *   node scripts/fetch-github.mjs            (uses GITHUB_TOKEN if set)
 *
 * It runs before every deploy in the GitHub Action. If the API fails
 * (rate limit, offline), the committed snapshot is kept, so the build never breaks.
 */
import { readFile, writeFile } from 'node:fs/promises'

const USER = process.env.GITHUB_USER || 'Eljazou'
const OUT = new URL('../src/data/github.json', import.meta.url)
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-build',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
}

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} on ${path}`)
  return res.json()
}

async function main() {
  const user = await gh(`/users/${USER}`)
  const list = await gh(`/users/${USER}/repos?per_page=100&sort=pushed`)
  const repos = {}
  const langTotals = {}

  for (const r of list.filter((r) => !r.fork)) {
    let languages = {}
    try {
      languages = await gh(`/repos/${USER}/${r.name}/languages`)
    } catch {
      /* a missing language breakdown is not fatal */
    }
    for (const [lang, bytes] of Object.entries(languages)) langTotals[lang] = (langTotals[lang] || 0) + bytes
    repos[r.name] = {
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage || null,
      language: r.language,
      languages: Object.keys(languages).slice(0, 5),
      stars: r.stargazers_count,
      topics: r.topics || [],
      pushedAt: r.pushed_at,
    }
  }

  const total = Object.values(langTotals).reduce((a, b) => a + b, 0) || 1
  const topLanguages = Object.entries(langTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, bytes]) => ({ name, pct: Math.round((bytes / total) * 1000) / 10 }))

  const data = {
    fetchedAt: new Date().toISOString(),
    user: {
      login: user.login,
      name: user.name,
      bio: user.bio,
      avatar: user.avatar_url,
      url: user.html_url,
      blog: user.blog,
      publicRepos: user.public_repos,
      followers: user.followers,
    },
    stats: {
      repos: Object.keys(repos).length,
      stars: Object.values(repos).reduce((a, r) => a + r.stars, 0),
    },
    topLanguages,
    repos,
  }
  await writeFile(OUT, JSON.stringify(data, null, 2) + '\n')
  console.log(`github.json: ${data.stats.repos} repos, ${topLanguages.length} languages`)
}

main().catch(async (err) => {
  const old = await readFile(OUT, 'utf8').catch(() => null)
  console.warn(`GitHub fetch failed (${err.message}). ${old ? 'Keeping the committed snapshot.' : 'No snapshot found.'}`)
  if (!old) process.exit(1)
})
