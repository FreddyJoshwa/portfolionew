import { forwardRef } from 'react';

/**
 * A single animated web-strand. Renders one <path> whose stroke is drawn
 * on/off via GSAP (strokeDasharray/strokeDashoffset) by the parent that
 * owns the timeline. Pass a ref to grab the <path> node directly.
 *
 * `d` is an SVG path string, e.g. an elastic-looking curve:
 *   `M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`
 */
const WebLine = forwardRef(function WebLine({ d, className = '', opacity = 1 }, ref) {
  return (
    <path ref={ref} d={d} className={className} style={{ opacity }} />
  );
});

export default WebLine;

/** Build a slightly-sagging web-strand path between two points. */
export function webPath(x1, y1, x2, y2, sag = 40) {
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2 + sag;
  return `M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`;
}
