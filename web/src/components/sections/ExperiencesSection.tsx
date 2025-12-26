export default function ExperiencesSection() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-6 sm:mb-8 animate-fade-in-up delay-100">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Elite Experiences</h1>
        <p className="text-gray-400 text-sm">Exclusive events for verified members</p>
      </div>

      {/* Upcoming Summit */}
      <div className="mb-8 sm:mb-12 bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg overflow-hidden animate-fade-in-up delay-100">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative h-64 sm:h-80 lg:h-96 w-full">
            <img 
              src="https://readdy.ai/api/search-image?query=luxury%20business%20summit%20in%20dubai%20with%20modern%20skyscrapers%20and%20elegant%20conference%20hall%20setup%20featuring%20sophisticated%20lighting%20and%20premium%20seating%20arrangements%20with%20golden%20accents%20and%20professional%20atmosphere%20showcasing%20high-end%20business%20networking%20environment&width=800&height=600&seq=exp1&orientation=landscape" 
              alt="Dubai Summit" 
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
          </div>
          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <div className="inline-block px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-medium rounded-full mb-4 w-fit">
              FLAGSHIP EVENT
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">InnerCircle Global Summit 2025</h2>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-gray-300 text-sm sm:text-base">
                <i className="ri-map-pin-line text-[#D4AF37] flex-shrink-0"></i>
                <span>Burj Khalifa, Dubai, UAE</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 text-sm sm:text-base">
                <i className="ri-calendar-line text-[#D4AF37] flex-shrink-0"></i>
                <span>October 15-17, 2025</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 text-sm sm:text-base">
                <i className="ri-group-line text-[#D4AF37] flex-shrink-0"></i>
                <span>Limited to 200 verified founders</span>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed text-sm sm:text-base">
              Three days of high-level networking, strategic partnerships, and exclusive deal-making opportunities. Connect with UHNIs, international investors, and proven operators in a luxury setting.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button className="group relative px-6 sm:px-8 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
                <span>Reserve Your Spot</span>
                <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
              </button>
              <button className="group relative px-6 sm:px-8 py-3 bg-black/60 hover:bg-black/80 border border-[#D4AF37]/40 hover:border-[#D4AF37]/60 text-sm font-medium rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-md hover:shadow-[#D4AF37]/20 flex items-center justify-center gap-2">
                <span>View Agenda</span>
                <i className="ri-file-list-line group-hover:scale-110 transition-transform"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-xl font-bold mb-4 sm:mb-6">Upcoming Events</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[
            {
              title: 'Private Dinner: Mumbai',
              date: 'April 5, 2025',
              location: 'The Taj Mahal Palace',
              seats: '12/20',
              image: 'https://readdy.ai/api/search-image?query=elegant%20private%20dining%20room%20in%20luxury%20five%20star%20hotel%20with%20sophisticated%20table%20setting%20featuring%20crystal%20glassware%20and%20golden%20accents%20with%20ambient%20lighting%20and%20premium%20decor%20creating%20exclusive%20business%20atmosphere&width=600&height=400&seq=exp2&orientation=landscape',
              tier: 'Royal & Chairman'
            },
            {
              title: 'Singapore Networking Retreat',
              date: 'May 20-22, 2025',
              location: 'Marina Bay Sands',
              seats: '45/60',
              image: 'https://readdy.ai/api/search-image?query=modern%20luxury%20business%20retreat%20venue%20in%20singapore%20with%20panoramic%20city%20views%20featuring%20contemporary%20meeting%20spaces%20and%20elegant%20networking%20areas%20with%20sophisticated%20design%20and%20premium%20amenities&width=600&height=400&seq=exp3&orientation=landscape',
              tier: 'All Tiers'
            },
            {
              title: 'Investor Roundtable: Bangalore',
              date: 'June 8, 2025',
              location: 'ITC Gardenia',
              seats: '8/15',
              image: 'https://readdy.ai/api/search-image?query=exclusive%20boardroom%20meeting%20space%20with%20round%20table%20setup%20in%20luxury%20hotel%20featuring%20professional%20lighting%20and%20sophisticated%20interior%20design%20with%20modern%20technology%20and%20premium%20furnishings&width=600&height=400&seq=exp4&orientation=landscape',
              tier: 'Chairman Only'
            }
          ].map((event, idx) => {
            const delays = ['delay-200', 'delay-300', 'delay-400'];
            return (
            <div key={idx} className={`bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg overflow-hidden hover:border-[#D4AF37]/60 transition-all cursor-pointer animate-fade-in-down ${delays[idx] || 'delay-200'}`}>
              <div className="relative h-48 w-full">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-black/80 backdrop-blur-sm text-[#D4AF37] text-xs font-medium rounded-full">
                    {event.tier}
                  </span>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="font-bold text-base sm:text-lg mb-3">{event.title}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400">
                    <i className="ri-calendar-line flex-shrink-0"></i>
                    <span className="truncate">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400">
                    <i className="ri-map-pin-line flex-shrink-0"></i>
                    <span className="truncate">{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400">
                    <i className="ri-group-line flex-shrink-0"></i>
                    <span>{event.seats} seats filled</span>
                  </div>
                </div>
                <button className="group relative w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
                  <span>Register Now</span>
                  <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                </button>
              </div>
            </div>
            );
          })}
        </div>
      </div>

      {/* Past Events Gallery */}
      <div>
        <h2 className="text-xl font-bold mb-4 sm:mb-6">Past Events</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { title: 'Dubai Summit 2024', attendees: '180', image: 'https://readdy.ai/api/search-image?query=professional%20business%20conference%20in%20dubai%20with%20large%20audience%20in%20luxury%20venue%20featuring%20stage%20presentation%20and%20sophisticated%20lighting%20with%20modern%20architecture%20and%20premium%20seating%20arrangement&width=500&height=400&seq=exp5&orientation=landscape' },
            { title: 'Mumbai Private Dinner', attendees: '25', image: 'https://readdy.ai/api/search-image?query=intimate%20business%20dinner%20gathering%20in%20luxury%20restaurant%20with%20elegant%20table%20setting%20and%20sophisticated%20ambiance%20featuring%20professional%20networking%20atmosphere%20and%20premium%20dining%20experience&width=500&height=400&seq=exp6&orientation=landscape' },
            { title: 'Singapore Retreat 2024', attendees: '65', image: 'https://readdy.ai/api/search-image?query=business%20networking%20retreat%20in%20singapore%20with%20modern%20venue%20and%20city%20skyline%20views%20featuring%20professional%20gathering%20and%20sophisticated%20event%20setup%20with%20contemporary%20design&width=500&height=400&seq=exp7&orientation=landscape' },
            { title: 'Bangalore Investor Meet', attendees: '40', image: 'https://readdy.ai/api/search-image?query=professional%20investor%20meeting%20in%20modern%20conference%20room%20with%20business%20presentations%20and%20networking%20featuring%20sophisticated%20setup%20and%20premium%20venue%20atmosphere&width=500&height=400&seq=exp8&orientation=landscape' }
          ].map((past, idx) => {
            const delays = ['delay-400', 'delay-450', 'delay-500', 'delay-550'];
            return (
            <div key={idx} className={`bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg overflow-hidden hover:border-[#D4AF37]/60 transition-all cursor-pointer animate-fade-in-up ${delays[idx] || 'delay-400'}`}>
              <div className="relative h-48 w-full">
                <img 
                  src={past.image} 
                  alt={past.title} 
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="font-bold mb-1 text-sm sm:text-base">{past.title}</div>
                  <div className="text-xs text-gray-400">{past.attendees} attendees</div>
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

