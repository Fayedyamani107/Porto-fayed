export default function AssetSlot({ slot, label, className = '', children, showBadge = true }) {
  return (
    <div data-asset-slot={slot} className={`asset-slot ${className}`}>
      {showBadge && <span className="slot-badge">Asset slot · {label}</span>}
      {children}
    </div>
  );
}
