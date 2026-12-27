import clsx from 'clsx';

/** Shows the uploaded photo, or the person's initials when there is none. Size comes from className. */
export default function UserAvatar({ src, name, className }) {
  if (src) {
    return <img src={src} alt={name} className={clsx('rounded-full object-cover', className)} />;
  }

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <svg
      viewBox="0 0 40 40"
      role="img"
      aria-label={name}
      className={clsx(
        'shrink-0 rounded-full bg-[#dbe1ff] fill-[#2563eb] dark:bg-blue-500/10 dark:fill-blue-400',
        className,
      )}
    >
      <text x="20" y="20" dy="0.36em" textAnchor="middle" fontSize="14" fontWeight="700" stroke="none">
        {initials}
      </text>
    </svg>
  );
}
