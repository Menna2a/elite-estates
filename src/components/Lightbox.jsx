import { useCallback, useEffect } from 'react';

export default function Lightbox({ images, index, alt, onClose, onChange }) {
  const prev = useCallback(() => onChange((index - 1 + images.length) % images.length), [index, images.length, onChange]);
  const next = useCallback(() => onChange((index + 1) % images.length), [index, images.length, onChange]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, prev, next]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${alt} gallery`} onClick={onClose}>
      <button type="button" className="lightbox-close" aria-label="Close gallery" onClick={onClose} autoFocus>
        <i className="fa-solid fa-xmark"></i>
      </button>
      <button
        type="button"
        className="lightbox-nav lightbox-prev"
        aria-label="Previous photo"
        onClick={(e) => { e.stopPropagation(); prev(); }}
      >
        <i className="fa-solid fa-chevron-left"></i>
      </button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img key={index} src={images[index]} alt={`${alt} photo ${index + 1}`} />
        <figcaption>{index + 1} / {images.length}</figcaption>
      </figure>
      <button
        type="button"
        className="lightbox-nav lightbox-next"
        aria-label="Next photo"
        onClick={(e) => { e.stopPropagation(); next(); }}
      >
        <i className="fa-solid fa-chevron-right"></i>
      </button>
    </div>
  );
}
