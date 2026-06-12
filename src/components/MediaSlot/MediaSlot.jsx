import './MediaSlot.css'

function MediaSlot({ label, kind = 'image', src, className = '', fit = 'cover', position = 'center' }) {
  return (
    <div className={`media-slot media-slot--${kind} ${className}`} aria-label={label}>
      {src && kind === 'video' && (
        <video className="media-slot__asset" src={src} autoPlay muted loop playsInline style={{ objectFit: fit, objectPosition: position }} />
      )}
      {src && kind !== 'video' && <img className="media-slot__asset" src={src} alt={label} style={{ objectFit: fit, objectPosition: position }} />}
      {!src && (
        <div className="media-slot__screen">
          <span>{kind === 'video' ? 'Video placeholder' : 'Image placeholder'}</span>
          <strong>{label}</strong>
        </div>
      )}
    </div>
  )
}

export default MediaSlot
