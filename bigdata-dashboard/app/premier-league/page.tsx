import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import DataTable from "@/components/DataTable";

export default function PremierLeaguePage() {
  const topTeams = [
    ["1", "Manchester City", "28", "5", "5", "89", "38", "93"],
    ["2", "Liverpool", "26", "8", "4", "85", "33", "86"],
    ["3", "Chelsea", "21", "10", "7", "76", "36", "73"],
    ["4", "Tottenham", "20", "8", "10", "69", "40", "68"],
    ["5", "Arsenal", "18", "7", "13", "61", "48", "61"],
  ];

  const matchStats = [
    ["Home Wins", "46%"],
    ["Away Wins", "29%"],
    ["Draws", "25%"],
    ["Avg Goals/Match", "2.69"],
  ];

  return (
    <div className="max-w-7xl">
      <Header 
        title="Premier League Statistics" 
        subtitle="Comprehensive match data and team rankings"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Matches"
          value="380"
          subtitle="Per season"
          gradient="from-cyan-500 to-blue-600"
        />
        <StatCard
          title="Teams"
          value="20"
          subtitle="In league"
          gradient="from-purple-500 to-pink-600"
        />
        <StatCard
          title="Total Goals"
          value="1,024"
          subtitle="Season average"
          gradient="from-green-500 to-emerald-600"
        />
        <StatCard
          title="Avg Attendance"
          value="38,181"
          subtitle="Per match"
          gradient="from-orange-500 to-red-600"
        />
      </div>

      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-white mb-4">League Standings</h3>
        <DataTable
          headers={["Position", "Team", "Won", "Draw", "Lost", "GF", "GA", "Points"]}
          rows={topTeams}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-4">Match Statistics</h3>
          <div className="space-y-4">
            {matchStats.map((stat, index) => (
              <div key={index} className="flex justify-between items-center p-4 bg-slate-900/50 rounded-lg">
                <span className="text-slate-300">{stat[0]}</span>
                <span className="text-2xl font-bold text-cyan-400">{stat[1]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-4">Season Overview</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Home Wins</span>
                <span className="text-slate-400">46%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full" style={{ width: "46%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Away Wins</span>
                <span className="text-slate-400">29%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div className="bg-gradient-to-r from-cyan-500 to-blue-600 h-3 rounded-full" style={{ width: "29%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Draws</span>
                <span className="text-slate-400">25%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div className="bg-gradient-to-r from-purple-500 to-pink-600 h-3 rounded-full" style={{ width: "25%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Top Scorer</h3>
          <div className="text-center">
            <p className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-2">
              32 Goals
            </p>
            <p className="text-slate-300">Mohamed Salah</p>
            <p className="text-slate-500 text-sm">Liverpool</p>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Most Assists</h3>
          <div className="text-center">
            <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              20 Assists
            </p>
            <p className="text-slate-300">Kevin De Bruyne</p>
            <p className="text-slate-500 text-sm">Manchester City</p>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Clean Sheets</h3>
          <div className="text-center">
            <p className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent mb-2">
              21 Matches
            </p>
            <p className="text-slate-300">Alisson Becker</p>
            <p className="text-slate-500 text-sm">Liverpool</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-500/10 to-pink-600/10 rounded-xl p-6 border border-purple-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">League Insights</h3>
        <p className="text-slate-300 mb-4">
          The Premier League data shows home advantage remains significant with 46% of matches won by home teams. Manchester City leads the standings with consistent performance across all metrics. The league averages 2.69 goals per match, making it one of the most exciting competitions globally.
        </p>
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-cyan-400">380</p>
            <p className="text-xs text-slate-400 mt-1">Matches</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-purple-400">1024</p>
            <p className="text-xs text-slate-400 mt-1">Goals</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-green-400">24</p>
            <p className="text-xs text-slate-400 mt-1">Attributes</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-orange-400">5</p>
            <p className="text-xs text-slate-400 mt-1">Seasons</p>
          </div>
        </div>
      </div>
    </div>
  );
}
