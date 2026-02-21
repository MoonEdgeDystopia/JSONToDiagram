# JSON to Diagram Converter

A React-based web application that converts JSON data into interactive diagrams. Create flowcharts, org charts, network topologies, UML class diagrams, ER diagrams, and more using a simple JSON format.

## Features

- **Multiple Figure Types**: Circle, rectangle, square, rhomboid (diamond), database, ellipse, parallelogram, hexagon, triangle, cloud
- **Flexible Edge Styles**: Solid, dotted, dashed lines with straight, curved, or rectangular (step) routing
- **Arrow Types**: None, arrow, diamond, or circle endpoints
- **Interactive**: Right-click any figure to see its ID
- **Real-time Preview**: See changes instantly as you edit JSON
- **Validation**: Built-in JSON validation with helpful error messages
- **Zoom Controls**: Zoom in/out and reset for better viewing
- **Example Diagrams**: Pre-built examples to get you started

## JSON Structure

```json
{
  "nodes": [
    {
      "id": "unique-id",
      "type": "rectangle",
      "label": "Node Label",
      "x": 100,
      "y": 100,
      "width": 120,
      "height": 80,
      "parents": ["parent-id"],
      "childs": ["child-id"],
      "backgroundColor": "#E3F2FD",
      "borderColor": "#1976D2",
      "borderWidth": 2,
      "fontSize": 12
    }
  ],
  "edges": [
    {
      "id": "edge-id",
      "from": "source-node-id",
      "to": "target-node-id",
      "label": "Optional Label",
      "style": "solid",
      "type": "straight",
      "startArrow": "none",
      "endArrow": "arrow",
      "color": "#666",
      "width": 1
    }
  ]
}
```

### Node Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | string | Yes | Unique identifier for the node |
| `type` | string | Yes | Figure type: `circle`, `rectangle`, `square`, `rhomboid`, `database`, `ellipse`, `parallelogram`, `hexagon`, `triangle`, `cloud` |
| `label` | string | Yes | Text displayed on the figure (use `\n` for multiple lines) |
| `x` | number | Yes | X coordinate position |
| `y` | number | Yes | Y coordinate position |
| `width` | number | Yes | Figure width in pixels |
| `height` | number | Yes | Figure height in pixels |
| `parents` | string[] | Yes | Array of parent node IDs (empty for root) |
| `childs` | string[] | Yes | Array of child node IDs |
| `backgroundColor` | string | No | Fill color (CSS color) |
| `borderColor` | string | No | Border color (CSS color) |
| `borderWidth` | number | No | Border width in pixels |
| `fontSize` | number | No | Label font size |

### Edge Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | string | Yes | Unique identifier for the edge |
| `from` | string | Yes | Source node ID |
| `to` | string | Yes | Target node ID |
| `label` | string | No | Optional label displayed on the edge |
| `style` | string | Yes | Line style: `solid`, `dotted`, `dashed` |
| `type` | string | Yes | Routing type: `straight`, `curved`, `rectangular`, `step` |
| `startArrow` | string | Yes | Start arrow: `none`, `arrow`, `diamond`, `circle` |
| `endArrow` | string | Yes | End arrow: `none`, `arrow`, `diamond`, `circle` |
| `color` | string | No | Line color (CSS color) |
| `width` | number | No | Line width in pixels |

## Running with Docker

### Production Build

```bash
docker-compose up -d
```

The application will be available at `http://localhost:8080`

### Development Mode (with hot reload)

```bash
docker-compose -f docker-compose.dev.yml up -d
```

The application will be available at `http://localhost:3000`

## Running Locally

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Example Diagrams

The application includes 5 example diagrams:

1. **Flowchart** - Basic flowchart with decision points
2. **Org Chart** - Hierarchical organization structure
3. **Network Topology** - Network infrastructure diagram
4. **UML Class** - Object-oriented class hierarchy
5. **ER Diagram** - Entity-Relationship database model

## Tips

- Root nodes should have an empty `parents` array
- Keep `parents` and `childs` arrays consistent (if A is in B's parents, B should be in A's childs)
- Use multiline labels by including `\n` in the label string
- Experiment with different colors and arrow styles for better visual communication

## License

MIT
