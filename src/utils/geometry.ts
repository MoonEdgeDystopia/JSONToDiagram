import { Figure, Edge } from '../types';

export interface Point {
  x: number;
  y: number;
}

export interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function getFigureCenter(figure: Figure): Point {
  return {
    x: figure.x + figure.width / 2,
    y: figure.y + figure.height / 2
  };
}

export function getIntersectionPoint(
  figure: Figure,
  target: Point
): Point {
  const center = getFigureCenter(figure);
  const dx = target.x - center.x;
  const dy = target.y - center.y;
  
  if (dx === 0 && dy === 0) return center;
  
  const halfWidth = figure.width / 2;
  const halfHeight = figure.height / 2;
  
  // Calculate intersection with rectangle edges
  const slope = dy / dx;
  
  let x, y;
  
  // Check intersection with vertical edges
  if (Math.abs(slope) < Math.abs(halfHeight / halfWidth)) {
    if (dx > 0) {
      x = center.x + halfWidth;
      y = center.y + slope * halfWidth;
    } else {
      x = center.x - halfWidth;
      y = center.y - slope * halfWidth;
    }
  } else {
    // Check intersection with horizontal edges
    if (dy > 0) {
      y = center.y + halfHeight;
      x = center.x + (halfHeight / slope);
    } else {
      y = center.y - halfHeight;
      x = center.x - (halfHeight / slope);
    }
  }
  
  // Clamp to figure bounds
  x = Math.max(figure.x, Math.min(figure.x + figure.width, x));
  y = Math.max(figure.y, Math.min(figure.y + figure.height, y));
  
  return { x, y };
}

export function generatePath(
  from: Point,
  to: Point,
  edgeType: Edge['type'],
  fromFigure?: Figure,
  toFigure?: Figure
): string {
  const start = fromFigure ? getIntersectionPoint(fromFigure, to) : from;
  const end = toFigure ? getIntersectionPoint(toFigure, from) : to;
  
  switch (edgeType) {
    case 'straight':
      return `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
    
    case 'curved':
      const midX = (start.x + end.x) / 2;
      const midY = (start.y + end.y) / 2;
      const controlX = midX + (end.y - start.y) * 0.2;
      const controlY = midY - (end.x - start.x) * 0.2;
      return `M ${start.x} ${start.y} Q ${controlX} ${controlY} ${end.x} ${end.y}`;
    
    case 'rectangular':
    case 'step':
      const midY2 = (start.y + end.y) / 2;
      return `M ${start.x} ${start.y} L ${start.x} ${midY2} L ${end.x} ${midY2} L ${end.x} ${end.y}`;
    
    default:
      return `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
  }
}

export function generateArrowPath(
  point: Point,
  angle: number,
  arrowType: Edge['startArrow'] | Edge['endArrow'],
  size: number = 10
): string | null {
  if (arrowType === 'none') return null;
  
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  
  if (arrowType === 'arrow') {
    const x1 = point.x - size * cos - size * 0.5 * sin;
    const y1 = point.y - size * sin + size * 0.5 * cos;
    const x2 = point.x - size * cos + size * 0.5 * sin;
    const y2 = point.y - size * sin - size * 0.5 * cos;
    return `M ${point.x} ${point.y} L ${x1} ${y1} L ${x2} ${y2} Z`;
  }
  
  if (arrowType === 'diamond') {
    const x2 = point.x - size * 1.5 * cos - size * 0.5 * sin;
    const y2 = point.y - size * 1.5 * sin + size * 0.5 * cos;
    const x3 = point.x - size * 2 * cos;
    const y3 = point.y - size * 2 * sin;
    const x4 = point.x - size * 1.5 * cos + size * 0.5 * sin;
    const y4 = point.y - size * 1.5 * sin - size * 0.5 * cos;
    return `M ${point.x} ${point.y} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4} Z`;
  }
  
  if (arrowType === 'circle') {
    return `M ${point.x - size * 0.5} ${point.y} A ${size * 0.5} ${size * 0.5} 0 1 1 ${point.x + size * 0.5} ${point.y} A ${size * 0.5} ${size * 0.5} 0 1 1 ${point.x - size * 0.5} ${point.y}`;
  }
  
  return null;
}

export function calculateAngle(from: Point, to: Point): number {
  return Math.atan2(to.y - from.y, to.x - from.x);
}
