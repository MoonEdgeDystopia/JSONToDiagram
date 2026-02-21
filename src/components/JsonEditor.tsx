import React, { useState, useCallback } from 'react';
import { DiagramData, ValidationError } from '../types';
import { validateDiagramData } from '../utils';

interface JsonEditorProps {
  value: string;
  onChange: (value: string, data: DiagramData | null, errors: ValidationError[]) => void;
}

export const JsonEditor: React.FC<JsonEditorProps> = ({ value, onChange }) => {
  const [localValue, setLocalValue] = useState(value);
  const [parseErrors, setParseErrors] = useState<ValidationError[]>([]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);

    try {
      const parsed = JSON.parse(newValue);
      const errors = validateDiagramData(parsed);
      setParseErrors(errors);
      
      const hasErrors = errors.some(e => e.type === 'error');
      onChange(newValue, hasErrors ? null : parsed as DiagramData, errors);
    } catch (err) {
      const parseError: ValidationError = {
        type: 'error',
        message: `JSON Parse Error: ${err instanceof Error ? err.message : 'Invalid JSON'}`
      };
      setParseErrors([parseError]);
      onChange(newValue, null, [parseError]);
    }
  }, [onChange]);

  const formatJson = useCallback(() => {
    try {
      const parsed = JSON.parse(localValue);
      const formatted = JSON.stringify(parsed, null, 2);
      setLocalValue(formatted);
      onChange(formatted, parsed as DiagramData, parseErrors);
    } catch {
      // Ignore format errors
    }
  }, [localValue, onChange, parseErrors]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '10px 15px',
          backgroundColor: '#f5f5f5',
          borderBottom: '1px solid #ddd'
        }}
      >
        <span style={{ fontSize: '14px', fontWeight: 600, color: '#333' }}>
          JSON Editor
        </span>
        <button
          onClick={formatJson}
          style={{
            padding: '6px 12px',
            fontSize: '12px',
            backgroundColor: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Format
        </button>
      </div>
      
      <textarea
        value={localValue}
        onChange={handleChange}
        spellCheck={false}
        style={{
          flex: 1,
          width: '100%',
          padding: '15px',
          fontFamily: 'monospace',
          fontSize: '13px',
          lineHeight: '1.5',
          border: 'none',
          outline: 'none',
          resize: 'none',
          backgroundColor: '#fff',
          tabSize: 2
        }}
      />
      
      <div
        style={{
          maxHeight: '120px',
          overflow: 'auto',
          borderTop: '1px solid #ddd',
          backgroundColor: '#fafafa'
        }}
      >
        {parseErrors.length === 0 ? (
          <div
            style={{
              padding: '10px 15px',
              fontSize: '13px',
              color: '#4CAF50'
            }}
          >
            ✓ Valid JSON
          </div>
        ) : (
          parseErrors.map((error, index) => (
            <div
              key={index}
              style={{
                padding: '8px 15px',
                fontSize: '12px',
                color: error.type === 'error' ? '#f44336' : '#ff9800',
                borderBottom: index < parseErrors.length - 1 ? '1px solid #eee' : 'none'
              }}
            >
              <span style={{ fontWeight: 600, marginRight: '6px' }}>
                {error.type === 'error' ? '✗' : '⚠'}
              </span>
              {error.message}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
