# Orthogonal Graph Layout Tool

A web-based tool for visualizing and automatically organizing graph structures using orthogonal layout algorithms.

## Features

- Visualization of graphs with up to 120 nodes and 180 edges
- Grouping of nodes into 4 distinct categories
- Automatic orthogonal layout with obstacle avoidance
- Manual randomization of node positions
- Real-time statistics (nodes, edges, groups, bends, ports)

## Environment Setup

### Prerequisites

- Modern web browser with JavaScript enabled (Chrome, Firefox, Safari, or Edge)
- No server requirements - runs entirely client-side

### Installation

1. Download or clone the project files
2. Open `index.html` in any modern web browser
3. No additional installation or dependencies required

### Usage

1. Open the application in your browser
2. Click "Randomize Layout" to scatter nodes randomly
3. Click "Auto Layout" to organize nodes using the orthogonal layout algorithm
4. Observe the statistics panel for metrics about the current layout

## Technical Details

- Built with vanilla HTML, CSS, and JavaScript
- Uses absolute positioning for node and edge rendering
- Implements custom orthogonal routing algorithm with obstacle avoidance
- Responsive design that works on various screen sizes

## Browser Compatibility

Compatible with all modern browsers that support:

- CSS Flexbox
- ES6 JavaScript features
- HTML5

## File Structure

project/
├── index.html # Main application file
├── css/
│ └── style.css # Styles for the application
├── js/
│ └── main.js # Main JavaScript functionality
├── README.md # This file
└── DESIGN.md # Design documentation

## Development

To modify the application:

1. Edit `css/style.css` to change the visual styling
2. Edit `js/main.js` to modify the layout algorithms or functionality
3. The main structure remains in `index.html`

The application follows a clean separation of concerns with HTML, CSS, and JavaScript in separate files.
