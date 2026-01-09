# Image Gallery with Lightbox

React image gallery with full-screen lightbox modal and navigation controls.

## Features

- Responsive grid layout
- Full-screen lightbox modal
- Previous/Next navigation
- Image counter (3 of 12)
- ESC key to close
- Portal rendering

## Technologies

- React 19
- useRef & useImperativeHandle
- createPortal
- HTML5 dialog element

## What I Practiced

- Refs for DOM access and modal control
- Portals for rendering outside component tree
- useImperativeHandle for custom component API
- Parent-child communication
- State management with navigation logic

## Run Project

```bash
npm install
npm run dev
```

## Key Concepts

- Store selected image in state
- Use ref to control modal programmatically
- Render modal with createPortal
- Handle navigation with boundary checks
