import React from 'react';
import ReferralCard from '../components/referrals/ReferralCard';
import toast from 'react-hot-toast';

const mockReferrals = [
  { id: 1, company: 'Microsoft', referrer: 'Rohan Deshmukh', role: 'Partner Director', positions: 'All Technical Roles (L61 - L67)', requirements: 'Resume + GitHub link. Must have strong algorithm core foundations.', logo: 'https://images.unsplash.com/photo-1625014020903-e329f586c990?auto=format&fit=crop&w=80&q=80' },
  { id: 2, company: 'Meta', referrer: 'Priya Patel', role: 'Staff Product Manager', positions: 'Product Management Interns & Full-Time', requirements: 'PM portfolios, previous product internship proof required.', logo: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=80&q=80' },
  { id: 3, company: 'Uber', referrer: 'Amit Verma', role: 'Senior Security Architect', positions: 'Security Engineering & Infrastructure Dev', requirements: 'Previous security vulnerability bounty program records are a huge plus.', logo: 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=80&q=80' },
];

const Referrals = () => {
  const handleRequestReferral = (ref) => {
    toast.success(`Referral request dispatched to ${ref.referrer} at ${ref.company} successfully!`);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Referral Board</h1>
        <p className="text-xs text-slate-555 dark:text-slate-400 mt-0.5">Connect with alumni willing to refer candidates inside top firms</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {mockReferrals.map((ref) => (
          <ReferralCard
            key={ref.id}
            referral={ref}
            onRequest={handleRequestReferral}
          />
        ))}
      </div>
    </div>
  );
};

export default Referrals;
