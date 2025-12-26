import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function BoardMeetingsSection() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState('all');

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-6 sm:mb-8 animate-fade-in-up delay-100">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Board Meetings</h1>
        <p className="text-gray-400 text-sm">Closed-door sessions with verified founders</p>
      </div>

      {/* Meeting Types Filter */}
      <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8 overflow-x-auto pb-2 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {['all', 'roundtable', 'hotseat', 'investor'].map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center justify-center ${
              selectedType === type
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-black shadow-lg shadow-[#D4AF37]/30'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#1A1A1A]/80 border border-gray-800 hover:border-[#D4AF37]/40'
            }`}
          >
            {type === 'all' ? 'All Meetings' : type === 'roundtable' ? 'Roundtable' : type === 'hotseat' ? 'Growth Hotseat' : 'Investor Room'}
          </button>
        ))}
      </div>

      {/* Meetings Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
        {[
          {
            title: 'Growth Hotseat: SaaS Scaling',
            type: 'hotseat',
            host: 'Rajesh Mehta',
            hostTitle: 'Founder, CloudTech (₹80 Cr ARR)',
            date: 'Today',
            time: '4:00 PM - 5:30 PM',
            seats: '2/10',
            description: 'Deep dive into scaling challenges. One founder presents, group solves together.',
            badge: 'Ultra Verified'
          },
          {
            title: 'Investor Room: Series A Pitch',
            type: 'investor',
            host: 'Priya Sharma',
            hostTitle: 'Angel Investor, 15+ Exits',
            date: 'Tomorrow',
            time: '11:00 AM - 12:30 PM',
            seats: '5/10',
            description: 'Pitch to real HNIs and angels. Get direct feedback and potential commitments.',
            badge: 'Chairman Circle'
          },
          {
            title: 'Roundtable: International Expansion',
            type: 'roundtable',
            host: 'Vikram Singh',
            hostTitle: 'CEO, Global Ventures (₹200 Cr)',
            date: 'Mar 28',
            time: '3:00 PM - 5:00 PM',
            seats: '8/10',
            description: 'Strategic discussion on entering US and Middle East markets. Share experiences.',
            badge: 'Gold Verified'
          },
          {
            title: 'Growth Hotseat: D2C Profitability',
            type: 'hotseat',
            host: 'Anita Desai',
            hostTitle: 'Founder, RetailChain (₹120 Cr)',
            date: 'Mar 29',
            time: '2:00 PM - 3:30 PM',
            seats: '3/10',
            description: 'Solving unit economics and profitability challenges in D2C businesses.',
            badge: 'Gold Verified'
          },
          {
            title: 'Investor Room: Pre-Series A',
            type: 'investor',
            host: 'Karan Malhotra',
            hostTitle: 'VC Partner, TechFund',
            date: 'Mar 30',
            time: '10:00 AM - 11:30 AM',
            seats: '6/10',
            description: 'Early-stage founders pitch to VCs. Focus on product-market fit and traction.',
            badge: 'Ultra Verified'
          },
          {
            title: 'Roundtable: Manufacturing Excellence',
            type: 'roundtable',
            host: 'Suresh Reddy',
            hostTitle: 'MD, Industrial Corp (₹350 Cr)',
            date: 'Apr 2',
            time: '4:00 PM - 6:00 PM',
            seats: '9/10',
            description: 'Best practices in manufacturing, supply chain, and quality control.',
            badge: 'Chairman Circle'
          }
        ].map((meeting, idx) => {
          const delays = ['delay-200', 'delay-250', 'delay-300', 'delay-350', 'delay-400', 'delay-450'];
          return (
          <div 
            key={idx} 
            onClick={() => navigate(`/meetings/${idx + 1}`)}
            className={`bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-4 sm:p-6 hover:border-[#D4AF37]/60 transition-all cursor-pointer animate-fade-in-up ${delays[idx] || 'delay-200'}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 flex items-center justify-center rounded-lg flex-shrink-0 ${
                meeting.type === 'hotseat' ? 'bg-orange-500/10' :
                meeting.type === 'investor' ? 'bg-green-500/10' : 'bg-blue-500/10'
              }`}>
                <i className={`text-2xl ${
                  meeting.type === 'hotseat' ? 'ri-fire-line text-orange-400' :
                  meeting.type === 'investor' ? 'ri-money-dollar-circle-line text-green-400' : 'ri-team-line text-blue-400'
                }`}></i>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ${
                meeting.badge === 'Ultra Verified' ? 'bg-[#D4AF37]/20 text-[#D4AF37]' :
                meeting.badge === 'Chairman Circle' ? 'bg-purple-500/20 text-purple-400' :
                'bg-yellow-500/20 text-yellow-400'
              }`}>
                {meeting.badge}
              </span>
            </div>

            <h3 className="font-bold text-base sm:text-lg mb-2">{meeting.title}</h3>
            
            <div className="mb-4">
              <div className="text-sm font-medium mb-1">{meeting.host}</div>
              <div className="text-xs text-gray-400 mb-3">{meeting.hostTitle}</div>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{meeting.description}</p>
            </div>

            <div className="space-y-2 mb-4 pt-4 border-t border-gray-800">
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <i className="ri-calendar-line text-gray-400 flex-shrink-0"></i>
                <span className="text-gray-300">{meeting.date}</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <i className="ri-time-line text-gray-400 flex-shrink-0"></i>
                <span className="text-gray-300">{meeting.time}</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <i className="ri-group-line text-gray-400 flex-shrink-0"></i>
                <span className="text-gray-300">{meeting.seats} seats available</span>
              </div>
            </div>

            <button 
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/meetings/${idx + 1}`);
              }}
              className="group relative w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <span>Reserve Seat</span>
              <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
            </button>
          </div>
          );
        })}
      </div>

      {/* Host Your Own */}
      <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg animate-fade-in-down delay-200 p-6 sm:p-8 text-center">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#D4AF37]/10 mx-auto mb-4">
          <i className="ri-presentation-line text-3xl text-[#D4AF37]"></i>
        </div>
        <h3 className="text-xl font-bold mb-2">Host Your Own Board Meeting</h3>
        <p className="text-gray-400 text-sm mb-6 max-w-2xl mx-auto">
          Share your expertise or get strategic input from fellow founders. Available for Chairman's Circle members.
        </p>
        <button className="group relative px-6 sm:px-8 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 mx-auto">
          <span>Schedule Meeting</span>
          <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
        </button>
      </div>
    </div>
  );
}

