import React from 'react';
import MentorCard from '../components/mentorship/MentorCard';
import toast from 'react-hot-toast';

const mockMentors = [
  { id: 1, name: 'Siddharth Roy', company: 'Google', role: 'Staff Software Engineer', bio: 'Specialize in cloud architecture, distributed systems, and system design mock interview preparations.', available: 'Mon, Wed (4 PM - 6 PM)', img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80' },
  { id: 2, name: 'Neha Sharma', company: 'Stripe', role: 'Product Lead', bio: 'Guiding students entering tech product management paths. Helping with product teardowns and portfolios.', available: 'Thu, Fri (2 PM - 5 PM)', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
  { id: 3, name: 'Kabir Mehta', company: 'Goldman Sachs', role: 'Quant Analyst', bio: 'Passionate about mathematical modeling and investment analysis. Feel free to reach out for mock quant interviews.', available: 'Saturday (10 AM - 1 PM)', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
];

const Mentorship = () => {
  const handleRequestSession = (mentor) => {
    toast.success(`Mentorship request sent to ${mentor.name}`);
  };

  const handleChat = (mentor) => {
    toast.success(`Chatting initiated with ${mentor.name}`);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Alumni Mentorship</h1>
        <p className="text-xs text-slate-550 dark:text-slate-400 mt-0.5">Book 1-on-1 coaching blocks with verified alumni</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {mockMentors.map((mentor) => (
          <MentorCard
            key={mentor.id}
            mentor={mentor}
            onRequestSession={handleRequestSession}
            onChat={handleChat}
          />
        ))}
      </div>
    </div>
  );
};

export default Mentorship;
