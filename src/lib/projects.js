/** Merges the curated `featured` list with live GitHub data. */
import { featured } from '../config/site'
import github from '../data/github.json'

export function getProjects() {
  return featured.map((f, i) => {
    const g = github.repos?.[f.repo] ?? {}
    return {
      index: i + 1,
      repo: f.repo,
      title: f.title ?? f.repo,
      description: f.description ?? g.description ?? '',
      stack: f.stack ?? g.languages ?? [],
      language: g.language,
      stars: g.stars ?? 0,
      // `url: null` in the config hides the code link (project not on GitHub).
      url: f.url !== undefined ? f.url : g.url ?? `https://github.com/Eljazou/${f.repo}`,
      demo: f.demo ?? g.homepage ?? null,
      image: f.image ?? null,
      updated: g.pushedAt ? new Date(g.pushedAt).getFullYear() : null,
    }
  })
}
