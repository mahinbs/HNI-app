import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../../../components/Layout';
import { useState } from 'react';

export default function DealDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);

  // Mock deal data - in real app, fetch by id
  const deal = {
    id: id as string,
    title: '₹2Cr Seed Round - EdTech Platform',
    type: 'Fundraising',
    description: 'We are seeking seed funding for our AI-powered education platform that is revolutionizing how students learn. Our platform uses adaptive learning algorithms to personalize content for each student.\n\nWe have demonstrated strong market fit with 50,000+ active users and ₹80L in annual recurring revenue. We are looking to scale our operations, expand our team, and enhance our product offerings.',
    valueRange: '₹1.5-2 Cr',
    posterName: 'Amit Sharma',
    posterTier: 'elite',
    postedDate: '2 days ago',
    industry: 'Education Technology',
    location: 'Bangalore, India',
    requirements: 'Looking for strategic investors with experience in EdTech. Preferred investors who can provide mentorship and industry connections in addition to capital.',
    metrics: [
      { label: 'Annual Revenue', value: '₹80L' },
      { label: 'Active Users', value: '50K+' },
      { label: 'Growth Rate', value: '15% MoM' },
      { label: 'Team Size', value: '25' },
    ],
    documents: [
      { name: 'Pitch Deck', size: '4.2 MB', type: 'PDF' },
      { name: 'Financial Projections', size: '1.8 MB', type: 'Excel' },
      { name: 'Business Plan', size: '2.5 MB', type: 'PDF' },
    ],
  };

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
          <button
            onClick={() => setIsSaved(!isSaved)}
            className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <i className={`text-xl ${isSaved ? 'ri-bookmark-fill' : 'ri-bookmark-line'}`}></i>
          </button>
        </div>

        {/* Deal Header */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-medium rounded-full mb-4">
            <i className="ri-briefcase-line"></i>
            <span>{deal.type}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-4">{deal.title}</h1>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <i className="ri-cash-line text-[#D4AF37]"></i>
              <span className="text-lg font-bold text-[#D4AF37]">{deal.valueRange}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <i className="ri-map-pin-line"></i>
              <span>{deal.location}</span>
            </div>
          </div>
        </div>

        {/* Poster Info */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
          <h2 className="text-lg font-bold mb-4">Posted By</h2>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] flex items-center justify-center text-xl font-bold">
              {deal.posterName.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1">
              <div className="font-bold text-lg mb-1">{deal.posterName}</div>
              <div className="text-sm text-gray-400 mb-2">{deal.industry}</div>
              <div className="inline-flex items-center gap-1 px-2 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-medium rounded-full">
                <i className="ri-verified-badge-fill"></i>
                {deal.posterTier === 'elite' ? 'Elite Verified' : 'Verified'}
              </div>
            </div>
          </div>
          <button className="w-full sm:w-auto px-6 py-3 bg-black/60 hover:bg-black/80 border border-[#D4AF37]/40 hover:border-[#D4AF37]/60 text-sm font-medium rounded-lg transition-all duration-300 cursor-pointer flex items-center justify-center gap-2">
            <span>View Profile</span>
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>

        {/* Description */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
          <h2 className="text-lg font-bold mb-4">Description</h2>
          <p className="text-gray-300 leading-relaxed whitespace-pre-line">{deal.description}</p>
        </div>

        {/* Key Metrics */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
          <h2 className="text-lg font-bold mb-4">Key Metrics</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {deal.metrics.map((metric, index) => (
              <div key={index} className="bg-black/40 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#D4AF37] mb-2">{metric.value}</div>
                <div className="text-xs text-gray-400">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
          <h2 className="text-lg font-bold mb-4">Requirements</h2>
          <p className="text-gray-300 leading-relaxed">{deal.requirements}</p>
        </div>

        {/* Documents */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
          <h2 className="text-lg font-bold mb-4">Documents</h2>
          <div className="space-y-3">
            {deal.documents.map((doc, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-black/40 rounded-lg border border-gray-800 hover:border-[#D4AF37]/40 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <i className="ri-file-text-line text-2xl text-[#D4AF37]"></i>
                  <div>
                    <div className="font-medium mb-1">{doc.name}</div>
                    <div className="text-xs text-gray-400">{doc.type} • {doc.size}</div>
                  </div>
                </div>
                <i className="ri-download-line text-gray-400"></i>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4 mb-6 sm:mb-8">
          <button className="group relative w-full px-6 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-base font-semibold rounded-lg transition-all duration-300 cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
            <i className="ri-check-line"></i>
            <span>Express Interest</span>
          </button>
          <button className="group relative w-full px-6 py-4 bg-black/60 hover:bg-black/80 border border-[#D4AF37]/40 hover:border-[#D4AF37]/60 text-base font-medium rounded-lg transition-all duration-300 cursor-pointer flex items-center justify-center gap-2">
            <i className="ri-user-add-line"></i>
            <span>Request Introduction</span>
          </button>
        </div>

        {/* Info */}
        <div className="bg-black/40 border border-gray-800 rounded-lg p-4 flex items-start gap-3">
          <i className="ri-information-line text-[#D4AF37] text-xl flex-shrink-0 mt-0.5"></i>
          <p className="text-sm text-gray-400">
            All inquiries are confidential. The poster will be notified and can choose to connect with you.
          </p>
        </div>
      </div>
    </Layout>
  );
}

