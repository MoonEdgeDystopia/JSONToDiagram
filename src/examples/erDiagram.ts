import { DiagramData } from '../types';

export const erDiagramExample: DiagramData = {
  nodes: [
    { id: 'user', type: 'rectangle', label: 'USER', x: 100, y: 100, width: 120, height: 80, parents: [], childs: ['order', 'profile'], backgroundColor: '#E8F5E9', borderColor: '#2E7D32', fontSize: 14 },
    { id: 'order', type: 'rectangle', label: 'ORDER', x: 350, y: 100, width: 120, height: 80, parents: ['user'], childs: ['orderItem', 'payment'], backgroundColor: '#E8F5E9', borderColor: '#2E7D32', fontSize: 14 },
    { id: 'product', type: 'rectangle', label: 'PRODUCT', x: 600, y: 100, width: 120, height: 80, parents: [], childs: ['orderItem', 'category'], backgroundColor: '#E8F5E9', borderColor: '#2E7D32', fontSize: 14 },
    { id: 'orderItem', type: 'rhomboid', label: 'CONTAINS', x: 475, y: 250, width: 120, height: 80, parents: ['order', 'product'], childs: [], backgroundColor: '#FFF3E0', borderColor: '#EF6C00', fontSize: 12 },
    { id: 'category', type: 'rectangle', label: 'CATEGORY', x: 600, y: 250, width: 120, height: 80, parents: ['product'], childs: [], backgroundColor: '#E3F2FD', borderColor: '#1565C0', fontSize: 14 },
    { id: 'payment', type: 'ellipse', label: 'PAYMENT', x: 350, y: 250, width: 120, height: 60, parents: ['order'], childs: [], backgroundColor: '#F3E5F5', borderColor: '#7B1FA2', fontSize: 14 },
    { id: 'profile', type: 'database', label: 'PROFILE', x: 100, y: 250, width: 120, height: 80, parents: ['user'], childs: [], backgroundColor: '#FFF9C4', borderColor: '#FBC02D', fontSize: 14 }
  ],
  edges: [
    { id: 'e1', from: 'user', to: 'order', label: '1:N', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#333', width: 2 },
    { id: 'e2', from: 'user', to: 'profile', label: '1:1', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#333', width: 2 },
    { id: 'e3', from: 'order', to: 'orderItem', label: '1:N', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#333', width: 1 },
    { id: 'e4', from: 'product', to: 'orderItem', label: '1:N', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#333', width: 1 },
    { id: 'e5', from: 'product', to: 'category', label: 'N:1', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#333', width: 1 },
    { id: 'e6', from: 'order', to: 'payment', label: '1:1', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#333', width: 1 }
  ]
};
