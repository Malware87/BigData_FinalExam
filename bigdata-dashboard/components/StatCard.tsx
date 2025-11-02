export default function StatCard({
  title,
  value,
  subtitle,
  gradient = "from-cyan-500 to-blue-600",
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  gradient?: string;
}) {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-slate-400 text-sm font-medium mb-2">{title}</p>
          <p className={`text-4xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
            {value}
          </p>
          {subtitle && <p className="text-slate-500 text-sm mt-2">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
