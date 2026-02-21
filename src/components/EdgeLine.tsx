import React, { useMemo } from 'react';
import { Edge, Figure } from '../types';
import { generatePath, generateArrowPath, getFigureCenter, calculateAngle } from '../utils';

interface EdgeLineProps {
  edge: Edge;
  fromFigure?: Figure;
  toFigure?: Figure;
}

export const EdgeLine: React.FC<EdgeLineProps> = ({ edge, fromFigure, toFigure }) => {
  const { style, type, startArrow, endArrow, label, color = '#666', width = 1 } = edge;

  const from = fromFigure ? getFigureCenter(fromFigure) : { x: 0, y: 0 };
  const to = toFigure ? getFigureCenter(toFigure) : { x: 100, y: 100 };

  const pathData = useMemo(() => {
    return generatePath(from, to, type, fromFigure, toFigure);
  }, [from, to, type, fromFigure, toFigure]);

  const startArrowPath = useMemo(() => {
    if (startArrow === 'none' || !fromFigure) return null;
    // Calculate angle at start point (reverse direction)
    const startPoint = generatePath(from, to, type, fromFigure, toFigure)
      .match(/M\s+([\d.]+)\s+([\d.]+)/);
    if (!startPoint) return null;
    
    const sx = parseFloat(startPoint[1]);
    const sy = parseFloat(startPoint[2]);
    
    // For straight line
    let angle = calculateAngle({ x: sx, y: sy }, from);
    if (type === 'curved') {
      angle = calculateAngle({ x: sx, y: sy }, { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 });
    }
    
    return generateArrowPath({ x: sx, y: sy }, angle + Math.PI, startArrow, 10);
  }, [from, to, type, startArrow, fromFigure]);

  const endArrowPath = useMemo(() => {
    if (endArrow === 'none' || !toFigure) return null;
    // Find the end point from the path
    const parts = pathData.split(' ');
    const ex = parseFloat(parts[parts.length - 2]);
    const ey = parseFloat(parts[parts.length - 1]);
    
    // Calculate angle at end point
    let angle = calculateAngle({ x: ex, y: ey }, to);
    if (type === 'curved') {
      angle = calculateAngle({ x: ex, y: ey }, { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 });
    }
    
    return generateArrowPath({ x: ex, y: ey }, angle, endArrow, 10);
  }, [pathData, from, to, type, endArrow, toFigure]);

  const labelPosition = useMemo(() => {
    // Calculate midpoint of the path for label placement
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2;
    
    if (type === 'curved') {
      const offset = (to.x - from.x) * 0.1;
      return { x: midX + offset, y: midY - 15 };
    }
    
    return { x: midX, y: midY - 10 };
  }, [from, to, type]);

  const getStrokeDasharray = () => {
    switch (style) {
      case 'dotted':
        return `${width * 2},${width * 2}`;
      case 'dashed':
        return `${width * 8},${width * 4}`;
      default:
        return 'none';
    }
  };

  return (
    <g>
      <path
        d={pathData}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeDasharray={getStrokeDasharray()}
      />
      {startArrowPath && (
        <path
          d={startArrowPath}
          fill={color}
          stroke={color}
          strokeWidth={1}
        />
      )}
      {endArrowPath && (
        <path
          d={endArrowPath}
          fill={color}
          stroke={color}
          strokeWidth={1}
        />
      )}
      {label && (
        <g>
          <rect
            x={labelPosition.x - 30}
            y={labelPosition.y - 10}
            width={60}
            height={20}
            fill="rgba(255, 255, 255, 0.9)"
            rx={3}
          />
          <text
            x={labelPosition.x}
            y={labelPosition.y + 4}
            textAnchor="middle"
            fontSize={11}
            fill={color}
            fontFamily="Arial, sans-serif"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
};
