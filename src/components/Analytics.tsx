import { getGitHubStats } from "@/lib/github";
import { Activity, Users, GitCommit, BookOpen } from "lucide-react";

export default async function Analytics() {
  const stats = await getGitHubStats();

  if (!stats) return null;

  return (
    <section className="py-24 relative bg-[#050510] border-y border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-blue/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Live <span className="text-gradient">Analytics</span>
          </h2>
          <div className="w-24 h-1 bg-neon-blue mx-auto rounded-full mb-8" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Real-time developer metrics fetched from the GitHub API.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-neon-blue/50 transition-colors">
            <div className="w-12 h-12 rounded-full bg-neon-blue/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6 text-neon-blue" />
            </div>
            <h4 className="text-3xl font-bold text-white mb-1">{stats.public_repos}</h4>
            <p className="text-gray-400 text-sm font-medium">Public Repos</p>
          </div>

          <div className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-neon-purple/50 transition-colors">
            <div className="w-12 h-12 rounded-full bg-neon-purple/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6 text-neon-purple" />
            </div>
            <h4 className="text-3xl font-bold text-white mb-1">{stats.followers}</h4>
            <p className="text-gray-400 text-sm font-medium">Followers</p>
          </div>

          <div className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-neon-cyan/50 transition-colors">
            <div className="w-12 h-12 rounded-full bg-neon-cyan/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Activity className="w-6 h-6 text-neon-cyan" />
            </div>
            <h4 className="text-3xl font-bold text-white mb-1">Active</h4>
            <p className="text-gray-400 text-sm font-medium">Coding Status</p>
          </div>

          <div className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-green-400/50 transition-colors">
            <div className="w-12 h-12 rounded-full bg-green-400/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <GitCommit className="w-6 h-6 text-green-400" />
            </div>
            <h4 className="text-xl font-bold text-white mb-1 break-all px-2">{new Date(stats.updated_at).toLocaleDateString()}</h4>
            <p className="text-gray-400 text-sm font-medium">Last Activity</p>
          </div>
        </div>
      </div>
    </section>
  );
}
