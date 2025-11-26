const StatsCard = ({ title, value, change, gradient, icon: Icon }) => {
  const gradientClasses = {
    'pink-purple': 'from-pink-500 to-purple-600',
    'blue-cyan': 'from-blue-500 to-cyan-500',
    'green-lime': 'from-green-500 to-lime-500',
  }

  const iconColors = {
    'pink-purple': 'text-pink-400',
    'blue-cyan': 'text-cyan-400',
    'green-lime': 'text-lime-400',
  }

  const changeColors = {
    'pink-purple': 'text-pink-400',
    'blue-cyan': 'text-cyan-400',
    'green-lime': 'text-lime-400',
  }

  return (
    <div className="relative bg-dark-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-slate-700/50">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradientClasses[gradient]} opacity-10 rounded-2xl blur-xl`}></div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${gradientClasses[gradient]} bg-opacity-20`}>
            {Icon && <Icon className={iconColors[gradient]} size={24} />}
          </div>
          <span className={`text-sm font-medium px-2 py-1 rounded-lg bg-gradient-to-r ${gradientClasses[gradient]} bg-opacity-20 ${changeColors[gradient]}`}>
            {change}
          </span>
        </div>
        <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
        <p className={`text-3xl font-bold bg-gradient-to-r ${gradientClasses[gradient]} bg-clip-text text-transparent`}>
          {value}
        </p>
      </div>
    </div>
  )
}

export default StatsCard

