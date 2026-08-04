import { useId } from 'react';

/**
 * Input / textarea with a floating label that lifts on focus or when filled.
 * The label is a real <label>, so it stays announced by screen readers.
 */
export default function FloatingField({
  label,
  name,
  type = 'text',
  as = 'input',
  value,
  onChange,
  error,
  required = false,
  rows = 5,
  autoComplete,
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const Tag = as;

  const shared = {
    id,
    name,
    value,
    onChange,
    required,
    autoComplete,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? errorId : undefined,
    placeholder: ' ', // enables the :placeholder-shown float trick
    className: [
      'peer w-full rounded-2xl border bg-white/[0.03] px-5 pt-7 pb-2.5 text-[0.95rem] text-white',
      'outline-none transition-all duration-300 placeholder:text-transparent',
      'hover:bg-white/[0.05] focus:bg-white/[0.06]',
      error
        ? 'border-rose-400/60 focus:border-rose-400'
        : 'border-white/[0.08] focus:border-accent/70 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.12)]',
      as === 'textarea' ? 'resize-none' : '',
    ].join(' '),
  };

  return (
    <div className="relative">
      {as === 'textarea' ? (
        <Tag {...shared} rows={rows} />
      ) : (
        <Tag {...shared} type={type} />
      )}

      <label
        htmlFor={id}
        className="pointer-events-none absolute top-2.5 left-5 origin-left text-xs text-muted
                   transition-all duration-300
                   peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-[0.95rem]
                   peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-accent"
      >
        {label}
        {required && <span className="ml-0.5 text-accent-2">*</span>}
      </label>

      {error && (
        <p id={errorId} role="alert" className="mt-2 pl-1 text-xs text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}
