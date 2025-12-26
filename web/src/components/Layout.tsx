import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-[#D4AF37]/20">
        <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4 sm:gap-8 lg:gap-12">
            <img 
              src="https://public.readdy.ai/ai/img_res/826517fc-6ad1-428b-86a8-912a2ab89bb8.png" 
              alt="InnerCircle Logo" 
              className="h-8 sm:h-10 w-auto cursor-pointer"
              onClick={() => navigate('/dashboard')}
            />
            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              <button 
                onClick={() => navigate('/dashboard')}
                className={`text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${isActive('/dashboard') ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-white'}`}
              >
                Dashboard
              </button>
              <button 
                onClick={() => navigate('/deals')}
                className={`text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${isActive('/deals') ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-white'}`}
              >
                Deal Room
              </button>
              <button 
                onClick={() => navigate('/meetings')}
                className={`text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${isActive('/meetings') ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-white'}`}
              >
                Board Meetings
              </button>
              <button 
                onClick={() => navigate('/ai-audit')}
                className={`text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${isActive('/ai-audit') ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-white'}`}
              >
                AI Audit
              </button>
              <button 
                onClick={() => navigate('/experiences')}
                className={`text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${isActive('/experiences') ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-white'}`}
              >
                Elite Experiences
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
            <button className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer">
              <i className="ri-notification-3-line text-lg sm:text-xl"></i>
            </button>
            <button 
              onClick={() => navigate('/profile')}
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <i className="ri-settings-3-line text-lg sm:text-xl"></i>
            </button>
            <div className="hidden sm:flex items-center gap-2 lg:gap-3 lg:pl-6 lg:border-l lg:border-gray-800 cursor-pointer" onClick={() => navigate('/profile')}>
              <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] flex items-center justify-center text-xs lg:text-sm font-semibold">
                AK
              </div>
              <div className="hidden lg:block">
                <div className="text-sm font-medium">Arjun Kapoor</div>
                <div className="text-xs text-[#D4AF37] flex items-center gap-1">
                  <i className="ri-vip-crown-fill text-xs"></i>
                  Chairman's Circle
                </div>
              </div>
            </div>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <i className={`text-xl ${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'}`}></i>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-800 bg-black/95 backdrop-blur-md animate-fade-in">
            <div className="px-4 py-4 space-y-2">
              {[
                { path: '/dashboard', label: 'Dashboard' },
                { path: '/deals', label: 'Deal Room' },
                { path: '/meetings', label: 'Board Meetings' },
                { path: '/ai-audit', label: 'AI Audit' },
                { path: '/experiences', label: 'Elite Experiences' },
                { path: '/profile', label: 'Settings' }
              ].map((item) => (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-[#D4AF37]/20 text-[#D4AF37]'
                      : 'text-gray-400 hover:text-white hover:bg-black/40'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <div className="pt-16 sm:pt-20">
        {children}
      </div>
    </div>
  );
}

