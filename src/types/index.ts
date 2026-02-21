export type FigureType = 'circle' | 'rectangle' | 'square' | 'rhomboid' | 'database' | 'ellipse' | 'parallelogram' | 'hexagon' | 'triangle' | 'cloud';

export type EdgeStyle = 'solid' | 'dotted' | 'dashed';
export type EdgeType = 'straight' | 'curved' | 'rectangular' | 'step';
export type ArrowType = 'none' | 'arrow' | 'diamond' | 'circle';

export interface Figure {
  id: string;
  type: FigureType;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  parents: string[];
  childs: string[];
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  fontSize?: number;
}

export interface Edge {
  id: string;
  from: string;
  to: string;
  label?: string;
  style: EdgeStyle;
  type: EdgeType;
  startArrow: ArrowType;
  endArrow: ArrowType;
  color?: string;
  width?: number;
}

export interface DiagramData {
  nodes: Figure[];
  edges: Edge[];
}

export interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  nodeId: string | null;
}

export interface ValidationError {
  type: 'error' | 'warning';
  message: string;
  path?: string;
}
