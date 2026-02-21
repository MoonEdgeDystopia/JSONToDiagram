import { DiagramData } from '../types';

export const flowchartExample: DiagramData = {
  nodes: [
    { id: 'start', type: 'circle', label: 'Start', x: 400, y: 50, width: 80, height: 80, parents: [], childs: ['process1'], backgroundColor: '#90EE90', borderColor: '#228B22' },
    { id: 'process1', type: 'rectangle', label: 'Process 1', x: 350, y: 150, width: 120, height: 60, parents: ['start'], childs: ['decision1'], backgroundColor: '#87CEEB', borderColor: '#4169E1' },
    { id: 'decision1', type: 'rhomboid', label: 'Valid?', x: 360, y: 250, width: 100, height: 80, parents: ['process1'], childs: ['process2', 'error'], backgroundColor: '#FFD700', borderColor: '#FF8C00' },
    { id: 'process2', type: 'rectangle', label: 'Process 2', x: 200, y: 350, width: 120, height: 60, parents: ['decision1'], childs: ['database1'], backgroundColor: '#87CEEB', borderColor: '#4169E1' },
    { id: 'error', type: 'parallelogram', label: 'Show Error', x: 500, y: 350, width: 120, height: 60, parents: ['decision1'], childs: ['end'], backgroundColor: '#FFB6C1', borderColor: '#DC143C' },
    { id: 'database1', type: 'database', label: 'Save Data', x: 200, y: 450, width: 120, height: 80, parents: ['process2'], childs: ['end'], backgroundColor: '#DDA0DD', borderColor: '#8B008B' },
    { id: 'end', type: 'circle', label: 'End', x: 400, y: 550, width: 80, height: 80, parents: ['database1', 'error'], childs: [], backgroundColor: '#F08080', borderColor: '#8B0000' }
  ],
  edges: [
    { id: 'e1', from: 'start', to: 'process1', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'arrow', color: '#333' },
    { id: 'e2', from: 'process1', to: 'decision1', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'arrow', color: '#333' },
    { id: 'e3', from: 'decision1', to: 'process2', label: 'Yes', style: 'solid', type: 'curved', startArrow: 'none', endArrow: 'arrow', color: '#228B22' },
    { id: 'e4', from: 'decision1', to: 'error', label: 'No', style: 'dotted', type: 'curved', startArrow: 'none', endArrow: 'arrow', color: '#DC143C' },
    { id: 'e5', from: 'process2', to: 'database1', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'arrow', color: '#333' },
    { id: 'e6', from: 'database1', to: 'end', style: 'dashed', type: 'rectangular', startArrow: 'none', endArrow: 'arrow', color: '#333' },
    { id: 'e7', from: 'error', to: 'end', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'arrow', color: '#333' }
  ]
};
