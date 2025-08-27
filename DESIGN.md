# Orthogonal Graph Layout Tool - Design Document

## Architecture Overview

The Orthogonal Graph Layout Tool is a client-side web application that visualizes graph structures and provides automatic layout capabilities using an orthogonal routing algorithm.

## System Architecture

User Interface Layer (index.html)
│
↓
Presentation Layer (css/style.css)
│
↓
Application Logic Layer (js/main.js)

## Major Components

### 1. Data Model (in main.js)

- **Graph Object**: Contains nodes, edges, and groups
- **Node**: Represents graph vertices with position, dimensions, and group affiliation
- **Edge**: Represents connections between nodes with routing information
- **Group**: Container for logically related nodes

### 2. Layout Engine (in main.js)

- **Auto Layout Algorithm**: Organizes nodes into groups and calculates optimal positions
- **Orthogonal Router**: Creates edge paths with right-angle bends
- **Obstacle Avoidance**: Prevents edges from passing through nodes/groups
- **Port Management**: Determines connection points on node boundaries

### 3. Rendering System

- **Node Renderer**: Visualizes nodes as colored rectangles (style.css + main.js)
- **Edge Renderer**: Draws orthogonal paths between nodes (style.css + main.js)
- **Group Renderer**: Displays group boundaries as semi-transparent areas (style.css + main.js)
- **Statistics Display**: Shows current graph metrics (index.html + main.js)

### 4. User Interface

- **Control Panel**: Buttons for layout operations (index.html + style.css)
- **Graph**: Area where the graph is visualized (index.html + style.css)
- **Statistics Panel**: Shows counts of graph elements (index.html + style.css)

## Algorithm Description

### Orthogonal Layout Process

1. **Group Organization**: Nodes are sorted into their respective groups
2. **Grid Placement**: Nodes are positioned in a grid within their group area
3. **Port Assignment**: Connection points are calculated on each node's sides
4. **Path Finding**: Edges are routed with orthogonal paths avoiding obstacles
5. **Bend Optimization**: Minimizes the number of bends in edge paths

### Key Techniques

- **Incremental Port Placement**: Ports are spaced evenly along node edges
- **Multiple Routing Strategies**: Several path-finding approaches are attempted
- **Grid Alignment**: Nodes and bends are aligned to a virtual grid for consistency
- **Collision Detection**: Prevents edges from passing through nodes/groups

## Data Flow

1. User triggers layout operation (randomize or auto layout)
2. Algorithm calculates new node positions
3. Group boundaries are recalculated
4. Ports are assigned to nodes based on connections
5. Edge paths are calculated with obstacle avoidance
6. Visual elements are updated in the DOM
7. Statistics are recalculated and displayed

## File Responsibilities

### index.html

- Provides the basic structure of the application
- Contains the graph container and control elements
- Links to CSS and JavaScript files

### css/style.css

- Defines all visual styles for nodes, edges, and groups
- Handles responsive design for different screen sizes
- Provides animations and transitions for layout changes

### js/main.js

- Contains all application logic and algorithms
- Manages the graph data model
- Handles user interactions and layout operations
- Updates the DOM based on layout calculations
