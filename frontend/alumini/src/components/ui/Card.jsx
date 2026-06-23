import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
  children,
  title,
  subtitle,
  actions,
  hoverable = false,
  glass = false,
  className = '',
  ...props
}) => {
  const baseClass = `rounded-2xl border bg-white p-5 shadow-xs dark:bg-slate-900 ${
    glass ? 'glass-effect' : 'border-slate-200 dark:border-slate-850'
  } ${className}`;

  if (hoverable) {
    return (
      <motion.div
        whileHover={{ y: -4, boxShadow: '0 12px 20px -8px rgba(139, 92, 246, 0.12)' }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className={baseClass}
        {...props}
      >
        {(title || subtitle || actions) && (
          <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-850">
            <div>
              {title && <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h3>}
              {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
            </div>
            {actions && <div className="flex items-center">{actions}</div>}
          </div>
        )}
        {children}
      </motion.div>
    );
  }

  return (
    <div className={baseClass} {...props}>
      {(title || subtitle || actions) && (
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-850">
          <div>
            {title && <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          {actions && <div className="flex items-center">{actions}</div>}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;
