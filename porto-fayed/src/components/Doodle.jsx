const paths = {
  star: (
    <path d="M12 2c.7 5.9 3.4 8.6 9.3 9.4-5.9.8-8.6 3.5-9.3 9.4-.7-5.9-3.4-8.6-9.3-9.4C8.6 10.6 11.3 7.9 12 2Z" />
  ),
  bolt: <path d="M13.5 2 5 13h5.5L9.8 22 19 9.8h-5.6L13.5 2Z" />,
  arrow: <path d="M4 18c5.8-1.4 9.6-5.2 12-12M11 7h5v5" />,
  scribble: <path d="M3 15c4-7 7-9 9-5s4 6 9-2M4 20c5-5 9-6 16-2" />,
  bubble: <path d="M5 4h14a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-7l-5 4v-4H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z" />,
  spark: <path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18" />,
};

export default function Doodle({ name = 'star', className = '', color = 'lime', size = 44, title }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      className={`doodle doodle-${color} ${className}`}
      fill={name === 'star' || name === 'bolt' ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {title && <title>{title}</title>}
      {paths[name] ?? paths.star}
    </svg>
  );
}
