import logoImg from '../assets/logo-fayed.png';

const sizes = {
  small: 'h-8 w-auto',
  default: 'h-10 sm:h-11 w-auto',
  large: 'h-14 sm:h-16 w-auto',
};

export default function Logo({
  onClick,
  size = 'default',
  variant = 'default',
  className = '',
  imgClassName = '',
}) {
  const isDarkBg = variant === 'dark' || variant === 'invert';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex min-h-11 items-center bg-transparent p-0 text-left ${className}`}
      aria-label="Fayed Yamani, Beranda"
    >
      <img
        src={logoImg}
        alt="Logo Fayed Yamani"
        className={`${sizes[size] || sizes.default} w-auto object-contain transition-opacity duration-300 group-hover:opacity-75 ${
          isDarkBg ? 'invert' : ''
        } ${imgClassName}`}
        loading="eager"
      />
      <span className="sr-only">Fayed Yamani</span>
    </button>
  );
}
