import React from 'react';
import { Figure } from '../types';

interface FigureShapeProps {
  figure: Figure;
  onContextMenu: (e: React.MouseEvent, figure: Figure) => void;
}

export const FigureShape: React.FC<FigureShapeProps> = ({ figure, onContextMenu }) => {
  const {
    x, y, width, height, type, label,
    backgroundColor = '#E3F2FD',
    borderColor = '#1976D2',
    borderWidth = 2,
    fontSize = 12
  } = figure;

  const centerX = x + width / 2;
  const centerY = y + height / 2;

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onContextMenu(e, figure);
  };

  const renderShape = () => {
    const commonProps = {
      fill: backgroundColor,
      stroke: borderColor,
      strokeWidth: borderWidth,
      onContextMenu: handleContextMenu,
      style: { cursor: 'context-menu' }
    };

    switch (type) {
      case 'circle':
        return (
          <ellipse
            {...commonProps}
            cx={centerX}
            cy={centerY}
            rx={width / 2}
            ry={height / 2}
          />
        );

      case 'rectangle':
      case 'square':
        return (
          <rect
            {...commonProps}
            x={x}
            y={y}
            width={width}
            height={height}
            rx={4}
          />
        );

      case 'rhomboid':
        const rhombusPoints = [
          [centerX, y],
          [x + width, centerY],
          [centerX, y + height],
          [x, centerY]
        ].map(p => p.join(',')).join(' ');
        return (
          <polygon
            {...commonProps}
            points={rhombusPoints}
          />
        );

      case 'database':
        const ry = Math.min(width, height) * 0.15;
        return (
          <g>
            <path
              {...commonProps}
              d={`
                M ${x} ${y + ry}
                L ${x} ${y + height - ry}
                A ${width / 2} ${ry} 0 0 0 ${x + width} ${y + height - ry}
                L ${x + width} ${y + ry}
                A ${width / 2} ${ry} 0 0 0 ${x} ${y + ry}
              `}
            />
            <ellipse
              fill={backgroundColor}
              stroke={borderColor}
              strokeWidth={borderWidth}
              cx={centerX}
              cy={y + ry}
              rx={width / 2}
              ry={ry}
              onContextMenu={handleContextMenu}
              style={{ cursor: 'context-menu' }}
            />
          </g>
        );

      case 'ellipse':
        return (
          <ellipse
            {...commonProps}
            cx={centerX}
            cy={centerY}
            rx={width / 2}
            ry={height / 2}
          />
        );

      case 'parallelogram':
        const offset = width * 0.15;
        const paraPoints = [
          [x + offset, y],
          [x + width, y],
          [x + width - offset, y + height],
          [x, y + height]
        ].map(p => p.join(',')).join(' ');
        return (
          <polygon
            {...commonProps}
            points={paraPoints}
          />
        );

      case 'hexagon':
        const hx = width / 2;
        const hy = height / 2;
        const hexOffset = Math.min(hx, hy) * 0.5;
        const hexPoints = [
          [x + hexOffset, y],
          [x + width - hexOffset, y],
          [x + width, centerY],
          [x + width - hexOffset, y + height],
          [x + hexOffset, y + height],
          [x, centerY]
        ].map(p => p.join(',')).join(' ');
        return (
          <polygon
            {...commonProps}
            points={hexPoints}
          />
        );

      case 'triangle':
        const triPoints = [
          [centerX, y],
          [x + width, y + height],
          [x, y + height]
        ].map(p => p.join(',')).join(' ');
        return (
          <polygon
            {...commonProps}
            points={triPoints}
          />
        );

      case 'cloud':
        const cx = centerX;
        const cy = centerY;
        const rw = width / 2;
        const rh = height / 2;
        return (
          <path
            {...commonProps}
            d={`
              M ${cx - rw * 0.7} ${cy}
              C ${cx - rw * 0.7} ${cy - rh * 0.8}, ${cx - rw * 0.3} ${cy - rh}, ${cx} ${cy - rh * 0.8}
              C ${cx + rw * 0.3} ${cy - rh}, ${cx + rw * 0.7} ${cy - rh * 0.8}, ${cx + rw * 0.7} ${cy}
              C ${cx + rw} ${cy}, ${cx + rw} ${cy + rh * 0.6}, ${cx + rw * 0.5} ${cy + rh * 0.6}
              C ${cx + rw * 0.3} ${cy + rh}, ${cx - rw * 0.3} ${cy + rh}, ${cx - rw * 0.5} ${cy + rh * 0.6}
              C ${cx - rw} ${cy + rh * 0.6}, ${cx - rw} ${cy}, ${cx - rw * 0.7} ${cy}
            `}
          />
        );

      default:
        return (
          <rect
            {...commonProps}
            x={x}
            y={y}
            width={width}
            height={height}
            rx={4}
          />
        );
    }
  };

  const renderLabel = () => {
    const lines = label.split('\n');
    const lineHeight = fontSize * 1.2;
    const totalHeight = lines.length * lineHeight;
    const startY = centerY - totalHeight / 2 + lineHeight / 2;

    return (
      <text
        x={centerX}
        y={startY}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={fontSize}
        fill="#333"
        fontFamily="Arial, sans-serif"
        onContextMenu={handleContextMenu}
        style={{ cursor: 'context-menu', pointerEvents: 'none', userSelect: 'none' }}
      >
        {lines.map((line, index) => (
          <tspan
            key={index}
            x={centerX}
            dy={index === 0 ? 0 : lineHeight}
          >
            {line}
          </tspan>
        ))}
      </text>
    );
  };

  return (
    <g>
      {renderShape()}
      {renderLabel()}
    </g>
  );
};
