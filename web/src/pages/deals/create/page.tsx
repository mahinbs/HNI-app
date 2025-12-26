import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Layout from '../../../components/Layout';

const DEAL_TYPES = [
  { id: 'fundraising', label: 'Fundraising', icon: 'ri-line-chart-line' },
  { id: 'equity', label: 'Equity Sale', icon: 'ri-swap-horizontal-line' },
  { id: 'jv', label: 'Joint Venture', icon: 'ri-team-line' },
  { id: 'franchise', label: 'Franchise Expansion', icon: 'ri-building-line' },
  { id: 'distribution', label: 'Distributor Sourcing', icon: 'ri-global-line' },
  { id: 'procurement', label: 'Bulk Procurement', icon: 'ri-shopping-cart-line' },
  { id: 'trade', label: 'International Trade', icon: 'ri-plane-line' },
];

export default function DealCreate() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    valueRange: '',
    industry: '',
    location: '',
    requirements: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigate('/deals');
    }, 2000);
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
        </div>

        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Post New Deal</h1>
          <p className="text-gray-400 text-sm">Share your opportunity</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Deal Type Selection */}
          <div className="mb-6 sm:mb-8">
            <h2 className="text-lg font-bold mb-4">Deal Type</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {DEAL_TYPES.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setSelectedType(type.id)}
                  className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                    selectedType === type.id
                      ? 'bg-[#D4AF37]/20 border-[#D4AF37]'
                      : 'bg-[#1A1A1A] border-gray-800 hover:border-[#D4AF37]/40'
                  }`}
                >
                  <i className={`${type.icon} text-2xl mb-2 block ${selectedType === type.id ? 'text-[#D4AF37]' : 'text-gray-400'}`}></i>
                  <div className={`text-xs font-medium ${selectedType === type.id ? 'text-[#D4AF37]' : 'text-gray-400'}`}>
                    {type.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Deal Details Form */}
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
            <h2 className="text-lg font-bold mb-6">Deal Details</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Deal Title</label>
                <input
                  type="text"
                  placeholder="Brief, compelling title"
                  value={formData.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]/40"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  placeholder="Detailed description of opportunity"
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]/40 resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Value Range</label>
                <input
                  type="text"
                  placeholder="E.g., ₹1-2 Cr, ₹50L"
                  value={formData.valueRange}
                  onChange={(e) => updateField('valueRange', e.target.value)}
                  className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]/40"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Industry</label>
                <input
                  type="text"
                  placeholder="Your industry sector"
                  value={formData.industry}
                  onChange={(e) => updateField('industry', e.target.value)}
                  className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]/40"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <input
                  type="text"
                  placeholder="Where is this opportunity based?"
                  value={formData.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]/40"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Requirements</label>
                <textarea
                  placeholder="What are you looking for?"
                  value={formData.requirements}
                  onChange={(e) => updateField('requirements', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]/40 resize-none"
                  required
                />
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-black/40 border border-gray-800 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8 flex items-start gap-4">
            <i className="ri-shield-check-line text-[#D4AF37] text-2xl flex-shrink-0"></i>
            <div>
              <div className="font-bold mb-2">Moderation Notice</div>
              <p className="text-sm text-gray-400">
                All deals are reviewed before publishing to ensure quality and relevance. You'll be notified within 24 hours.
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="submit"
              disabled={loading || !selectedType}
              className="group relative flex-1 px-6 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-base font-semibold rounded-lg transition-all duration-300 cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin"></i>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <i className="ri-send-plane-line"></i>
                  <span>Submit for Review</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-4 bg-black/60 hover:bg-black/80 border border-gray-700 hover:border-[#D4AF37]/40 text-base font-medium rounded-lg transition-all duration-300 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}

