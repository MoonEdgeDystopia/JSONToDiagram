import { DiagramData } from '../types';
import { flowchartExample } from './flowchart';
import { orgChartExample } from './orgChart';
import { networkTopologyExample } from './networkTopology';
import { umlClassExample } from './umlClass';
import { erDiagramExample } from './erDiagram';

export interface Example {
  name: string;
  description: string;
  data: DiagramData;
}

export const examples: Example[] = [
  { name: 'Flowchart', description: 'Basic flowchart with decision points', data: flowchartExample },
  { name: 'Org Chart', description: 'Hierarchical organization structure', data: orgChartExample },
  { name: 'Network Topology', description: 'Network infrastructure diagram', data: networkTopologyExample },
  { name: 'UML Class', description: 'Object-oriented class hierarchy', data: umlClassExample },
  { name: 'ER Diagram', description: 'Entity-Relationship database model', data: erDiagramExample }
];

export { flowchartExample, orgChartExample, networkTopologyExample, umlClassExample, erDiagramExample };
