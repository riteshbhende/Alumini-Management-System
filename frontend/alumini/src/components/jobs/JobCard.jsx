import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { FiMapPin, FiDollarSign } from 'react-icons/fi';

const JobCard = ({ job, onApply }) => {
  return (
    <Card hoverable className="flex flex-col justify-between">
      <div className="flex gap-4">
        <img src={job.logo} alt={job.company} className="h-12 w-12 rounded-xl object-cover" />
        <div className="space-y-1 overflow-hidden">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">{job.title}</h3>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-550 dark:text-slate-400">
            <span className="font-semibold text-brand-600 dark:text-brand-450">{job.company}</span>
            <span className="flex items-center gap-1"><FiMapPin size={12} /> {job.loc}</span>
            <span className="flex items-center gap-1"><FiDollarSign size={12} /> {job.salary}</span>
          </div>
        </div>
      </div>
      
      <p className="text-xs text-slate-600 dark:text-slate-400 mt-4 leading-relaxed line-clamp-2">
        {job.desc}
      </p>

      <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-850 mt-4 pt-3.5">
        <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-2xs font-semibold text-slate-650 dark:bg-slate-800 dark:text-slate-450">
          {job.type}
        </span>
        <Button variant="primary" size="sm" onClick={() => onApply && onApply(job)}>
          Apply Now
        </Button>
      </div>
    </Card>
  );
};

export default JobCard;
