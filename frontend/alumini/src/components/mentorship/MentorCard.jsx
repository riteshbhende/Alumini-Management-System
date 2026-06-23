import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { FiMessageCircle, FiCalendar, FiBriefcase } from 'react-icons/fi';

const MentorCard = ({ mentor, onRequestSession, onChat }) => {
  return (
    <Card hoverable className="flex flex-col justify-between">
      <div className="flex flex-col items-center text-center">
        <img src={mentor.img} alt={mentor.name} className="h-20 w-20 rounded-2xl border-2 border-brand-100 dark:border-slate-850 object-cover shadow-xs" />
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-3">{mentor.name}</h3>
        <p className="text-xs text-slate-550 dark:text-slate-400 font-semibold flex items-center gap-1 mt-0.5 justify-center">
          <FiBriefcase size={12} className="text-brand-500" /> {mentor.role} at {mentor.company}
        </p>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
          {mentor.bio}
        </p>
      </div>

      <div className="mt-5 border-t border-slate-100 dark:border-slate-850 pt-4 space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-550">
          <span className="font-medium flex items-center gap-1.5"><FiCalendar size={13} /> Slots:</span>
          <span className="font-semibold text-slate-700 dark:text-slate-350">{mentor.available}</span>
        </div>
        <div className="flex gap-2">
          <Button
            variant="primary"
            className="flex-1 animate-pulse-slow"
            size="sm"
            onClick={() => onRequestSession && onRequestSession(mentor)}
          >
            Request Session
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onChat && onChat(mentor)}
          >
            <FiMessageCircle size={15} />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default MentorCard;
