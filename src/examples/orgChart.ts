import { DiagramData } from '../types';

export const orgChartExample: DiagramData = {
  nodes: [
    { id: 'ceo', type: 'rectangle', label: 'CEO', x: 400, y: 50, width: 120, height: 60, parents: [], childs: ['cto', 'cfo', 'cmo'], backgroundColor: '#FF6B6B', borderColor: '#C92A2A', fontSize: 16 },
    { id: 'cto', type: 'rectangle', label: 'CTO', x: 150, y: 180, width: 100, height: 60, parents: ['ceo'], childs: ['dev1', 'dev2', 'dev3'], backgroundColor: '#4ECDC4', borderColor: '#087F5B' },
    { id: 'cfo', type: 'rectangle', label: 'CFO', x: 400, y: 180, width: 100, height: 60, parents: ['ceo'], childs: ['accountant1', 'accountant2'], backgroundColor: '#4ECDC4', borderColor: '#087F5B' },
    { id: 'cmo', type: 'rectangle', label: 'CMO', x: 650, y: 180, width: 100, height: 60, parents: ['ceo'], childs: ['designer1', 'marketing1'], backgroundColor: '#4ECDC4', borderColor: '#087F5B' },
    { id: 'dev1', type: 'ellipse', label: 'Senior Dev', x: 50, y: 320, width: 100, height: 50, parents: ['cto'], childs: [], backgroundColor: '#95E1D3', borderColor: '#2B8A3E' },
    { id: 'dev2', type: 'ellipse', label: 'Developer', x: 150, y: 320, width: 100, height: 50, parents: ['cto'], childs: [], backgroundColor: '#95E1D3', borderColor: '#2B8A3E' },
    { id: 'dev3', type: 'ellipse', label: 'Junior Dev', x: 250, y: 320, width: 100, height: 50, parents: ['cto'], childs: [], backgroundColor: '#95E1D3', borderColor: '#2B8A3E' },
    { id: 'accountant1', type: 'ellipse', label: 'Accountant', x: 350, y: 320, width: 100, height: 50, parents: ['cfo'], childs: [], backgroundColor: '#95E1D3', borderColor: '#2B8A3E' },
    { id: 'accountant2', type: 'ellipse', label: 'Analyst', x: 450, y: 320, width: 100, height: 50, parents: ['cfo'], childs: [], backgroundColor: '#95E1D3', borderColor: '#2B8A3E' },
    { id: 'designer1', type: 'ellipse', label: 'Designer', x: 600, y: 320, width: 100, height: 50, parents: ['cmo'], childs: [], backgroundColor: '#95E1D3', borderColor: '#2B8A3E' },
    { id: 'marketing1', type: 'ellipse', label: 'Marketing', x: 700, y: 320, width: 100, height: 50, parents: ['cmo'], childs: [], backgroundColor: '#95E1D3', borderColor: '#2B8A3E' }
  ],
  edges: [
    { id: 'e1', from: 'ceo', to: 'cto', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#666', width: 2 },
    { id: 'e2', from: 'ceo', to: 'cfo', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#666', width: 2 },
    { id: 'e3', from: 'ceo', to: 'cmo', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#666', width: 2 },
    { id: 'e4', from: 'cto', to: 'dev1', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#888', width: 1 },
    { id: 'e5', from: 'cto', to: 'dev2', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#888', width: 1 },
    { id: 'e6', from: 'cto', to: 'dev3', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#888', width: 1 },
    { id: 'e7', from: 'cfo', to: 'accountant1', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#888', width: 1 },
    { id: 'e8', from: 'cfo', to: 'accountant2', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#888', width: 1 },
    { id: 'e9', from: 'cmo', to: 'designer1', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#888', width: 1 },
    { id: 'e10', from: 'cmo', to: 'marketing1', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#888', width: 1 }
  ]
};
