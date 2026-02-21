import { DiagramData, Figure, Edge } from '../types';

export interface ValidationError {
  type: 'error' | 'warning';
  message: string;
  path?: string;
}

export function validateDiagramData(data: unknown): ValidationError[] {
  const errors: ValidationError[] = [];
  
  if (!data || typeof data !== 'object') {
    errors.push({ type: 'error', message: 'Data must be an object' });
    return errors;
  }
  
  const diagram = data as Partial<DiagramData>;
  
  if (!Array.isArray(diagram.nodes)) {
    errors.push({ type: 'error', message: 'nodes must be an array' });
  }
  
  if (!Array.isArray(diagram.edges)) {
    errors.push({ type: 'error', message: 'edges must be an array' });
  }
  
  if (errors.length > 0) return errors;
  
  const nodeIds = new Set<string>();
  const rootNodes: string[] = [];
  
  // Validate nodes
  diagram.nodes!.forEach((node: Figure, index: number) => {
    if (!node.id) {
      errors.push({ type: 'error', message: `Node at index ${index} is missing id`, path: `nodes[${index}]` });
    } else {
      if (nodeIds.has(node.id)) {
        errors.push({ type: 'error', message: `Duplicate node id: ${node.id}`, path: `nodes[${index}].id` });
      }
      nodeIds.add(node.id);
    }
    
    if (!node.type) {
      errors.push({ type: 'error', message: `Node ${node.id || index} is missing type`, path: `nodes[${index}].type` });
    }
    
    if (typeof node.x !== 'number') {
      errors.push({ type: 'error', message: `Node ${node.id || index} is missing or invalid x`, path: `nodes[${index}].x` });
    }
    
    if (typeof node.y !== 'number') {
      errors.push({ type: 'error', message: `Node ${node.id || index} is missing or invalid y`, path: `nodes[${index}].y` });
    }
    
    if (typeof node.width !== 'number' || node.width <= 0) {
      errors.push({ type: 'error', message: `Node ${node.id || index} is missing or invalid width`, path: `nodes[${index}].width` });
    }
    
    if (typeof node.height !== 'number' || node.height <= 0) {
      errors.push({ type: 'error', message: `Node ${node.id || index} is missing or invalid height`, path: `nodes[${index}].height` });
    }
    
    if (!Array.isArray(node.parents)) {
      errors.push({ type: 'error', message: `Node ${node.id || index} parents must be an array`, path: `nodes[${index}].parents` });
    } else if (node.parents.length === 0) {
      rootNodes.push(node.id);
    }
    
    if (!Array.isArray(node.childs)) {
      errors.push({ type: 'error', message: `Node ${node.id || index} childs must be an array`, path: `nodes[${index}].childs` });
    }
  });
  
  if (rootNodes.length === 0 && diagram.nodes!.length > 0) {
    errors.push({ type: 'warning', message: 'No root node found (a node with empty parents array)' });
  }
  
  // Validate edges
  diagram.edges!.forEach((edge: Edge, index: number) => {
    if (!edge.id) {
      errors.push({ type: 'error', message: `Edge at index ${index} is missing id`, path: `edges[${index}]` });
    }
    
    if (!edge.from || !nodeIds.has(edge.from)) {
      errors.push({ type: 'error', message: `Edge ${edge.id || index} has invalid from reference: ${edge.from}`, path: `edges[${index}].from` });
    }
    
    if (!edge.to || !nodeIds.has(edge.to)) {
      errors.push({ type: 'error', message: `Edge ${edge.id || index} has invalid to reference: ${edge.to}`, path: `edges[${index}].to` });
    }
  });
  
  // Validate parent-child consistency
  diagram.nodes!.forEach((node: Figure) => {
    node.parents.forEach((parentId: string) => {
      if (!nodeIds.has(parentId)) {
        errors.push({ type: 'warning', message: `Node ${node.id} references non-existent parent: ${parentId}`, path: `nodes[${node.id}].parents` });
      } else {
        const parent = diagram.nodes!.find((n: Figure) => n.id === parentId);
        if (parent && !parent.childs.includes(node.id)) {
          errors.push({ type: 'warning', message: `Node ${node.id} lists ${parentId} as parent, but ${parentId} does not list ${node.id} as child`, path: `nodes[${node.id}].parents` });
        }
      }
    });
    
    node.childs.forEach((childId: string) => {
      if (!nodeIds.has(childId)) {
        errors.push({ type: 'warning', message: `Node ${node.id} references non-existent child: ${childId}`, path: `nodes[${node.id}].childs` });
      } else {
        const child = diagram.nodes!.find((n: Figure) => n.id === childId);
        if (child && !child.parents.includes(node.id)) {
          errors.push({ type: 'warning', message: `Node ${node.id} lists ${childId} as child, but ${childId} does not list ${node.id} as parent`, path: `nodes[${node.id}].childs` });
        }
      }
    });
  });
  
  return errors;
}
