import React from 'react';
import EventCard from '../components/events/EventCard';
import toast from 'react-hot-toast';

const mockEvents = [
  { id: 1, title: 'Vercel Next.js 15 Masterclass', presenter: 'Neha Sharma (Product Lead at Stripe)', date: 'June 25, 2026', time: '6:00 PM - 7:30 PM', type: 'Virtual Session', desc: 'Dive into advanced concepts of server actions, streaming, and deployment speedups with next-generation React frameworks.', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=400&q=80' },
  { id: 2, title: 'Seattle Alumni Networking Dinner', presenter: 'Rohan Deshmukh (Microsoft Director)', date: 'July 12, 2026', time: '7:00 PM - 9:30 PM', type: 'On-site Gathering', desc: 'Meet university graduates located around the Seattle area. Engage in career networking over dinner.', img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=400&q=80' },
];

const Events = () => {
  const handleRSVP = (event) => {
    toast.success(`RSVP confirmed for: ${event.title}`);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Alumni Events Portal</h1>
        <p className="text-xs text-slate-555 dark:text-slate-400 mt-0.5">Participate in webinars, networking dinners, and mock interview setups</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {mockEvents.map((ev) => (
          <EventCard
            key={ev.id}
            event={ev}
            onRSVP={handleRSVP}
          />
        ))}
      </div>
    </div>
  );
};

export default Events;
