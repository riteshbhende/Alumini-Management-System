import React, { useState } from 'react';
import JobCard from '../components/jobs/JobCard';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

const mockJobs = [
  { id: 1, title: 'Software Engineer - Backend', company: 'Stripe', loc: 'San Francisco, CA (Hybrid)', type: 'Full-Time', salary: '$140k - $180k', desc: 'Build scalable payment systems API endpoints. Experience with Ruby, Go, or Java is preferred.', logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=80&q=80' },
  { id: 2, title: 'Frontend Developer (React)', company: 'Vercel', loc: 'Remote (US/Canada)', type: 'Full-Time', salary: '$120k - $150k', desc: 'Craft exceptional user experiences. Deep knowledge of React, Next.js, and CSS compiler pipelines.', logo: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=80&q=80' },
  { id: 3, title: 'Data Scientist', company: 'Snowflake', loc: 'Seattle, WA (On-site)', type: 'Full-Time', salary: '$160k - $200k', desc: 'Optimize telemetry processing pipelines. Experience with Python, SQL, and PyTorch is desired.', logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=80&q=80' },
];

const Jobs = () => {
  const [query, setQuery] = useState('');

  const handleApply = (job) => {
    toast.success(`Application sent for ${job.title} at ${job.company}`);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header and Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Career Opportunities</h1>
          <p className="text-xs text-slate-550 dark:text-slate-400 mt-0.5">Explore exclusive jobs posted by university alumni</p>
        </div>
        <div className="flex items-center gap-3">
          <Input
            id="job-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search roles, skills, or companies..."
            className="w-64"
          />
          <Button variant="primary">Search</Button>
        </div>
      </div>

      {/* Grid of Listings */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {mockJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            onApply={handleApply}
          />
        ))}
      </div>
    </div>
  );
};

export default Jobs;
