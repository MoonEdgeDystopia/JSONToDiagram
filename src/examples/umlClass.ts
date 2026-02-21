import { DiagramData } from '../types';

export const umlClassExample: DiagramData = {
  nodes: [
    { id: 'animal', type: 'rectangle', label: 'Animal\n--------\n+ name: String\n+ age: int\n--------\n+ eat(): void\n+ sleep(): void', x: 300, y: 50, width: 150, height: 120, parents: [], childs: ['dog', 'cat', 'bird'], backgroundColor: '#FFFDE7', borderColor: '#F57F17', fontSize: 12 },
    { id: 'dog', type: 'rectangle', label: 'Dog\n--------\n+ breed: String\n--------\n+ bark(): void\n+ fetch(): void', x: 100, y: 250, width: 150, height: 100, parents: ['animal'], childs: ['puppy'], backgroundColor: '#E3F2FD', borderColor: '#1565C0', fontSize: 12 },
    { id: 'cat', type: 'rectangle', label: 'Cat\n--------\n+ color: String\n--------\n+ meow(): void\n+ climb(): void', x: 300, y: 250, width: 150, height: 100, parents: ['animal'], childs: [], backgroundColor: '#E3F2FD', borderColor: '#1565C0', fontSize: 12 },
    { id: 'bird', type: 'rectangle', label: 'Bird\n--------\n+ wingspan: double\n--------\n+ fly(): void\n+ chirp(): void', x: 500, y: 250, width: 150, height: 100, parents: ['animal'], childs: [], backgroundColor: '#E3F2FD', borderColor: '#1565C0', fontSize: 12 },
    { id: 'puppy', type: 'rectangle', label: 'Puppy\n--------\n+ cuteness: int\n--------\n+ whine(): void', x: 100, y: 400, width: 150, height: 80, parents: ['dog'], childs: [], backgroundColor: '#F3E5F5', borderColor: '#7B1FA2', fontSize: 12 },
    { id: 'interface', type: 'rectangle', label: '«interface»\nIPettable\n--------\n+ pet(): void', x: 550, y: 50, width: 130, height: 80, parents: [], childs: ['dog', 'cat'], backgroundColor: '#E8F5E9', borderColor: '#2E7D32', fontSize: 12 }
  ],
  edges: [
    { id: 'e1', from: 'animal', to: 'dog', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'arrow', color: '#333', width: 2 },
    { id: 'e2', from: 'animal', to: 'cat', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'arrow', color: '#333', width: 2 },
    { id: 'e3', from: 'animal', to: 'bird', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'arrow', color: '#333', width: 2 },
    { id: 'e4', from: 'dog', to: 'puppy', style: 'solid', type: 'straight', startArrow: 'none', endArrow: 'arrow', color: '#333', width: 2 },
    { id: 'e5', from: 'interface', to: 'dog', label: 'implements', style: 'dashed', type: 'curved', startArrow: 'none', endArrow: 'arrow', color: '#2E7D32', width: 1 },
    { id: 'e6', from: 'interface', to: 'cat', label: 'implements', style: 'dashed', type: 'curved', startArrow: 'none', endArrow: 'arrow', color: '#2E7D32', width: 1 }
  ]
};
