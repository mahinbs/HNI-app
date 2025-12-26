import { useState } from 'react';

export default function AIAuditSection() {
  const [activeAudit, setActiveAudit] = useState('overview');

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-6 sm:mb-8 animate-fade-in-up delay-100">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">AI Business Audit & Growth Dashboard</h1>
        <p className="text-gray-400 text-sm">CXO-level insights powered by AI</p>
      </div>

      {/* Audit Navigation */}
      <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8 overflow-x-auto pb-2 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {['overview', 'market', 'financial', 'operations', 'growth'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveAudit(tab)}
            className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center justify-center ${
              activeAudit === tab
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-black shadow-lg shadow-[#D4AF37]/30'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#1A1A1A]/80 border border-gray-800 hover:border-[#D4AF37]/40'
            }`}
          >
            {tab === 'overview' ? 'Overview' : tab === 'market' ? 'Market Analysis' : tab === 'financial' ? 'Financial Health' : tab === 'operations' ? 'Operations' : 'Growth Strategy'}
          </button>
        ))}
      </div>

      {/* Business Health Score */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="lg:col-span-1 bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-4 sm:p-6">
          <div className="text-center">
            <div className="w-24 sm:w-32 h-24 sm:h-32 mx-auto mb-4 relative">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="50%" cy="50%" r="45%" stroke="#1A1A1A" strokeWidth="12" fill="none" />
                <circle cx="50%" cy="50%" r="45%" stroke="#D4AF37" strokeWidth="12" fill="none" strokeDasharray="351.86" strokeDashoffset="70.37" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div>
                  <div className="text-3xl sm:text-4xl font-bold text-[#D4AF37]">82</div>
                  <div className="text-xs text-gray-400">/ 100</div>
                </div>
              </div>
            </div>
            <div className="font-bold mb-1 text-sm sm:text-base">Business Health Score</div>
            <div className="text-xs text-green-400 flex items-center justify-center gap-1">
              <i className="ri-arrow-up-line"></i>
              +5 from last month
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[
            { label: 'Revenue Growth', value: '127%', trend: '+12%', icon: 'ri-line-chart-line', color: 'green' },
            { label: 'Profit Margin', value: '34%', trend: '+3%', icon: 'ri-funds-line', color: 'green' },
            { label: 'Market Position', value: '#3', trend: 'Top 5', icon: 'ri-trophy-line', color: 'yellow' },
            { label: 'Operational Efficiency', value: '78%', trend: '+8%', icon: 'ri-settings-3-line', color: 'green' },
            { label: 'Team Productivity', value: '85%', trend: '+2%', icon: 'ri-team-line', color: 'green' },
            { label: 'Customer Satisfaction', value: '4.6', trend: '+0.3', icon: 'ri-star-line', color: 'yellow' }
          ].map((metric, idx) => {
            const delays = ['delay-300', 'delay-350', 'delay-400', 'delay-450', 'delay-500', 'delay-550'];
            return (
            <div key={idx} className={`bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-4 sm:p-6 animate-fade-in-down ${delays[idx] || 'delay-300'}`}>
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 flex items-center justify-center rounded-lg flex-shrink-0 ${
                  metric.color === 'green' ? 'bg-green-500/10' : 'bg-yellow-500/10'
                }`}>
                  <i className={`${metric.icon} text-xl ${
                    metric.color === 'green' ? 'text-green-400' : 'text-yellow-400'
                  }`}></i>
                </div>
                <span className={`text-xs flex items-center gap-1 ${
                  metric.color === 'green' ? 'text-green-400' : 'text-yellow-400'
                }`}>
                  <i className="ri-arrow-up-line"></i>
                  {metric.trend}
                </span>
              </div>
              <div className="text-xl sm:text-2xl font-bold mb-1">{metric.value}</div>
              <div className="text-xs sm:text-sm text-gray-400">{metric.label}</div>
            </div>
            );
          })}
        </div>
      </div>

      {/* AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-4 sm:p-6 animate-fade-in-down delay-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-500/10 flex-shrink-0">
              <i className="ri-lightbulb-line text-2xl text-blue-400"></i>
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base">AI Growth Recommendations</h3>
              <p className="text-xs text-gray-400">Based on your business data</p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { title: 'Expand to Tier 2 Cities', impact: 'High', description: 'Market analysis shows 45% untapped demand in tier 2 cities with lower CAC.' },
              { title: 'Optimize Pricing Strategy', impact: 'Medium', description: 'Price elasticity analysis suggests 12% revenue increase with tiered pricing.' },
              { title: 'Automate Customer Support', impact: 'High', description: 'AI chatbot can handle 60% of queries, reducing support costs by ₹8L/month.' }
            ].map((rec, idx) => {
              const delays = ['delay-400', 'delay-450', 'delay-500'];
              return (
              <div key={idx} className={`p-4 bg-black/40 rounded-lg border border-gray-800 animate-fade-in-up ${delays[idx] || 'delay-400'}`}>
                <div className="flex items-start justify-between mb-2 gap-2">
                  <div className="font-medium text-sm sm:text-base flex-1">{rec.title}</div>
                  <span className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ${
                    rec.impact === 'High' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {rec.impact} Impact
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-400">{rec.description}</p>
              </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-4 sm:p-6 animate-fade-in-down delay-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-red-500/10 flex-shrink-0">
              <i className="ri-alert-line text-2xl text-red-400"></i>
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base">Risk Alerts</h3>
              <p className="text-xs text-gray-400">Areas requiring attention</p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { title: 'Cash Runway: 8 Months', severity: 'High', description: 'Current burn rate suggests fundraising needed by Q3 2025.' },
              { title: 'Customer Churn Increasing', severity: 'Medium', description: 'Churn rate up 3% this quarter. Focus on retention strategies.' },
              { title: 'Competitor Launched Similar Product', severity: 'Medium', description: 'New competitor entered market with aggressive pricing.' }
            ].map((alert, idx) => {
              const delays = ['delay-400', 'delay-450', 'delay-500'];
              return (
              <div key={idx} className={`p-4 bg-black/40 rounded-lg border border-gray-800 animate-fade-in-up ${delays[idx] || 'delay-400'}`}>
                <div className="flex items-start justify-between mb-2 gap-2">
                  <div className="font-medium text-sm sm:text-base flex-1">{alert.title}</div>
                  <span className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ${
                    alert.severity === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'
                  }`}>
                    {alert.severity}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-400">{alert.description}</p>
              </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Competitor Analysis */}
      <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-4 sm:p-6 animate-fade-in-up delay-500">
        <h3 className="font-bold mb-4 sm:mb-6 text-lg sm:text-xl">Competitive Landscape</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { name: 'Your Company', revenue: '₹45 Cr', growth: '127%', market: '18%', position: 'You' },
            { name: 'Competitor A', revenue: '₹120 Cr', growth: '85%', market: '42%', position: '#1' },
            { name: 'Competitor B', revenue: '₹65 Cr', growth: '92%', market: '24%', position: '#2' },
            { name: 'Competitor C', revenue: '₹38 Cr', growth: '78%', market: '16%', position: '#4' }
          ].map((comp, idx) => {
            const delays = ['delay-500', 'delay-550', 'delay-600', 'delay-650'];
            return (
            <div key={idx} className={`p-4 sm:p-6 rounded-lg border animate-fade-in-up ${delays[idx] || 'delay-500'} ${
              comp.position === 'You' ? 'bg-[#D4AF37]/5 border-[#D4AF37]/40' : 'bg-black/40 border-gray-800'
            }`}>
              <div className="text-center mb-4">
                <div className={`w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center rounded-full mx-auto mb-3 text-base sm:text-xl font-bold ${
                  comp.position === 'You' ? 'bg-[#D4AF37]/20 text-[#D4AF37]' : 'bg-gray-800 text-gray-400'
                }`}>
                  {comp.position}
                </div>
                <div className="font-bold mb-1 text-sm sm:text-base">{comp.name}</div>
              </div>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Revenue</span>
                  <span className="font-medium">{comp.revenue}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Growth</span>
                  <span className="font-medium text-green-400">{comp.growth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Market Share</span>
                  <span className="font-medium">{comp.market}</span>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

