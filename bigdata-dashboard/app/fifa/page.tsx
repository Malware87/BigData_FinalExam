import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import DataTable from "@/components/DataTable";

export default function FifaPage() {
  const topScorers = [
    ["1", "Cristiano Ronaldo", "Portugal", "Juventus", "93", "35"],
    ["2", "Lionel Messi", "Argentina", "FC Barcelona", "93", "33"],
    ["3", "Neymar Jr", "Brazil", "Paris Saint-Germain", "92", "28"],
    ["4", "Robert Lewandowski", "Poland", "FC Bayern München", "91", "31"],
    ["5", "Kevin De Bruyne", "Belgium", "Manchester City", "91", "29"],
  ];

  const brazilianClubs = [
    ["FC Barcelona", "3 players"],
    ["Real Madrid", "3 players"],
    ["Liverpool", "3 players"],
    ["Manchester City", "2 players"],
    ["Paris Saint-Germain", "2 players"],
  ];

  return (
    <div className="max-w-7xl">
      <Header 
        title="FIFA Player Analysis" 
        subtitle="Comprehensive statistics and insights from FIFA 2020 database"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Players"
          value="18,278"
          subtitle="In database"
          gradient="from-cyan-500 to-blue-600"
        />
        <StatCard
          title="Total Clubs"
          value="709"
          subtitle="Worldwide"
          gradient="from-purple-500 to-pink-600"
        />
        <StatCard
          title="Average Age"
          value="25.3"
          subtitle="Years"
          gradient="from-green-500 to-emerald-600"
        />
        <StatCard
          title="Average Height"
          value="181.5"
          subtitle="Centimeters"
          gradient="from-orange-500 to-red-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-2">Age Range</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Minimum</span>
              <span className="text-cyan-400 font-bold">16 years</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Maximum</span>
              <span className="text-purple-400 font-bold">53 years</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Average</span>
              <span className="text-green-400 font-bold">25.3 years</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-2">Height Range</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Minimum</span>
              <span className="text-cyan-400 font-bold">155 cm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Maximum</span>
              <span className="text-purple-400 font-bold">205 cm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Average</span>
              <span className="text-green-400 font-bold">181.5 cm</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-2">Highest Value</h3>
          <div className="space-y-2">
            <div className="text-center">
              <p className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-2">
                €105.5M
              </p>
              <p className="text-slate-400 text-sm">Neymar Jr</p>
              <p className="text-slate-500 text-xs">Brazil • PSG</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-white mb-4">Top 5 Players by Shooting</h3>
        <DataTable
          headers={["Rank", "Player Name", "Nationality", "Club", "Shooting", "Age"]}
          rows={topScorers}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-4">Brazilian Players by Club</h3>
          <p className="text-slate-400 text-sm mb-4">Top clubs with most Brazilian players</p>
          <div className="space-y-3">
            {brazilianClubs.map((club, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg hover:bg-slate-700/30 transition-colors">
                <span className="text-slate-300">{club[0]}</span>
                <span className="text-cyan-400 font-semibold">{club[1]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-4">Age Groups Distribution</h3>
          <p className="text-slate-400 text-sm mb-4">Players categorized by age</p>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Young (Under 25)</span>
                <span className="text-slate-400">45%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full" style={{ width: "45%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Prime (25-30)</span>
                <span className="text-slate-400">35%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div className="bg-gradient-to-r from-cyan-500 to-blue-600 h-3 rounded-full" style={{ width: "35%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Veteran (Over 30)</span>
                <span className="text-slate-400">20%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div className="bg-gradient-to-r from-purple-500 to-pink-600 h-3 rounded-full" style={{ width: "20%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-xl p-6 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">Analysis Insights</h3>
        <p className="text-slate-300 mb-4">
          The FIFA 2020 database contains comprehensive player statistics including shooting, passing, dribbling, and defending metrics. Brazilian players are well-represented across top European clubs, with the highest concentration in FC Barcelona, Real Madrid, and Liverpool.
        </p>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-cyan-400">164</p>
            <p className="text-xs text-slate-400 mt-1">Countries</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-purple-400">937</p>
            <p className="text-xs text-slate-400 mt-1">Brazilian Players</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-green-400">73</p>
            <p className="text-xs text-slate-400 mt-1">Attributes Tracked</p>
          </div>
        </div>
      </div>
    </div>
  );
}
