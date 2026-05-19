import { getRepositories } from "@/lib/github";
import { Star, GitFork, ExternalLink, Terminal } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import Link from "next/link";

export default async function Projects() {
  const repos = await getRepositories();

  // Sort and pick top 6 featured based on stars or specific topics
  const featuredRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
    .slice(0, 6);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-neon-cyan mx-auto rounded-full mb-8" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Dynamically fetched from GitHub. Real-world solutions and scalable architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredRepos.map((repo) => (
            <div
              key={repo.id}
              className="glass-card p-6 rounded-2xl flex flex-col group hover:border-neon-cyan/50 hover:shadow-[0_0_30px_rgba(0,255,255,0.1)] transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-white/5 rounded-xl text-neon-cyan group-hover:scale-110 transition-transform">
                  <Terminal className="w-6 h-6" />
                </div>
                <div className="flex gap-3">
                  {repo.homepage && (
                    <Link href={repo.homepage} target="_blank" className="text-gray-400 hover:text-white transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </Link>
                  )}
                  <Link href={repo.html_url} target="_blank" className="text-gray-400 hover:text-white transition-colors">
                    <GithubIcon className="w-5 h-5" />
                  </Link>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors line-clamp-1">
                {repo.name}
              </h3>
              
              <p className="text-gray-400 text-sm mb-6 flex-grow line-clamp-3">
                {repo.readme_summary}
              </p>

              <div className="mt-auto">
                {/* Topics */}
                {repo.topics && repo.topics.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {repo.topics.slice(0, 3).map(topic => (
                      <span key={topic} className="text-xs px-2 py-1 rounded bg-neon-purple/10 text-neon-purple border border-neon-purple/20">
                        {topic}
                      </span>
                    ))}
                  </div>
                )}
                
                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-gray-400 border-t border-white/5 pt-4">
                  {repo.language && (
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-neon-cyan" />
                      {repo.language}
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors">
                    <Star className="w-4 h-4" /> {repo.stargazers_count}
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-white transition-colors">
                    <GitFork className="w-4 h-4" /> {repo.forks_count}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="https://github.com/ajaynukala" target="_blank" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl glass border-neon-cyan/30 text-white font-bold hover:bg-neon-cyan/10 hover:border-neon-cyan transition-colors">
            <GithubIcon className="w-5 h-5" /> View Full GitHub Profile
          </Link>
        </div>
      </div>
    </section>
  );
}
