import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { FiCheckSquare, FiSend } from 'react-icons/fi';

const ReferralCard = ({ referral, onRequest }) => {
  return (
    <Card hoverable title={referral.company} subtitle={`Posted by ${referral.referrer} (${referral.role})`}>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <img src={referral.logo} alt={referral.company} className="h-10 w-10 rounded-lg object-cover" />
          <div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">Eligible Roles</h4>
            <p className="text-[10px] text-slate-550 dark:text-slate-400">{referral.positions}</p>
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 p-3.5 text-xs text-slate-650 dark:bg-slate-850/50 dark:text-slate-400 border border-slate-100 dark:border-slate-800/40">
          <h5 className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 mb-1"><FiCheckSquare size={13} /> Prerequisites:</h5>
          <p className="text-[11px] leading-relaxed italic">"{referral.requirements}"</p>
        </div>

        <Button
          variant="primary"
          className="w-full"
          size="sm"
          onClick={() => onRequest && onRequest(referral)}
        >
          <FiSend size={13} /> Request Referral
        </Button>
      </div>
    </Card>
  );
};

export default ReferralCard;
