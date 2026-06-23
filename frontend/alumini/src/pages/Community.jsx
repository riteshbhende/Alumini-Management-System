import React, { useState } from 'react';
import PostCard from '../components/community/PostCard';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

const mockPosts = [
  { id: 1, title: 'How I cracked the Stripe Backend Interview (SOP)', author: 'Siddharth Roy', role: 'Google SWE', tag: 'Placement Prep', likes: 42, comments: 8, content: "Sharing my preparation blueprint including Leetcode topics, system design books, and my experience facing Stripe's integration tests round.", img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=80' },
  { id: 2, title: 'Referral matches for Microsoft Summer Internships 2027', author: 'Priya Patel', role: 'Staff PM at Microsoft', tag: 'Referrals', likes: 28, comments: 14, content: 'Hey everyone, I can refer candidates for the PM internship roles. Please check the prerequisites on the Referral Board before asking.' },
];

const Community = () => {
  const [filter, setFilter] = useState('All');

  const handleLike = (post) => {
    toast.success(`Liked post: ${post.title}`);
  };

  const handleComment = (post) => {
    toast.success(`Opening comment thread for ${post.title}`);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Community Forums</h1>
          <p className="text-xs text-slate-555 dark:text-slate-400 mt-0.5">Engage in discussions, share guides, and network</p>
        </div>
        <Button variant="primary" onClick={() => toast.success('Open create post editor')}>Create Post</Button>
      </div>

      {/* Categories Selector */}
      <div className="flex flex-wrap gap-2">
        {['All', 'Placement Prep', 'Referrals', 'Campus News'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
              filter === cat
                ? 'bg-brand-600 text-white shadow-md shadow-brand-500/10'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-850 dark:text-slate-350 dark:hover:bg-slate-850'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {mockPosts
          .filter((post) => filter === 'All' || post.tag === filter)
          .map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={handleLike}
              onComment={handleComment}
            />
          ))}
      </div>
    </div>
  );
};

export default Community;
