import heroArt from '../assets/hero.png';

export default function EditorialObject({ className = '' }) {
  return (
    <div className={`object-stage ${className}`} aria-hidden="true">
      <div className="paper-object">
        <div className="paper-object__plate" />
        <img src={heroArt} alt="" className="paper-object__art" />
        <span className="paper-object__edge" />
      </div>
    </div>
  );
}
