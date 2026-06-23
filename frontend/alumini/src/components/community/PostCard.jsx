import React from 'react';
import Card from '../ui/Card';
import { FiMessageSquare, FiHeart, FiTag } from 'react-icons/fi';

const PostCard = ({ post, onLike, onComment }) => {
  return (
    <Card hoverable className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-brand-100 dark:bg-slate-800 flex items-center justify-center font-bold text-brand-700 dark:text-brand-300 text-xs">
            {post.author[0]}
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{post.author}</h4>
            <span className="text-[9px] text-slate-500 dark:text-slate-400">{post.role}</span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-650 dark:bg-brand-950/20 dark:text-brand-400">
          <FiTag size={10} /> {post.tag}
        </span>
      </div>

      <div>
        <h3 className="text-base font-bold text-slate-800 dark:text-white">{post.title}</h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
          {post.content}
        </p>
        {post.img && (
          <img src={post.img} alt={post.title} className="mt-4 max-h-60 w-full rounded-2xl object-cover border border-slate-200 dark:border-slate-850" />
        )}
      </div>

      <div className="flex gap-4 border-t border-slate-100 dark:border-slate-850 pt-3.5 text-xs text-slate-500">
        <button
          onClick={() => onLike && onLike(post)}
          className="flex items-center gap-1.5 hover:text-red-500 transition-colors cursor-pointer"
        >
          <FiHeart size={14} /> <span>{post.likes}</span>
        </button>
        <button
          onClick={() => onComment && onComment(post)}
          className="flex items-center gap-1.5 hover:text-brand-600 transition-colors cursor-pointer"
        >
          <FiMessageSquare size={14} /> <span>{post.comments}</span>
        </button>
      </div>
    </Card>
  );
};

export default PostCard;
