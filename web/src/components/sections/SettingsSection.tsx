import { useState } from 'react';

export default function SettingsSection() {
  const [activeSettings, setActiveSettings] = useState('profile');

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Settings</h1>
        <p className="text-gray-400 text-sm">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
        {/* Settings Navigation */}
        <div className="col-span-1">
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-4">
            <div className="space-y-2">
              {[
                { id: 'profile', label: 'Profile', icon: 'ri-user-line' },
                { id: 'business', label: 'Business Info', icon: 'ri-building-line' },
                { id: 'membership', label: 'Membership', icon: 'ri-vip-crown-line' },
                { id: 'privacy', label: 'Privacy', icon: 'ri-shield-line' },
                { id: 'notifications', label: 'Notifications', icon: 'ri-notification-3-line' },
                { id: 'billing', label: 'Billing', icon: 'ri-bank-card-line' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSettings(item.id)}
                  className={`w-full flex items-center justify-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    activeSettings === item.id
                      ? 'bg-[#D4AF37] text-black'
                      : 'text-gray-400 hover:text-white hover:bg-black/40'
                  }`}
                >
                  <i className={`${item.icon} text-lg`}></i>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Settings Content */}
        <div className="col-span-3">
          {activeSettings === 'profile' && (
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8">
              <h2 className="text-xl font-bold mb-6">Profile Information</h2>
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] flex items-center justify-center text-3xl font-bold flex-shrink-0">
                    AK
                  </div>
                  <div className="flex-1 w-full sm:w-auto">
                    <button className="group relative w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 mb-2">
                      <span>Change Photo</span>
                      <i className="ri-image-line group-hover:scale-110 transition-transform"></i>
                    </button>
                    <p className="text-xs text-gray-400">JPG, PNG or GIF. Max size 2MB.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input 
                      type="text" 
                      defaultValue="Arjun" 
                      className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input 
                      type="text" 
                      defaultValue="Kapoor" 
                      className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input 
                    type="email" 
                    defaultValue="arjun.kapoor@techventures.com" 
                    className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input 
                    type="tel" 
                    defaultValue="+91 98765 43210" 
                    className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Bio</label>
                  <textarea 
                    rows={4}
                    defaultValue="Founder & CEO of TechVentures. Building SaaS solutions for enterprise clients. 15+ years in tech industry."
                    className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-4">
                  <button className="group relative px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
                    <span>Save Changes</span>
                    <i className="ri-check-line group-hover:scale-110 transition-transform"></i>
                  </button>
                  <button className="group relative px-6 py-3 bg-black/60 hover:bg-black/80 border border-gray-700 hover:border-[#D4AF37]/40 text-sm font-medium rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-md hover:shadow-[#D4AF37]/10 flex items-center justify-center gap-2">
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSettings === 'business' && (
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <h2 className="text-xl font-bold">Business Information</h2>
                <div className="flex items-center gap-2 px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-sm font-medium rounded-full">
                  <i className="ri-verified-badge-fill"></i>
                  Ultra Verified
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Company Name</label>
                  <input 
                    type="text" 
                    defaultValue="TechVentures Pvt Ltd" 
                    className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Industry</label>
                    <select className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40">
                      <option>SaaS</option>
                      <option>Manufacturing</option>
                      <option>Healthcare</option>
                      <option>Retail</option>
                      <option>FinTech</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Annual Revenue</label>
                    <select className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40">
                      <option>₹1-10 Cr</option>
                      <option>₹10-100 Cr</option>
                      <option selected>₹100+ Cr</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Company Description</label>
                  <textarea 
                    rows={4}
                    defaultValue="Enterprise SaaS platform providing cloud-based solutions for business automation and analytics."
                    className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Founded Year</label>
                    <input 
                      type="text" 
                      defaultValue="2018" 
                      className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Team Size</label>
                    <input 
                      type="text" 
                      defaultValue="120 employees" 
                      className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Website</label>
                  <input 
                    type="url" 
                    defaultValue="https://techventures.com" 
                    className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-4">
                  <button className="group relative px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
                    <span>Update Information</span>
                    <i className="ri-check-line group-hover:scale-110 transition-transform"></i>
                  </button>
                  <button className="group relative px-6 py-3 bg-black/60 hover:bg-black/80 border border-gray-700 hover:border-[#D4AF37]/40 text-sm font-medium rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-md hover:shadow-[#D4AF37]/10 flex items-center justify-center gap-2">
                    <span>Re-verify Business</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSettings === 'membership' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8">
                <h2 className="text-xl font-bold mb-6">Current Membership</h2>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-black/40 rounded-lg border border-[#D4AF37]/40">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-[#D4AF37]/10 flex-shrink-0">
                      <i className="ri-vip-crown-fill text-3xl text-[#D4AF37]"></i>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-[#D4AF37] mb-1">Chairman's Circle</div>
                      <div className="text-sm text-gray-400">Valid until December 31, 2025</div>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="text-2xl sm:text-3xl font-bold mb-1">₹50L</div>
                    <div className="text-sm text-gray-400">Annual</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-6">
                  <div className="p-4 bg-black/40 rounded-lg border border-gray-800">
                    <div className="text-sm text-gray-400 mb-1">Expert Calls</div>
                    <div className="text-xl font-bold">Unlimited</div>
                  </div>
                  <div className="p-4 bg-black/40 rounded-lg border border-gray-800">
                    <div className="text-sm text-gray-400 mb-1">Introductions</div>
                    <div className="text-xl font-bold">Unlimited</div>
                  </div>
                  <div className="p-4 bg-black/40 rounded-lg border border-gray-800">
                    <div className="text-sm text-gray-400 mb-1">Board Meetings</div>
                    <div className="text-xl font-bold">Priority</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8">
                <h2 className="text-xl font-bold mb-6">Other Membership Tiers</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {[
                    { name: 'Premium', price: '₹1.5L', features: ['4 introductions/month', '2 expert calls/month', 'Board meetings', 'Verified badge'] },
                    { name: 'Royal', price: '₹4.5L', features: ['8 expert calls/month', 'Priority visibility', 'Unlimited board meetings', 'Elite badge'] }
                  ].map((tier, idx) => (
                    <div key={idx} className="p-6 bg-black/40 rounded-lg border border-gray-800">
                      <div className="font-bold text-lg mb-2">{tier.name}</div>
                      <div className="text-2xl font-bold text-[#D4AF37] mb-4">{tier.price}/year</div>
                      <ul className="space-y-2 mb-6">
                        {tier.features.map((feature, fidx) => (
                          <li key={fidx} className="flex items-center gap-2 text-sm text-gray-400">
                            <i className="ri-check-line text-green-400"></i>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <button className="group relative w-full py-3 bg-black/60 hover:bg-black/80 border border-gray-700 hover:border-[#D4AF37]/40 text-sm font-medium rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-md hover:shadow-[#D4AF37]/10 flex items-center justify-center gap-2">
                        <span>View Details</span>
                        <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSettings === 'privacy' && (
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8">
              <h2 className="text-xl font-bold mb-6">Privacy & Security</h2>
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-black/40 rounded-lg border border-gray-800">
                  <div className="flex-1">
                    <div className="font-medium mb-1">Profile Visibility</div>
                    <div className="text-sm text-gray-400">Control who can see your profile</div>
                  </div>
                  <select className="w-full sm:w-auto px-4 py-2 bg-black/60 border border-gray-700 rounded-md text-sm focus:outline-none focus:border-[#D4AF37]/40">
                    <option>All Members</option>
                    <option>Same Tier Only</option>
                    <option>Private</option>
                  </select>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-black/40 rounded-lg border border-gray-800">
                  <div className="flex-1">
                    <div className="font-medium mb-1">Business Information</div>
                    <div className="text-sm text-gray-400">Show revenue and company details</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D4AF37]"></div>
                  </label>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-black/40 rounded-lg border border-gray-800">
                  <div className="flex-1">
                    <div className="font-medium mb-1">Deal Room Activity</div>
                    <div className="text-sm text-gray-400">Show your posted deals publicly</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D4AF37]"></div>
                  </label>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-black/40 rounded-lg border border-gray-800">
                  <div className="flex-1">
                    <div className="font-medium mb-1">Two-Factor Authentication</div>
                    <div className="text-sm text-gray-400">Add extra security to your account</div>
                  </div>
                  <button className="group relative w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
                    <span>Enable</span>
                    <i className="ri-shield-check-line group-hover:scale-110 transition-transform"></i>
                  </button>
                </div>

                <div className="pt-4">
                  <button className="group relative px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
                    <span>Save Privacy Settings</span>
                    <i className="ri-check-line group-hover:scale-110 transition-transform"></i>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSettings === 'notifications' && (
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8">
              <h2 className="text-xl font-bold mb-6">Notification Preferences</h2>
              <div className="space-y-6">
                {[
                  { title: 'Deal Room Updates', desc: 'New deals matching your interests', checked: true },
                  { title: 'Board Meeting Invites', desc: 'Upcoming meetings and reminders', checked: true },
                  { title: 'Network Activity', desc: 'Connection requests and messages', checked: true },
                  { title: 'Expert Call Reminders', desc: 'Scheduled call notifications', checked: true },
                  { title: 'Event Announcements', desc: 'New elite experiences and summits', checked: true },
                  { title: 'Weekly Digest', desc: 'Summary of platform activity', checked: false }
                ].map((notif, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-black/40 rounded-lg border border-gray-800">
                    <div className="flex-1">
                      <div className="font-medium mb-1">{notif.title}</div>
                      <div className="text-sm text-gray-400">{notif.desc}</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                      <input type="checkbox" className="sr-only peer" defaultChecked={notif.checked} />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D4AF37]"></div>
                    </label>
                  </div>
                ))}
                <div className="pt-4">
                  <button className="group relative px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
                    <span>Save Preferences</span>
                    <i className="ri-check-line group-hover:scale-110 transition-transform"></i>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSettings === 'billing' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8">
                <h2 className="text-xl font-bold mb-6">Payment Method</h2>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-black/40 rounded-lg border border-gray-800">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-500/10 flex-shrink-0">
                      <i className="ri-bank-card-line text-2xl text-blue-400"></i>
                    </div>
                    <div>
                      <div className="font-medium mb-1">•••• •••• •••• 4532</div>
                      <div className="text-sm text-gray-400">Expires 12/26</div>
                    </div>
                  </div>
                  <button className="group relative w-full sm:w-auto px-4 py-2 bg-black/60 hover:bg-black/80 border border-gray-700 hover:border-[#D4AF37]/40 text-sm font-medium rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-md hover:shadow-[#D4AF37]/10 flex items-center justify-center gap-2">
                    <span>Update Card</span>
                    <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8">
                <h2 className="text-xl font-bold mb-6">Billing History</h2>
                <div className="space-y-4">
                  {[
                    { date: 'Jan 1, 2025', amount: '₹50,00,000', status: 'Paid', invoice: 'INV-2025-001' },
                    { date: 'Jan 1, 2024', amount: '₹50,00,000', status: 'Paid', invoice: 'INV-2024-001' }
                  ].map((bill, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-black/40 rounded-lg border border-gray-800">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-500/10 flex-shrink-0">
                          <i className="ri-check-line text-xl text-green-400"></i>
                        </div>
                        <div>
                          <div className="font-medium mb-1">{bill.invoice}</div>
                          <div className="text-sm text-gray-400">{bill.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 w-full sm:w-auto">
                        <div className="text-left sm:text-right flex-1 sm:flex-initial">
                          <div className="font-bold">{bill.amount}</div>
                          <div className="text-xs text-green-400">{bill.status}</div>
                        </div>
                        <button className="group relative px-4 py-2 bg-black/60 hover:bg-black/80 border border-gray-700 hover:border-[#D4AF37]/40 text-sm font-medium rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-md hover:shadow-[#D4AF37]/10 flex items-center justify-center gap-2">
                          <span>Download</span>
                          <i className="ri-download-line group-hover:scale-110 transition-transform"></i>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

