import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { FiCalendar, FiClock, FiVideo, FiUser } from 'react-icons/fi';

const EventCard = ({ event, onRSVP }) => {
  return (
    <Card hoverable className="overflow-hidden flex flex-col justify-between p-0">
      <img src={event.img} alt={event.title} className="h-44 w-full object-cover animate-fade-in" />
      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-800 dark:text-white">{event.title}</h3>
          <p className="text-xs font-semibold text-brand-600 dark:text-brand-450 mt-1 flex items-center gap-1.5"><FiUser size={13} /> {event.presenter}</p>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{event.desc}</p>

        <div className="flex flex-wrap gap-y-2 gap-x-4 border-t border-slate-150 dark:border-slate-850 pt-3 text-[11px] text-slate-550">
          <span className="flex items-center gap-1.5"><FiCalendar size={13} /> {event.date}</span>
          <span className="flex items-center gap-1.5"><FiClock size={13} /> {event.time}</span>
          <span className="flex items-center gap-1.5"><FiVideo size={13} /> {event.type}</span>
        </div>

        <Button
          variant="primary"
          className="w-full"
          size="sm"
          onClick={() => onRSVP && onRSVP(event)}
        >
          RSVP for Event
        </Button>
      </div>
    </Card>
  );
};

export default EventCard;
