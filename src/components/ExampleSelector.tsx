import React from 'react';
import { examples } from '../examples';

interface ExampleSelectorProps {
  onSelect: (json: string) => void;
}

export const ExampleSelector: React.FC<ExampleSelectorProps> = ({ onSelect }) => {
  const handleSelect = (exampleIndex: number) => {
    const example = examples[exampleIndex];
    const json = JSON.stringify(example.data, null, 2);
    onSelect(json);
  };

  return (
    <div style={{ padding: '15px' }}>
      <h3
        style={{
          margin: '0 0 15px 0',
          fontSize: '16px',
          fontWeight: 600,
          color: '#333'
        }}
      >
        Example Diagrams
      </h3>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}
      >
        {examples.map((example, index) => (
          <button
            key={index}
            onClick={() => handleSelect(index)}
            style={{
              padding: '12px 16px',
              textAlign: 'left',
              backgroundColor: '#fff',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f5f5f5';
              e.currentTarget.style.borderColor = '#2196F3';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#fff';
              e.currentTarget.style.borderColor = '#e0e0e0';
            }}
          >
            <div
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: '#333',
                marginBottom: '4px'
              }}
            >
              {example.name}
            </div>
            <div
              style={{
                fontSize: '12px',
                color: '#666'
              }}
            >
              {example.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
