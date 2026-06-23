import React from 'react';

const Input = React.forwardRef(({
  label,
  type = 'text',
  error,
  placeholder,
  className = '',
  id,
  ...props
}, ref) => {
  return (
    <div className="w-full space-y-1.5 text-left">
      {label && (
        <label htmlFor={id} className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        ref={ref}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 ${
          error
            ? 'border-red-350 focus:border-red-500 focus:ring-red-500/20 dark:border-red-900/50'
            : 'border-slate-200 hover:border-slate-300 focus:border-brand-500 focus:ring-brand-500/20 dark:border-slate-850 dark:hover:border-slate-700'
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="text-xs font-medium text-red-500 animate-fade-in">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
