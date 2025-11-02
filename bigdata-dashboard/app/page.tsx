import Header from "@/components/Header";
import StatCard from "@/components/StatCard";

export default function Home() {
  return (
    <div className="max-w-7xl">
      <Header 
        title="Dashboard Overview" 
        subtitle="Real-time analytics and insights from sports data"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Players"
          value="18,278"
          subtitle="FIFA 2020 Database"
          gradient="from-cyan-500 to-blue-600"
        />
        <StatCard
          title="Clubs"
          value="709"
          subtitle="Worldwide"
          gradient="from-purple-500 to-pink-600"
        />
        <StatCard
          title="Countries"
          value="164"
          subtitle="Represented"
          gradient="from-green-500 to-emerald-600"
        />
        <StatCard
          title="Avg Age"
          value="25.3"
          subtitle="Years old"
          gradient="from-orange-500 to-red-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-4">Top Nationalities</h3>
          <div className="space-y-4">
            {[
              { country: "England", count: 1662, percentage: 91 },
              { country: "Germany", count: 1198, percentage: 66 },
              { country: "Spain", count: 1072, percentage: 59 },
              { country: "France", count: 914, percentage: 50 },
              { country: "Argentina", count: 937, percentage: 51 },
            ].map((item) => (
              <div key={item.country}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-300">{item.country}</span>
                  <span className="text-slate-400">{item.count} players</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-4">Player Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-lg">
              <span className="text-slate-300">Average Height</span>
              <span className="text-2xl font-bold text-cyan-400">181.5 cm</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-lg">
              <span className="text-slate-300">Average Weight</span>
              <span className="text-2xl font-bold text-purple-400">75.3 kg</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-lg">
              <span className="text-slate-300">Highest Value</span>
              <span className="text-2xl font-bold text-green-400">€105.5M</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-cyan-500/10 to-purple-600/10 rounded-xl p-8 border border-cyan-500/20">
        <h3 className="text-2xl font-semibold text-white mb-2">Welcome to BigData Analytics</h3>
        <p className="text-slate-300 mb-4">
          Explore comprehensive sports data analytics powered by PySpark. Navigate through different sections to discover insights about FIFA players, Premier League statistics, and country demographics.
        </p>
        <div className="flex gap-4">
          <div className="flex-1 bg-slate-800/50 rounded-lg p-4">
            <p className="text-sm text-slate-400 mb-1">Data Source</p>
            <p className="text-white font-semibold">PySpark Processing</p>
          </div>
          <div className="flex-1 bg-slate-800/50 rounded-lg p-4">
            <p className="text-sm text-slate-400 mb-1">Last Updated</p>
            <p className="text-white font-semibold">November 2025</p>
          </div>
          <div className="flex-1 bg-slate-800/50 rounded-lg p-4">
            <p className="text-sm text-slate-400 mb-1">Status</p>
            <p className="text-green-400 font-semibold">Active</p>
          </div>
        </div>
      </div>
    </div>
  );
}
