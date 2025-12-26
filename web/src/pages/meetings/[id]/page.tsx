import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../../../components/Layout';
import { useState } from 'react';

export default function MeetingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isRegistered, setIsRegistered] = useState(false);

  // Mock meeting data
  const meeting = {
    id: id as string,
    type: 'Roundtable',
    title: 'Scale-Up Strategy Discussion',
    description: 'Join an intimate discussion with 10 select founders to discuss scaling challenges, operational excellence, and growth strategies. This session is designed for founders who are actively scaling their businesses and facing real challenges.\n\nWe will cover topics including team building, fundraising strategies, market expansion, and operational efficiency.',
    date: 'Dec 28, 2025',
    time: '6:00 PM IST',
    duration: '90 minutes',
    capacity: 10,
    registered: 7,
    host: {
      name: 'Priya Mehta',
      title: 'Founder & CEO, TechScale',
      bio: '15+ years in scaling tech companies. Built and exited 2 companies.',
    },
    agenda: [
      { time: '6:00 PM', item: 'Welcome & Introductions' },
      { time: '6:15 PM', item: 'Scaling Challenges Discussion' },
      { time: '6:45 PM', item: 'Case Study Presentation' },
      { time: '7:15 PM', item: 'Q&A and Networking' },
      { time: '7:30 PM', item: 'Closing Remarks' },
    ],
    attendees: [
      'Amit Sharma - EdTech Founder',
      'Vikram Singh - QSR Chain Owner',
      'Rajesh Kumar - Healthcare Tech',
      '+4 other verified founders',
    ],
  };

  const spotsLeft = meeting.capacity - meeting.registered;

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
          <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer">
            <i className="ri-share-line text-xl"></i>
          </button>
        </div>

        {/* Meeting Header */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-medium rounded-full mb-4">
            <i className="ri-team-line"></i>
            <span>{meeting.type}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-6">{meeting.title}</h1>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-black/40 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <i className="ri-calendar-line text-[#D4AF37]"></i>
                <span className="text-xs text-gray-400">Date</span>
              </div>
              <div className="font-bold">{meeting.date}</div>
            </div>
            <div className="bg-black/40 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <i className="ri-time-line text-[#D4AF37]"></i>
                <span className="text-xs text-gray-400">Time</span>
              </div>
              <div className="font-bold">{meeting.time}</div>
            </div>
            <div className="bg-black/40 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <i className="ri-hourglass-line text-[#D4AF37]"></i>
                <span className="text-xs text-gray-400">Duration</span>
              </div>
              <div className="font-bold">{meeting.duration}</div>
            </div>
            <div className="bg-black/40 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <i className="ri-group-line text-[#D4AF37]"></i>
                <span className="text-xs text-gray-400">Spots Left</span>
              </div>
              <div className="font-bold">{spotsLeft} of {meeting.capacity}</div>
            </div>
          </div>
        </div>

        {/* Host Info */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
          <h2 className="text-lg font-bold mb-4">Hosted By</h2>
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] flex items-center justify-center text-xl font-bold flex-shrink-0">
              {meeting.host.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1">
              <div className="font-bold text-lg mb-1">{meeting.host.name}</div>
              <div className="text-sm text-gray-400 mb-2">{meeting.host.title}</div>
              <p className="text-sm text-gray-300">{meeting.host.bio}</p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
          <h2 className="text-lg font-bold mb-4">About This Session</h2>
          <p className="text-gray-300 leading-relaxed whitespace-pre-line">{meeting.description}</p>
        </div>

        {/* Agenda */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
          <h2 className="text-lg font-bold mb-4">Agenda</h2>
          <div className="space-y-4">
            {meeting.agenda.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex items-center gap-2 text-[#D4AF37] font-bold text-sm flex-shrink-0">
                  <i className="ri-time-line"></i>
                  <span>{item.time}</span>
                </div>
                <div className="text-gray-300">{item.item}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Attendees */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Who's Attending</h2>
            <div className="px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-sm font-bold rounded-full">
              {meeting.registered}
            </div>
          </div>
          <div className="space-y-3">
            {meeting.attendees.map((attendee, index) => (
              <div key={index} className="flex items-center gap-3">
                <i className="ri-checkbox-circle-fill text-green-400"></i>
                <span className="text-gray-300">{attendee}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        {!isRegistered ? (
          <div className="mb-6 sm:mb-8">
            <button
              onClick={() => setIsRegistered(true)}
              disabled={spotsLeft === 0}
              className="w-full px-6 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black text-base font-semibold rounded-lg transition-all duration-300 cursor-pointer shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i className="ri-check-line"></i>
              <span>Register Now ({spotsLeft} spots left)</span>
            </button>
          </div>
        ) : (
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 mb-6 sm:mb-8 text-center">
            <i className="ri-checkbox-circle-fill text-green-400 text-5xl mb-4"></i>
            <h3 className="text-2xl font-bold text-green-400 mb-2">You're Registered!</h3>
            <p className="text-gray-400 mb-6">
              Meeting link will be sent 30 minutes before the session
            </p>
            <button className="px-6 py-3 bg-black/60 hover:bg-black/80 border border-[#D4AF37]/40 hover:border-[#D4AF37]/60 text-base font-medium rounded-lg transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 mx-auto">
              <i className="ri-calendar-line"></i>
              <span>Add to Calendar</span>
            </button>
          </div>
        )}

        {/* Info */}
        <div className="bg-black/40 border border-gray-800 rounded-lg p-4 flex items-start gap-3">
          <i className="ri-shield-check-line text-[#D4AF37] text-xl flex-shrink-0 mt-0.5"></i>
          <p className="text-sm text-gray-400">
            All meetings are confidential. What's discussed stays in the room. NDA applies.
          </p>
        </div>
      </div>
    </Layout>
  );
}

