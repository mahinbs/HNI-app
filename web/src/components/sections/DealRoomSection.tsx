import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DealRoomSection() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-6 sm:mb-8 animate-fade-in-up delay-100">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Deal Room</h1>
        <p className="text-gray-400 text-sm">Private marketplace for verified founders only</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {['all', 'fundraising', 'equity', 'jv', 'expansion', 'procurement'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center justify-center ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-black shadow-lg shadow-[#D4AF37]/30'
                  : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#1A1A1A]/80 border border-gray-800 hover:border-[#D4AF37]/40'
              }`}
            >
              {cat === 'all' ? 'All Deals' : cat === 'fundraising' ? 'Fundraising' : cat === 'equity' ? 'Equity Sale' : cat === 'jv' ? 'Joint Ventures' : cat === 'expansion' ? 'Expansion' : 'Procurement'}
            </button>
          ))}
        </div>
        <button 
          onClick={() => navigate('/deals/create')}
          className="group relative px-6 py-2.5 sm:py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95"
        >
          <i className="ri-add-line text-base"></i>
          <span>Post New Deal</span>
        </button>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {[
          {
            company: 'TechVentures Pvt Ltd',
            type: 'Fundraising',
            amount: '₹5 Cr',
            badge: 'Ultra Verified',
            industry: 'SaaS',
            revenue: '₹45 Cr ARR',
            description: 'Seeking Series A funding for international expansion. Strong unit economics with 3x YoY growth.',
            founder: 'Rajesh Kumar',
            location: 'Bangalore'
          },
          {
            company: 'Global Exports Co',
            type: 'Joint Venture',
            amount: '₹12 Cr',
            badge: 'Gold Verified',
            industry: 'Manufacturing',
            revenue: '₹120 Cr Annual',
            description: 'Looking for JV partner for Middle East expansion. Established supply chain and client base.',
            founder: 'Priya Sharma',
            location: 'Mumbai'
          },
          {
            company: 'HealthCare Solutions',
            type: 'Equity Sale',
            amount: '₹8 Cr',
            badge: 'Verified Business',
            industry: 'Healthcare',
            revenue: '₹35 Cr Annual',
            description: 'Selling 25% equity stake. Profitable healthcare tech platform with 50K+ active users.',
            founder: 'Dr. Vikram Singh',
            location: 'Delhi'
          },
          {
            company: 'RetailChain India',
            type: 'Franchise Expansion',
            amount: '₹3 Cr per unit',
            badge: 'Gold Verified',
            industry: 'Retail',
            revenue: '₹200 Cr Network',
            description: 'Expanding premium retail chain. Proven model with 40+ successful outlets across India.',
            founder: 'Anita Desai',
            location: 'Pune'
          },
          {
            company: 'AgriTech Innovations',
            type: 'Distributor Sourcing',
            amount: '₹6 Cr Investment',
            badge: 'Verified Business',
            industry: 'Agriculture',
            revenue: '₹28 Cr Annual',
            description: 'Seeking state-level distributors for agri-tech products. High margins, recurring revenue model.',
            founder: 'Suresh Reddy',
            location: 'Hyderabad'
          },
          {
            company: 'FinServe Technologies',
            type: 'Fundraising',
            amount: '₹15 Cr',
            badge: 'Ultra Verified',
            industry: 'FinTech',
            revenue: '₹65 Cr ARR',
            description: 'Series B round for product expansion. NBFC-backed lending platform with strong compliance.',
            founder: 'Meera Iyer',
            location: 'Chennai'
          }
        ].map((deal, idx) => {
          const delays = ['delay-200', 'delay-250', 'delay-300', 'delay-350', 'delay-400', 'delay-450'];
          return (
          <div 
            key={idx} 
            onClick={() => navigate(`/deals/${idx + 1}`)}
            className={`bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-4 sm:p-6 hover:border-[#D4AF37]/60 transition-all cursor-pointer animate-fade-in-up ${delays[idx] || 'delay-200'}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-12 sm:w-14 h-12 sm:h-14 flex items-center justify-center rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#B8941F] text-sm sm:text-base font-bold flex-shrink-0">
                  {deal.company.substring(0, 2)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold mb-1 flex items-center gap-2 flex-wrap">
                    <span className="truncate">{deal.company}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full flex items-center gap-1 flex-shrink-0 ${
                      deal.badge === 'Ultra Verified' ? 'bg-[#D4AF37]/20 text-[#D4AF37]' :
                      deal.badge === 'Gold Verified' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-green-500/20 text-green-400'
                    }`}>
                      <i className="ri-verified-badge-fill"></i>
                      {deal.badge}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400">{deal.industry} • {deal.location}</div>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-medium rounded-full">
                  {deal.type}
                </span>
                <span className="text-xs sm:text-sm text-gray-400">{deal.revenue}</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-[#D4AF37] mb-3">{deal.amount}</div>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{deal.description}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 pt-4 border-t border-gray-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-gray-700 to-gray-800 text-xs font-semibold flex-shrink-0">
                  {deal.founder.split(' ').map(n => n[0]).join('')}
                </div>
                <span className="text-xs sm:text-sm text-gray-400">{deal.founder}</span>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/deals/${idx + 1}`);
                }}
                className="group relative w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                <span>View Details</span>
                <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
              </button>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}

