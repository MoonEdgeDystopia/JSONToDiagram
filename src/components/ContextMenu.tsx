import React from 'react';
import { ContextMenuState } from '../types';

interface ContextMenuProps {
  state: ContextMenuState;
  onClose: () => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({ state, onClose }) => {
  if (!state.visible) return null;

  return (
    <>
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 999
        }}
        onClick={onClose}
      />
      <div
        style={{
          position: 'fixed',
          left: state.x,
          top: state.y,
          backgroundColor: '#fff',
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '12px 16px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          zIndex: 1000,
          minWidth: '180px'
        }}
      >
        <div
          style={{
            fontSize: '12px',
            fontWeight: 600,
            color: '#666',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            marginBottom: '8px',
            borderBottom: '1px solid #eee',
            paddingBottom: '6px'
          }}
        >
          Node Information
        </div>
        <div
          style={{
            fontSize: '14px',
            color: '#333',
            fontFamily: 'monospace',
            backgroundColor: '#f5f5f5',
            padding: '8px 12px',
            borderRadius: '4px',
            wordBreak: 'break-all'
          }}
        >
          ID: <strong>{state.nodeId}</strong>
        </div>
      </div>
    </>
  );
};
