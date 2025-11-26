import { TrendingUp, Users, DollarSign } from 'lucide-react'
import StatsCard from './StatsCard'
import LineChart from './LineChart'
import BarChart from './BarChart'
import PieChart from './PieChart'

const Dashboard = () => {
  return (
    <div className="lg:ml-64 p-4 lg:p-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-100 mb-2">Dashboard Overview</h2>
          <p className="text-slate-400">Welcome back! Here's what's happening with your tickets today.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total Tickets"
            value="2,543"
            change="+12.5%"
            gradient="pink-purple"
            icon={TrendingUp}
          />
          <StatsCard
            title="Active Users"
            value="1,234"
            change="+8.2%"
            gradient="blue-cyan"
            icon={Users}
          />
          <StatsCard
            title="Revenue"
            value="$45,231"
            change="+15.3%"
            gradient="green-lime"
            icon={DollarSign}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <LineChart />
          <BarChart />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PieChart />
          <div className="bg-dark-card rounded-2xl p-6 shadow-lg border border-slate-700/50">
            <h3 className="text-lg font-semibold text-slate-200 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-800/50 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-300">New ticket #123{item} created</p>
                    <p className="text-xs text-slate-500">2 minutes ago</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

