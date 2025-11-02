import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import DataTable from "@/components/DataTable";

export default function CountriesPage() {
  const topCountries = [
    ["England", "GBR", "65,138,232", "$43,875.97"],
    ["United States", "USA", "321,418,820", "$56,115.72"],
    ["China", "CHN", "1,371,220,000", "$8,027.68"],
    ["Germany", "GER", "81,413,145", "$41,313.31"],
    ["Brazil", "BRA", "207,847,528", "$8,538.59"],
    ["France", "FRA", "66,808,385", "$36,205.57"],
    ["Japan", "JPN", "126,958,472", "$32,477.22"],
    ["Spain", "ESP", "46,418,269", "$25,831.58"],
  ];

  const gdpRanges = [
    { range: "High Income (>$40k)", count: 23, percentage: 14 },
    { range: "Upper Middle ($12k-$40k)", count: 56, percentage: 34 },
    { range: "Lower Middle ($4k-$12k)", count: 54, percentage: 33 },
    { range: "Low Income (<$4k)", count: 31, percentage: 19 },
  ];

  return (
    <div className="max-w-7xl">
      <Header 
        title="Country Demographics" 
        subtitle="Population and economic data by nation"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Countries"
          value="164"
          subtitle="In database"
          gradient="from-cyan-500 to-blue-600"
        />
        <StatCard
          title="Total Population"
          value="7.4B"
          subtitle="Combined"
          gradient="from-purple-500 to-pink-600"
        />
        <StatCard
          title="Avg GDP per Capita"
          value="$15,847"
          subtitle="USD"
          gradient="from-green-500 to-emerald-600"
        />
        <StatCard
          title="Olympic Nations"
          value="207"
          subtitle="NOC codes"
          gradient="from-orange-500 to-red-600"
        />
      </div>

      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-white mb-4">Top Countries by Population</h3>
        <DataTable
          headers={["Country", "NOC", "Population", "GDP per Capita"]}
          rows={topCountries}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-4">GDP Distribution</h3>
          <p className="text-slate-400 text-sm mb-4">Countries by income level</p>
          <div className="space-y-4">
            {gdpRanges.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">{item.range}</span>
                  <span className="text-slate-400">{item.count} countries</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-4">Regional Highlights</h3>
          <div className="space-y-4">
            <div className="p-4 bg-slate-900/50 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-300">Europe</span>
                <span className="text-cyan-400 font-bold">44 countries</span>
              </div>
              <p className="text-slate-500 text-sm">Highest avg GDP per capita</p>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-300">Asia</span>
                <span className="text-purple-400 font-bold">47 countries</span>
              </div>
              <p className="text-slate-500 text-sm">Largest population base</p>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-300">Africa</span>
                <span className="text-green-400 font-bold">54 countries</span>
              </div>
              <p className="text-slate-500 text-sm">Most diverse economies</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Highest GDP</h3>
          <div className="text-center">
            <p className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-2">
              $101,450
            </p>
            <p className="text-slate-300">Luxembourg</p>
            <p className="text-slate-500 text-sm">Per capita</p>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Largest Population</h3>
          <div className="text-center">
            <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              1.37B
            </p>
            <p className="text-slate-300">China</p>
            <p className="text-slate-500 text-sm">People</p>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Most Athletes</h3>
          <div className="text-center">
            <p className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent mb-2">
              1,662
            </p>
            <p className="text-slate-300">England</p>
            <p className="text-slate-500 text-sm">FIFA Players</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-500/10 to-blue-600/10 rounded-xl p-6 border border-green-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">Global Overview</h3>
        <p className="text-slate-300 mb-4">
          The dataset covers 164 countries with comprehensive demographic and economic indicators. Luxembourg leads in GDP per capita at over $101,000, while China has the largest population at 1.37 billion. The data reveals significant economic diversity, with countries spanning from low-income to high-income categories.
        </p>
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-cyan-400">164</p>
            <p className="text-xs text-slate-400 mt-1">Countries</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-purple-400">7.4B</p>
            <p className="text-xs text-slate-400 mt-1">Population</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-green-400">207</p>
            <p className="text-xs text-slate-400 mt-1">NOC Codes</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-orange-400">4</p>
            <p className="text-xs text-slate-400 mt-1">Attributes</p>
          </div>
        </div>
      </div>
    </div>
  );
}
