document.addEventListener('DOMContentLoaded', function () {
    const graphArea = document.getElementById('graphArea');
    const loadingIndicator = document.getElementById('loadingIndicator');

    // Fixed parameters
    const NODE_SPACING = 40;
    const GROUP_PADDING = 20;
    const GRID_SIZE = 20;
    const NODE_WIDTH = 60;
    const NODE_HEIGHT = 40;
    const AVOIDANCE_BUFFER = 20; // Buffer space for obstacle avoidance

    // Generate graph data with 120 nodes and 180 edges
    const graph = {
        nodes: [],
        edges: [],
        groups: []
    };

    // Create 120 nodes
    for (let i = 0; i < 120; i++) {
        graph.nodes.push({
            id: i,
            x: Math.random() * 1400,
            y: Math.random() * 1000,
            width: NODE_WIDTH,
            height: NODE_HEIGHT,
            group: i < 30 ? 0 : i < 60 ? 1 : i < 90 ? 2 : 3,
            ports: {
                top: [],
                right: [],
                bottom: [],
                left: []
            },
            element: null
        });
    }

    // Create 180 edges
    for (let i = 0; i < 180; i++) {
        const source = Math.floor(Math.random() * graph.nodes.length);
        let target = Math.floor(Math.random() * graph.nodes.length);

        // Avoid self-loops
        while (target === source) {
            target = Math.floor(Math.random() * graph.nodes.length);
        }

        graph.edges.push({
            id: i,
            source: source,
            target: target,
            sourcePort: null,
            targetPort: null,
            bends: [],
            path: [],
            horizontalElements: [],
            verticalElements: [],
            bendElements: []
        });
    }

    // Create 4 groups
    const groupColors = ['#3498db', '#2ecc71', '#e74c3c', '#f39c12'];
    for (let i = 0; i < 4; i++) {
        graph.groups.push({
            id: i,
            x: 0,
            y: 0,
            width: 0,
            height: 0,
            color: groupColors[i],
            element: null
        });
    }

    // Initialize the graph visualization
    function initializeGraph() {
        // Clear existing graph
        graphArea.innerHTML = '';

        // Create group elements
        graph.groups.forEach(group => {
            const groupEl = document.createElement('div');
            groupEl.className = 'group';
            groupEl.style.borderColor = group.color;
            groupEl.style.backgroundColor = group.color;
            group.element = groupEl;
            graphArea.appendChild(groupEl);
        });

        // Create node elements
        graph.nodes.forEach(node => {
            const nodeEl = document.createElement('div');
            nodeEl.className = 'node';
            nodeEl.textContent = `N${node.id}`;
            nodeEl.style.backgroundColor = groupColors[node.group];
            nodeEl.style.left = node.x + 'px';
            nodeEl.style.top = node.y + 'px';
            node.element = nodeEl;
            graphArea.appendChild(nodeEl);
        });

        // Update the visualization
        updateGraph();
    }

    // Update the graph visualization
    function updateGraph() {
        // Update groups
        graph.groups.forEach(group => {
            if (group.element) {
                group.element.style.left = group.x + 'px';
                group.element.style.top = group.y + 'px';
                group.element.style.width = group.width + 'px';
                group.element.style.height = group.height + 'px';
            }
        });

        // Update nodes
        graph.nodes.forEach(node => {
            if (node.element) {
                node.element.style.left = node.x + 'px';
                node.element.style.top = node.y + 'px';

                // Clear existing ports
                const existingPorts = node.element.querySelectorAll('.port');
                existingPorts.forEach(port => port.remove());

                // Add ports
                ['top', 'right', 'bottom', 'left'].forEach(side => {
                    node.ports[side].forEach(port => {
                        const portEl = document.createElement('div');
                        portEl.className = 'port';
                        portEl.style.left = (port.x - node.x - 2) + 'px';
                        portEl.style.top = (port.y - node.y - 2) + 'px';
                        node.element.appendChild(portEl);
                    });
                });
            }
        });

        // Update edges
        graph.edges.forEach(edge => {
            updateEdge(edge);
        });
    }

    // Update a specific edge visualization
    function updateEdge(edge) {
        // Clear existing edge elements
        edge.horizontalElements.forEach(el => {
            if (el.parentNode) {
                el.parentNode.removeChild(el);
            }
        });
        edge.verticalElements.forEach(el => {
            if (el.parentNode) {
                el.parentNode.removeChild(el);
            }
        });
        edge.bendElements.forEach(el => {
            if (el.parentNode) {
                el.parentNode.removeChild(el);
            }
        });

        edge.horizontalElements = [];
        edge.verticalElements = [];
        edge.bendElements = [];

        if (edge.path && edge.path.length >= 2) {
            // Create edge segments
            for (let i = 0; i < edge.path.length - 1; i++) {
                const p1 = edge.path[i];
                const p2 = edge.path[i + 1];

                if (p1.x === p2.x) {
                    // Vertical segment
                    const segEl = document.createElement('div');
                    segEl.className = 'edge edge-vertical';
                    segEl.style.left = (p1.x - 1) + 'px';
                    segEl.style.top = Math.min(p1.y, p2.y) + 'px';
                    segEl.style.height = Math.abs(p2.y - p1.y) + 'px';
                    graphArea.appendChild(segEl);
                    edge.verticalElements.push(segEl);
                } else if (p1.y === p2.y) {
                    // Horizontal segment
                    const segEl = document.createElement('div');
                    segEl.className = 'edge edge-horizontal';
                    segEl.style.left = Math.min(p1.x, p2.x) + 'px';
                    segEl.style.top = (p1.y - 1) + 'px';
                    segEl.style.width = Math.abs(p2.x - p1.x) + 'px';
                    graphArea.appendChild(segEl);
                    edge.horizontalElements.push(segEl);
                }
            }

            // Create bend points
            for (let i = 1; i < edge.path.length - 1; i++) {
                const bendEl = document.createElement('div');
                bendEl.className = 'bend-point';
                bendEl.style.left = (edge.path[i].x - 3) + 'px';
                bendEl.style.top = (edge.path[i].y - 3) + 'px';
                graphArea.appendChild(bendEl);
                edge.bendElements.push(bendEl);
            }
        }
    }

    // Calculate group boundaries
    function calculateGroupBounds() {
        // Reset group dimensions
        graph.groups.forEach(group => {
            group.x = Infinity;
            group.y = Infinity;
            group.width = 0;
            group.height = 0;
        });

        // Calculate group bounds based on nodes
        graph.nodes.forEach(node => {
            const group = graph.groups[node.group];
            group.x = Math.min(group.x, node.x);
            group.y = Math.min(group.y, node.y);
            group.width = Math.max(group.width, node.x + node.width) - group.x;
            group.height = Math.max(group.height, node.y + node.height) - group.y;
        });

        // Add padding to groups
        graph.groups.forEach(group => {
            group.x -= GROUP_PADDING;
            group.y -= GROUP_PADDING;
            group.width += GROUP_PADDING * 2;
            group.height += GROUP_PADDING * 2;
        });
    }

    // Initialize ports for nodes
    function initializePorts() {
        graph.nodes.forEach(node => {
            // Clear existing ports
            node.ports.top = [];
            node.ports.right = [];
            node.ports.bottom = [];
            node.ports.left = [];

            // Initialize ports based on edges
            graph.edges.forEach(edge => {
                if (edge.source === node.id || edge.target === node.id) {
                    const side = determinePortSide(node, edge);
                    addPortToNode(node, side);
                }
            });
        });
    }

    // Determine which side of the node the port should be on
    function determinePortSide(node, edge) {
        const otherNode = graph.nodes[edge.source === node.id ? edge.target : edge.source];
        const dx = otherNode.x + otherNode.width / 2 - (node.x + node.width / 2);
        const dy = otherNode.y + otherNode.height / 2 - (node.y + node.height / 2);

        if (Math.abs(dx) > Math.abs(dy)) {
            return dx > 0 ? 'right' : 'left';
        } else {
            return dy > 0 ? 'bottom' : 'top';
        }
    }

    // Add a port to the specified side of the node
    function addPortToNode(node, side) {
        const portId = node.ports[side].length;
        const position = calculatePortPosition(node, side, portId);
        node.ports[side].push(position);
        return position;
    }

    // Calculate port position based on side and index
    function calculatePortPosition(node, side, index) {
        const count = node.ports[side].length + 1;
        const spacing = Math.min(12, node[side === 'top' || side === 'bottom' ? 'width' : 'height'] / (count + 1));
        const offset = (index - (count - 1) / 2) * spacing;

        switch (side) {
            case 'top':
                return {
                    x: node.x + node.width / 2 + offset,
                    y: node.y
                };
            case 'right':
                return {
                    x: node.x + node.width,
                    y: node.y + node.height / 2 + offset
                };
            case 'bottom':
                return {
                    x: node.x + node.width / 2 + offset,
                    y: node.y + node.height
                };
            case 'left':
                return {
                    x: node.x,
                    y: node.y + node.height / 2 + offset
                };
        }
    }

    // Check if a point is inside any node or group
    function isPointInsideObstacle(x, y) {
        // Check nodes
        for (const node of graph.nodes) {
            if (x >= node.x && x <= node.x + node.width &&
                y >= node.y && y <= node.y + node.height) {
                return true;
            }
        }

        // Check groups
        for (const group of graph.groups) {
            if (x >= group.x && x <= group.x + group.width &&
                y >= group.y && y <= group.y + group.height) {
                return true;
            }
        }

        return false;
    }

    // Check if a line segment intersects with any obstacle
    function doesLineIntersectObstacle(x1, y1, x2, y2) {
        // Check multiple points along the line
        const steps = 10;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const x = x1 + t * (x2 - x1);
            const y = y1 + t * (y2 - y1);

            if (isPointInsideObstacle(x, y)) {
                return true;
            }
        }

        return false;
    }

    // Calculate orthogonal edge routing with obstacle avoidance
    function calculateOrthogonalPath(source, target, sourcePort, targetPort) {
        const path = [sourcePort];

        // Determine initial direction based on port positions
        const dx = targetPort.x - sourcePort.x;
        const dy = targetPort.y - sourcePort.y;

        // Try different routing strategies
        const strategies = [
            // Strategy 1: Horizontal then vertical
            () => {
                const midX = sourcePort.x + dx / 2;
                return [
                    { x: midX, y: sourcePort.y },
                    { x: midX, y: targetPort.y }
                ];
            },
            // Strategy 2: Vertical then horizontal
            () => {
                const midY = sourcePort.y + dy / 2;
                return [
                    { x: sourcePort.x, y: midY },
                    { x: targetPort.x, y: midY }
                ];
            },
            // Strategy 3: Horizontal-vertical-horizontal (for complex avoidance)
            () => {
                const offset = AVOIDANCE_BUFFER * 2;
                return [
                    { x: sourcePort.x + (dx > 0 ? offset : -offset), y: sourcePort.y },
                    { x: sourcePort.x + (dx > 0 ? offset : -offset), y: targetPort.y + (dy > 0 ? offset : -offset) },
                    { x: targetPort.x, y: targetPort.y + (dy > 0 ? offset : -offset) }
                ];
            },
            // Strategy 4: Vertical-horizontal-vertical (for complex avoidance)
            () => {
                const offset = AVOIDANCE_BUFFER * 2;
                return [
                    { x: sourcePort.x, y: sourcePort.y + (dy > 0 ? offset : -offset) },
                    { x: targetPort.x + (dx > 0 ? offset : -offset), y: sourcePort.y + (dy > 0 ? offset : -offset) },
                    { x: targetPort.x + (dx > 0 ? offset : -offset), y: targetPort.y }
                ];
            }
        ];

        // Try each strategy until we find one that avoids obstacles
        for (const strategy of strategies) {
            const candidatePath = [sourcePort, ...strategy(), targetPort];
            let valid = true;

            // Check each segment for obstacles
            for (let i = 0; i < candidatePath.length - 1; i++) {
                const p1 = candidatePath[i];
                const p2 = candidatePath[i + 1];

                if (doesLineIntersectObstacle(p1.x, p1.y, p2.x, p2.y)) {
                    valid = false;
                    break;
                }
            }

            if (valid) {
                return candidatePath;
            }
        }

        // If all strategies fail, use a simple direct path with extra offset
        const offset = AVOIDANCE_BUFFER * 3;
        return [
            sourcePort,
            { x: sourcePort.x + (dx > 0 ? offset : -offset), y: sourcePort.y },
            { x: sourcePort.x + (dx > 0 ? offset : -offset), y: targetPort.y + (dy > 0 ? offset : -offset) },
            { x: targetPort.x, y: targetPort.y + (dy > 0 ? offset : -offset) },
            targetPort
        ];
    }

    // Auto Layout function
    function autoLayout() {
        // Show loading indicator
        loadingIndicator.style.display = 'block';
        const autoLayoutBtn = document.getElementById('autoLayoutBtn');
        const originalText = autoLayoutBtn.textContent;
        autoLayoutBtn.textContent = "Organizing...";
        autoLayoutBtn.disabled = true;

        // Use setTimeout to allow the UI to update before starting heavy computation
        setTimeout(() => {
            // Shuffle nodes randomly before organizing into groups
            shuffleArray(graph.nodes);

            // Organize nodes by group
            const groupedNodes = [[], [], [], []];
            graph.nodes.forEach(node => {
                groupedNodes[node.group].push(node);
            });

            // Calculate grid dimensions for each group
            const groupWidth = 600;
            const groupHeight = 400;

            // Position groups in quadrants with proper spacing
            graph.groups[0].x = 80;
            graph.groups[0].y = 80;
            graph.groups[1].x = 800;
            graph.groups[1].y = 80;
            graph.groups[2].x = 80;
            graph.groups[2].y = 600;
            graph.groups[3].x = 800;
            graph.groups[3].y = 600;

            // Position nodes within each group in a grid with proper spacing
            for (let g = 0; g < 4; g++) {
                const group = graph.groups[g];
                const nodes = groupedNodes[g];

                // Calculate grid dimensions for this group
                const cols = Math.ceil(Math.sqrt(nodes.length));
                const rows = Math.ceil(nodes.length / cols);

                // Calculate cell size with proper spacing
                const cellWidth = Math.max(NODE_WIDTH + NODE_SPACING, (groupWidth - 40) / cols);
                const cellHeight = Math.max(NODE_HEIGHT + NODE_SPACING, (groupHeight - 40) / rows);

                for (let i = 0; i < nodes.length; i++) {
                    const node = nodes[i];
                    const row = Math.floor(i / cols);
                    const col = i % cols;

                    // Calculate position with proper alignment to grid but with random offset
                    const randomOffsetX = (Math.random() * 20) - 10; // -10 to 10
                    const randomOffsetY = (Math.random() * 20) - 10; // -10 to 10

                    node.x = group.x + 20 + col * cellWidth + randomOffsetX;
                    node.y = group.y + 20 + row * cellHeight + randomOffsetY;

                    // Align to grid
                    node.x = Math.round(node.x / GRID_SIZE) * GRID_SIZE;
                    node.y = Math.round(node.y / GRID_SIZE) * GRID_SIZE;

                    // Ensure nodes stay within canvas
                    node.x = Math.max(10, Math.min(1500 - node.width, node.x));
                    node.y = Math.max(10, Math.min(1100 - node.height, node.y));
                }
            }

            // Calculate group bounds after layout
            calculateGroupBounds();

            // Initialize ports
            initializePorts();

            // Generate orthogonal edges with proper bends and obstacle avoidance
            let totalBends = 0;
            let totalPorts = 0;

            graph.edges.forEach(edge => {
                const source = graph.nodes[edge.source];
                const target = graph.nodes[edge.target];

                // Determine port sides
                const sourceSide = determinePortSide(source, edge);
                const targetSide = determinePortSide(target, edge);

                // Get or create ports
                const sourcePort = addPortToNode(source, sourceSide);
                const targetPort = addPortToNode(target, targetSide);

                edge.sourcePort = sourcePort;
                edge.targetPort = targetPort;

                // Calculate proper orthogonal path with obstacle avoidance
                edge.path = calculateOrthogonalPath(source, target, sourcePort, targetPort);

                // Count bends (each path point except first and last is a bend)
                totalBends += Math.max(0, edge.path.length - 2);
            });

            // Count total ports used
            graph.nodes.forEach(node => {
                totalPorts += node.ports.top.length + node.ports.right.length +
                    node.ports.bottom.length + node.ports.left.length;
            });

            // Update stats
            document.getElementById('bendsCount').textContent = totalBends;
            document.getElementById('portCount').textContent = totalPorts;

            // Update visualization
            updateGraph();

            // Hide loading indicator and restore button
            loadingIndicator.style.display = 'none';
            autoLayoutBtn.textContent = originalText;
            autoLayoutBtn.disabled = false;
        }, 100);
    }

    // Fisher-Yates shuffle algorithm
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // Randomize layout - Fixed to ensure nodes are properly aligned to grid
    function randomizeLayout() {
        // Calculate grid dimensions
        const gridCols = Math.floor(1400 / GRID_SIZE);
        const gridRows = Math.floor(1000 / GRID_SIZE);

        // Create an array to track used grid positions
        const usedPositions = new Set();

        // Shuffle nodes to randomize order
        shuffleArray(graph.nodes);

        graph.nodes.forEach(node => {
            let randomCol, randomRow, positionKey;
            let attempts = 0;
            const maxAttempts = 100; // Prevent infinite loop

            // Find an unused grid position
            do {
                randomCol = Math.floor(Math.random() * gridCols);
                randomRow = Math.floor(Math.random() * gridRows);
                positionKey = `${randomCol},${randomRow}`;
                attempts++;

                // If we've tried too many times, just use any position
                if (attempts >= maxAttempts) break;
            } while (usedPositions.has(positionKey));

            // Mark this position as used
            usedPositions.add(positionKey);

            // Set node position aligned to grid
            node.x = randomCol * GRID_SIZE;
            node.y = randomRow * GRID_SIZE;

            // Ensure nodes stay within canvas
            node.x = Math.max(10, Math.min(1500 - node.width, node.x));
            node.y = Math.max(10, Math.min(1100 - node.height, node.y));
        });

        calculateGroupBounds();

        // Reset bends count and port count
        document.getElementById('bendsCount').textContent = '0';
        document.getElementById('portCount').textContent = '0';

        // Clear paths and ports
        graph.edges.forEach(edge => {
            edge.path = [];
        });

        initializePorts();

        updateGraph();
    }

    // Event listeners for buttons
    document.getElementById('autoLayoutBtn').addEventListener('click', autoLayout);
    document.getElementById('randomizeBtn').addEventListener('click', randomizeLayout);

    // Initialize the graph
    calculateGroupBounds();
    initializePorts();
    initializeGraph();
});
