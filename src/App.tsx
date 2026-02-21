import React, { useState, useCallback } from 'react';
import { DiagramData, Figure, ContextMenuState, ValidationError } from './types';
import { DiagramCanvas } from './components/DiagramCanvas';
import { JsonEditor } from './components/JsonEditor';
import { ExampleSelector } from './components/ExampleSelector';
import { ContextMenu } from './components/ContextMenu';
import { flowchartExample } from './examples';

const defaultJson = JSON.stringify(flowchartExample, null, 2);

function App() {
  const [jsonValue, setJsonValue] = useState(defaultJson);
  const [diagramData, setDiagramData] = useState<DiagramData>(flowchartExample);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    visible: false,
    x: 0,
    y: 0,
    nodeId: null
  });
  const [scale, setScale] = useState(1);

  const handleJsonChange = useCallback((value: string, data: DiagramData | null, validationErrors: ValidationError[]) => {
    setJsonValue(value);
    setErrors(validationErrors);
    if (data) {
      setDiagramData(data);
    }
  }, []);

  const handleExampleSelect = useCallback((json: string) => {
    setJsonValue(json);
    const parsed = JSON.parse(json);
    setDiagramData(parsed);
    setErrors([]);
  }, []);

  const handleContextMenu = useCallback((e: React.MouseEvent, figure: Figure) => {
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      nodeId: figure.id
    });
  }, []);

  const handleCloseContextMenu = useCallback(() => {
    setContextMenu(prev => ({ ...prev, visible: false }));
  }, []);

  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.1, 2));
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.1, 0.5));
  const handleZoomReset = () => setScale(1);

  const hasErrors = errors.some(e => e.type === 'error');

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        backgroundColor: '#f0f2f5',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '15px 25px',
          backgroundColor: '#2196F3',
          color: 'white',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: '22px',
            fontWeight: 600
          }}
        >
          JSON to Diagram Converter
        </h1>
        <div style={{ fontSize: '13px', opacity: 0.9 }}>
          Right-click any figure to see its ID
        </div>
      </header>

      {/* Main Content */}
      <div
        style={{
          display: 'flex',
          flex: 1,
          overflow: 'hidden',
          padding: '20px',
          gap: '20px'
        }}
      >
        {/* Left Panel - JSON Editor */}
        <div
          style={{
            width: '400px',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#fff',
            borderRadius: '12px',
            boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            overflow: 'hidden'
          }}
        >
          <JsonEditor
            value={jsonValue}
            onChange={handleJsonChange}
          />
        </div>

        {/* Center Panel - Diagram Canvas */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#fff',
            borderRadius: '12px',
            boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            overflow: 'hidden'
          }}
        >
          {/* Toolbar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 20px',
              backgroundColor: '#f8f9fa',
              borderBottom: '1px solid #e0e0e0'
            }}
          >
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#333' }}>
              Diagram Preview
              {hasErrors && (
                <span style={{ color: '#f44336', marginLeft: '10px', fontWeight: 400 }}>
                  (Fix errors to update)
                </span>
              )}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={handleZoomOut}
                style={{
                  padding: '6px 12px',
                  fontSize: '16px',
                  backgroundColor: '#fff',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                −
              </button>
              <span
                style={{
                  padding: '6px 12px',
                  fontSize: '14px',
                  minWidth: '60px',
                  textAlign: 'center'
                }}
              >
                {Math.round(scale * 100)}%
              </span>
              <button
                onClick={handleZoomIn}
                style={{
                  padding: '6px 12px',
                  fontSize: '16px',
                  backgroundColor: '#fff',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                +
              </button>
              <button
                onClick={handleZoomReset}
                style={{
                  padding: '6px 12px',
                  fontSize: '12px',
                  backgroundColor: '#fff',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  marginLeft: '8px'
                }}
              >
                Reset
              </button>
            </div>
          </div>

          {/* Canvas */}
          <div
            style={{
              flex: 1,
              overflow: 'auto',
              padding: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {!hasErrors && diagramData && (
              <DiagramCanvas
                data={diagramData}
                onContextMenu={handleContextMenu}
                scale={scale}
              />
            )}
            {hasErrors && (
              <div
                style={{
                  textAlign: 'center',
                  color: '#999'
                }}
              >
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
                <div style={{ fontSize: '16px' }}>
                  Fix JSON errors to display diagram
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Examples */}
        <div
          style={{
            width: '250px',
            backgroundColor: '#fff',
            borderRadius: '12px',
            boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            overflow: 'auto'
          }}
        >
          <ExampleSelector onSelect={handleExampleSelect} />
        </div>
      </div>

      {/* Context Menu */}
      <ContextMenu
        state={contextMenu}
        onClose={handleCloseContextMenu}
      />
    </div>
  );
}

export default App;
