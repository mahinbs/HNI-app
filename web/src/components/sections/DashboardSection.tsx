import { useNavigate } from 'react-router-dom';

export default function DashboardSection() {
  const navigate = useNavigate();
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Welcome Header */}
      <div className="mb-8 sm:mb-12 animate-fade-in-up delay-100">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Welcome Back, Arjun</h1>
        <p className="text-gray-400 text-sm">Your private boardroom awaits</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
        {[
          { icon: 'ri-briefcase-line', label: 'Active Deals', value: '24', trend: '+12%', trendColor: 'green', delay: 'delay-100' },
          { icon: 'ri-group-line', label: 'Network Connections', value: '156', trend: '+8', trendColor: 'green', delay: 'delay-150' },
          { icon: 'ri-calendar-check-line', label: 'Board Meetings', value: '8', trend: 'This month', trendColor: 'gray', delay: 'delay-200' },
          { icon: 'ri-star-line', label: 'Expert Calls Used', value: '4/8', trend: 'Premium', trendColor: 'gold', delay: 'delay-250' }
        ].map((stat, index) => (
          <div key={index} className={`bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 animate-fade-in-down ${stat.delay}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#D4AF37]/10">
                <i className={`${stat.icon} text-2xl text-[#D4AF37]`}></i>
              </div>
              <span className={`text-xs flex items-center gap-1 ${
                stat.trendColor === 'green' ? 'text-green-400' : 
                stat.trendColor === 'gold' ? 'text-[#D4AF37]' : 'text-gray-400'
              }`}>
                {stat.trend.includes('+') && <i className="ri-arrow-up-line"></i>}
                {stat.trend}
              </span>
            </div>
            <div className="text-2xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Left Column - Wider */}
        <div className="lg:col-span-2 space-y-6 lg:space-y-8">
          {/* Upcoming Board Meetings */}
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 animate-fade-in-up delay-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Upcoming Board Meetings</h2>
              <button 
                onClick={() => navigate('/meetings')}
                className="text-sm text-[#D4AF37] hover:text-[#B8941F] transition-colors whitespace-nowrap cursor-pointer"
              >
                View All
              </button>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Growth Hotseat: SaaS Scaling', host: 'Rajesh Mehta', time: 'Today, 4:00 PM', seats: '2/10', type: 'hotseat' },
                { title: 'Investor Room: Series A Pitch', host: 'Priya Sharma', time: 'Tomorrow, 11:00 AM', seats: '5/10', type: 'investor' },
                { title: 'Roundtable: International Expansion', host: 'Vikram Singh', time: 'Mar 28, 3:00 PM', seats: '8/10', type: 'roundtable' }
              ].map((meeting, idx) => {
                const delays = ['delay-300', 'delay-350', 'delay-400'];
                return (
                <div 
                  key={idx} 
                  onClick={() => navigate(`/meetings/${idx + 1}`)}
                  className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 p-4 bg-black/40 rounded-lg border border-gray-800 hover:border-[#D4AF37]/40 transition-all cursor-pointer animate-fade-in-up ${delays[idx] || 'delay-400'}`}
                >
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className={`w-12 h-12 flex items-center justify-center rounded-lg flex-shrink-0 ${
                      meeting.type === 'hotseat' ? 'bg-orange-500/10' :
                      meeting.type === 'investor' ? 'bg-green-500/10' : 'bg-blue-500/10'
                    }`}>
                      <i className={`text-2xl ${
                        meeting.type === 'hotseat' ? 'ri-fire-line text-orange-400' :
                        meeting.type === 'investor' ? 'ri-money-dollar-circle-line text-green-400' : 'ri-team-line text-blue-400'
                      }`}></i>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-medium mb-1 truncate">{meeting.title}</div>
                      <div className="text-xs text-gray-400 truncate">Hosted by {meeting.host} • {meeting.time}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                    <div className="text-sm text-gray-400">{meeting.seats} seats</div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/meetings/${idx + 1}`);
                      }}
                      className="group relative px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 flex-1 sm:flex-initial"
                    >
                      <span>Join</span>
                      <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                    </button>
                  </div>
                </div>
                );
              })}
            </div>
          </div>

          {/* Recent Deals */}
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 animate-fade-in-up delay-400">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Hot Deals</h2>
              <button 
                onClick={() => navigate('/deals')}
                className="text-sm text-[#D4AF37] hover:text-[#B8941F] transition-colors whitespace-nowrap cursor-pointer"
              >
                Browse All
              </button>
            </div>
            <div className="space-y-4">
              {[
                { company: 'TechVentures Pvt Ltd', type: 'Fundraising', amount: '₹5 Cr', badge: 'Ultra Verified', industry: 'SaaS' },
                { company: 'Global Exports Co', type: 'Joint Venture', amount: '₹12 Cr', badge: 'Gold Verified', industry: 'Manufacturing' },
                { company: 'HealthCare Solutions', type: 'Equity Sale', amount: '₹8 Cr', badge: 'Verified Business', industry: 'Healthcare' }
              ].map((deal, idx) => {
                const delays = ['delay-400', 'delay-450', 'delay-500'];
                return (
                <div 
                  key={idx} 
                  onClick={() => navigate(`/deals/${idx + 1}`)}
                  className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 p-4 bg-black/40 rounded-lg border border-gray-800 hover:border-[#D4AF37]/40 transition-all cursor-pointer animate-fade-in-up ${delays[idx] || 'delay-500'}`}
                >
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#B8941F] text-sm font-bold flex-shrink-0">
                      {deal.company.substring(0, 2)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-medium mb-1 flex items-center gap-2 flex-wrap">
                        <span className="truncate">{deal.company}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${
                          deal.badge === 'Ultra Verified' ? 'bg-[#D4AF37]/20 text-[#D4AF37]' :
                          deal.badge === 'Gold Verified' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-green-500/20 text-green-400'
                        }`}>
                          <i className="ri-verified-badge-fill"></i>
                        </span>
                      </div>
                      <div className="text-xs text-gray-400">{deal.type} • {deal.industry}</div>
                    </div>
                  </div>
                  <div className="text-left sm:text-right w-full sm:w-auto">
                    <div className="font-bold text-[#D4AF37] mb-1">{deal.amount}</div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/deals/${idx + 1}`);
                      }}
                      className="text-xs text-gray-400 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6 lg:space-y-8">
          {/* Your Membership */}
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 animate-fade-in-down delay-500">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#D4AF37]/10">
                <i className="ri-vip-crown-fill text-2xl text-[#D4AF37]"></i>
              </div>
              <div>
                <div className="text-sm text-gray-400">Your Tier</div>
                <div className="font-bold text-[#D4AF37]">Chairman's Circle</div>
              </div>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Membership Valid Until</span>
                <span className="font-medium">Dec 2025</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Expert Calls Remaining</span>
                <span className="font-medium">Unlimited</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Introductions This Month</span>
                <span className="font-medium">12/Unlimited</span>
              </div>
            </div>
            <button className="group relative w-full py-3 bg-black/60 hover:bg-black/80 border border-[#D4AF37]/40 hover:border-[#D4AF37]/60 text-sm font-medium rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-md hover:shadow-[#D4AF37]/20 flex items-center justify-center gap-2">
              <span>Manage Membership</span>
              <i className="ri-arrow-right-s-line group-hover:translate-x-1 transition-transform"></i>
            </button>
          </div>

          {/* Network Activity */}
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 animate-fade-in-down delay-600">
            <h3 className="font-bold mb-4">Network Activity</h3>
            <div className="space-y-4">
              {[
                { name: 'Rohit Verma', action: 'joined a deal you posted', time: '2h ago', avatar: 'RV' },
                { name: 'Sneha Patel', action: 'requested an introduction', time: '5h ago', avatar: 'SP' },
                { name: 'Karan Malhotra', action: 'booked a board meeting', time: '1d ago', avatar: 'KM' }
              ].map((activity, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-gray-700 to-gray-800 text-xs font-semibold flex-shrink-0">
                    {activity.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm">
                      <span className="font-medium">{activity.name}</span>
                      <span className="text-gray-400"> {activity.action}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 animate-fade-in-down delay-700">
            <h3 className="font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button 
                onClick={() => navigate('/deals/create')}
                className="group relative w-full py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-[1.02] active:scale-95"
              >
                <i className="ri-add-line text-base"></i>
                <span>Post a Deal</span>
              </button>
              <button 
                onClick={() => {}}
                className="group relative w-full py-3.5 bg-black/60 hover:bg-black/80 border border-gray-700 hover:border-[#D4AF37]/40 text-sm font-medium rounded-lg transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shadow-md hover:shadow-[#D4AF37]/10 hover:scale-[1.02] active:scale-95"
              >
                <i className="ri-user-add-line text-base"></i>
                <span>Request Introduction</span>
              </button>
              <button 
                onClick={() => navigate('/experts')}
                className="group relative w-full py-3.5 bg-black/60 hover:bg-black/80 border border-gray-700 hover:border-[#D4AF37]/40 text-sm font-medium rounded-lg transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shadow-md hover:shadow-[#D4AF37]/10 hover:scale-[1.02] active:scale-95"
              >
                <i className="ri-phone-line text-base"></i>
                <span>Book Expert Call</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

