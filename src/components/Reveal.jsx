import { useEffect, useRef, useState } from 'react';

/**
 * Wraps children in an element that fades/slides into view the first time
 * it scrolls into the viewport. Pass `direction="left"` or `"right"` for a
 * horizontal slide instead of the default fade-up, and `delay` (ms) to
 * stagger a group of items.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  direction = 'up',
  className = '',
  style = {},
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If the browser can't do IntersectionObserver for some reason, just show it.
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const directionClass = direction === 'left' ? ' reveal-left' : direction === 'right' ? ' reveal-right' : '';

  return (
    <Tag
      ref={ref}
      className={`reveal${directionClass}${visible ? ' reveal-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
