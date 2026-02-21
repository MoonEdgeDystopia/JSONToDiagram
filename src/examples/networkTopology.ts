import { DiagramData } from '../types';

export const networkTopologyExample: DiagramData = {
  nodes: [
    { id: 'internet', type: 'cloud', label: 'Internet', x: 400, y: 30, width: 120, height: 60, parents: [], childs: ['firewall'], backgroundColor: '#E3F2FD', borderColor: '#1976D2' },
    { id: 'firewall', type: 'hexagon', label: 'Firewall', x: 400, y: 130, width: 100, height: 80, parents: ['internet'], childs: ['router'], backgroundColor: '#FFCCBC', borderColor: '#E64A19' },
    { id: 'router', type: 'rhomboid', label: 'Router', x: 400, y: 250, width: 100, height: 80, parents: ['firewall'], childs: ['switch1', 'switch2', 'wifi'], backgroundColor: '#FFF9C4', borderColor: '#FBC02D' },
    { id: 'switch1', type: 'rectangle', label: 'Switch A', x: 150, y: 380, width: 100, height: 60, parents: ['router'], childs: ['server1', 'server2'], backgroundColor: '#C8E6C9', borderColor: '#388E3C' },
    { id: 'switch2', type: 'rectangle', label: 'Switch B', x: 400, y: 380, width: 100, height: 60, parents: ['router'], childs: ['server3', 'db'], backgroundColor: '#C8E6C9', borderColor: '#388E3C' },
    { id: 'wifi', type: 'circle', label: 'WiFi', x: 650, y: 380, width: 80, height: 80, parents: ['router'], childs: ['laptop', 'mobile'], backgroundColor: '#E1BEE7', borderColor: '#7B1FA2' },
    { id: 'server1', type: 'database', label: 'Web Server 1', x: 80, y: 500, width: 100, height: 80, parents: ['switch1'], childs: [], backgroundColor: '#F5F5F5', borderColor: '#616161' },
    { id: 'server2', type: 'database', label: 'Web Server 2', x: 220, y: 500, width: 100, height: 80, parents: ['switch1'], childs: [], backgroundColor: '#F5F5F5', borderColor: '#616161' },
    { id: 'server3', type: 'database', label: 'App Server', x: 330, y: 500, width: 100, height: 80, parents: ['switch2'], childs: [], backgroundColor: '#F5F5F5', borderColor: '#616161' },
    { id: 'db', type: 'database', label: 'Database', x: 470, y: 500, width: 100, height: 80, parents: ['switch2'], childs: [], backgroundColor: '#BBDEFB', borderColor: '#1565C0' },
    { id: 'laptop', type: 'rectangle', label: 'Laptop', x: 600, y: 500, width: 80, height: 50, parents: ['wifi'], childs: [], backgroundColor: '#FFFFFF', borderColor: '#424242' },
    { id: 'mobile', type: 'rectangle', label: 'Mobile', x: 720, y: 500, width: 60, height: 90, parents: ['wifi'], childs: [], backgroundColor: '#FFFFFF', borderColor: '#424242' }
  ],
  edges: [
    { id: 'e1', from: 'internet', to: 'firewall', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'arrow', color: '#1976D2', width: 3 },
    { id: 'e2', from: 'firewall', to: 'router', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'arrow', color: '#E64A19', width: 2 },
    { id: 'e3', from: 'router', to: 'switch1', style: 'solid', type: 'curved', startArrow: 'none', endArrow: 'none', color: '#666', width: 2 },
    { id: 'e4', from: 'router', to: 'switch2', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#666', width: 2 },
    { id: 'e5', from: 'router', to: 'wifi', style: 'dotted', type: 'curved', startArrow: 'none', endArrow: 'none', color: '#7B1FA2', width: 2 },
    { id: 'e6', from: 'switch1', to: 'server1', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#388E3C', width: 1 },
    { id: 'e7', from: 'switch1', to: 'server2', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#388E3C', width: 1 },
    { id: 'e8', from: 'switch2', to: 'server3', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'none', color: '#388E3C', width: 1 },
    { id: 'e9', from: 'switch2', to: 'db', style: 'dashed', type: 'straight', startArrow: 'none', endArrow: 'diamond', color: '#1565C0', width: 2 },
    { id: 'e10', from: 'wifi', to: 'laptop', style: 'dotted', type: 'curved', startArrow: 'none', endArrow: 'none', color: '#7B1FA2', width: 1 },
    { id: 'e11', from: 'wifi', to: 'mobile', style: 'dotted', type: 'curved', startArrow: 'none', endArrow: 'none', color: '#7B1FA2', width: 1 }
  ]
};
