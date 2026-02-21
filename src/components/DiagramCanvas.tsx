import React, { useMemo } from 'react';
import { DiagramData, Figure } from '../types';
import { FigureShape } from './FigureShape';
import { EdgeLine } from './EdgeLine';

interface DiagramCanvasProps {
  data: DiagramData;
  onContextMenu: (e: React.MouseEvent, figure: Figure) => void;
  scale?: number;
}

export const DiagramCanvas: React.FC<DiagramCanvasProps> = ({ 
  data, 
  onContextMenu,
  scale = 1 
}) => {
  const { nodes, edges } = data;

  const figureMap = useMemo(() => {
    const map = new Map<string, Figure>();
    nodes.forEach(node => map.set(node.id, node));
    return map;
  }, [nodes]);

  // Calculate canvas bounds
  const canvasBounds = useMemo(() => {
    if (nodes.length === 0) {
      return { width: 800, height: 600, minX: 0, minY: 0 };
    }

    let minX = Infinity, minY = Infinity;
    let maxX = -Infinity, maxY = -Infinity;

    nodes.forEach(node => {
      minX = Math.min(minX, node.x);
      minY = Math.min(minY, node.y);
      maxX = Math.max(maxX, node.x + node.width);
      maxY = Math.max(maxY, node.y + node.height);
    });

    const padding = 50;
    return {
      width: maxX - minX + padding * 2,
      height: maxY - minY + padding * 2,
      minX: minX - padding,
      minY: minY - padding
    };
  }, [nodes]);

  return (
    <svg
      width={canvasBounds.width * scale}
      height={canvasBounds.height * scale}
      viewBox={`${canvasBounds.minX} ${canvasBounds.minY} ${canvasBounds.width} ${canvasBounds.height}`}
      style={{
        backgroundColor: '#fafafa',
        borderRadius: '8px',
        boxShadow: 'inset 0 0 20px rgba(0,0,0,0.05)'
      }}
    >
      <defs>
        <pattern
          id="grid"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="#e0e0e0"
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
      <rect
        x={canvasBounds.minX}
        y={canvasBounds.minY}
        width={canvasBounds.width}
        height={canvasBounds.height}
        fill="url(#grid)"
      />
      
      {/* Render edges first (behind nodes) */}
      <g>
        {edges.map(edge => (
          <EdgeLine
            key={edge.id}
            edge={edge}
            fromFigure={figureMap.get(edge.from)}
            toFigure={figureMap.get(edge.to)}
          />
        ))}
      </g>

      {/* Render nodes */}
      <g>
        {nodes.map(node => (
          <FigureShape
            key={node.id}
            figure={node}
            onContextMenu={onContextMenu}
          />
        ))}
      </g>
    </svg>
  );
};
