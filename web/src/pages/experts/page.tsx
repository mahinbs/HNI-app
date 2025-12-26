import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Layout from '../../components/Layout';

const EXPERT_CATEGORIES = [
  { id: 'ca', name: 'Chartered Accountants', icon: 'ri-calculator-line' },
  { id: 'legal', name: 'Legal Advisors', icon: 'ri-file-text-line' },
  { id: 'vc', name: 'VCs & Angels', icon: 'ri-money-dollar-circle-line' },
  { id: 'trade', name: 'International Trade', icon: 'ri-global-line' },
  { id: 'branding', name: 'Branding Experts', icon: 'ri-palette-line' },
  { id: 'tech', name: 'Tech Advisors', icon: 'ri-computer-line' },
];

const MOCK_EXPERTS = [
  {
    id: '1',
    name: 'CA Suresh Patel',
    category: 'Chartered Accountants',
    expertise: 'Tax Planning & Compliance',
    experience: '18 years',
    rating: 4.9,
    consultations: 450,
    available: true,
  },
  {
    id: '2',
    name: 'Adv. Meera Shah',
    category: 'Legal Advisors',
    expertise: 'Corporate Law & M&A',
    experience: '12 years',
    rating: 4.8,
    consultations: 320,
    available: true,
  },
  {
    id: '3',
    name: 'Rohit Malhotra',
    category: 'VCs & Angels',
    expertise: 'Early Stage Funding',
    experience: '15 years',
    rating: 5.0,
    consultations: 180,
    available: false,
  },
  {
    id: '4',
    name: 'Priya Desai',
    category: 'International Trade',
    expertise: 'Export-Import & Compliance',
    experience: '10 years',
    rating: 4.7,
    consultations: 280,
    available: true,
  },
  {
    id: '5',
    name: 'Vikram Joshi',
    category: 'Branding Experts',
    expertise: 'Brand Strategy & Marketing',
    experience: '14 years',
    rating: 4.9,
    consultations: 390,
    available: true,
  },
];

export default function Experts() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredExperts = MOCK_EXPERTS.filter(
    (expert) =>
      selectedCategory === 'All' ||
      expert.category === EXPERT_CATEGORIES.find((c) => c.id === selectedCategory)?.name
  );

  return (
    <Layout>
      <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <i className="ri-arrow-left-line text-xl"></i>
            <span className="text-sm font-medium">Back</span>
          </button>
        </div>

        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Expert Access</h1>
          <p className="text-gray-400 text-sm">Connect with advisors</p>
        </div>

        {/* Categories */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 ${
              selectedCategory === 'All'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-black shadow-lg shadow-[#D4AF37]/30'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#1A1A1A]/80 border border-gray-800 hover:border-[#D4AF37]/40'
            }`}
          >
            <i className="ri-grid-line"></i>
            <span>All</span>
          </button>
          {EXPERT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-black shadow-lg shadow-[#D4AF37]/30'
                  : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#1A1A1A]/80 border border-gray-800 hover:border-[#D4AF37]/40'
              }`}
            >
              <i className={category.icon}></i>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Usage Stats */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
          <div className="flex items-center gap-3 mb-6">
            <i className="ri-phone-line text-2xl text-[#D4AF37]"></i>
            <h2 className="text-lg font-bold">Your Expert Calls</h2>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#D4AF37]/20">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#D4AF37] mb-1">5/8</div>
              <div className="text-xs text-gray-400">Used This Month</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#D4AF37] mb-1">12</div>
              <div className="text-xs text-gray-400">Total Calls</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#D4AF37] mb-1">4.8⭐</div>
              <div className="text-xs text-gray-400">Avg Rating</div>
            </div>
          </div>
        </div>

        {/* Experts List */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-lg font-bold mb-4">Available Experts</h2>
          <div className="space-y-4">
            {filteredExperts.map((expert) => (
              <div
                key={expert.id}
                className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] flex items-center justify-center text-lg font-bold border-2 border-[#D4AF37] flex-shrink-0">
                      {expert.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-lg mb-1">{expert.name}</div>
                      <div className="text-sm text-gray-400 mb-1">{expert.expertise}</div>
                      <div className="text-xs text-gray-500">{expert.category}</div>
                    </div>
                  </div>
                  {expert.available ? (
                    <div className="flex items-center gap-2 px-3 py-1 bg-green-500/15 text-green-400 text-xs font-medium rounded-full">
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      <span>Available</span>
                    </div>
                  ) : (
                    <div className="px-3 py-1 bg-red-500/15 text-red-400 text-xs font-medium rounded-full">
                      Busy
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 mb-4 pb-4 border-b border-gray-800">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <i className="ri-briefcase-line"></i>
                    <span>{expert.experience}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <i className="ri-star-line text-yellow-400"></i>
                    <span>{expert.rating} Rating</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <i className="ri-group-line"></i>
                    <span>{expert.consultations} consultations</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button className="flex-1 px-4 py-3 bg-black/60 hover:bg-black/80 border border-gray-700 hover:border-[#D4AF37]/40 text-sm font-medium rounded-lg transition-all duration-300 cursor-pointer">
                    View Profile
                  </button>
                  <button
                    disabled={!expert.available}
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <i className="ri-phone-line"></i>
                    <span>Book Call</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="bg-black/40 border border-gray-800 rounded-lg p-4 flex items-start gap-3">
          <i className="ri-information-line text-[#D4AF37] text-xl flex-shrink-0 mt-0.5"></i>
          <p className="text-sm text-gray-400">
            Expert calls are 30-45 minutes. All conversations are confidential and recorded for your reference.
          </p>
        </div>
      </div>
    </Layout>
  );
}

