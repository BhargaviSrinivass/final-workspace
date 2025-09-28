import React, { useRef, useEffect } from 'react';
import { useCanvasDrawing } from '../hooks/useCanvasDrawing';
import { useCanvasRendering } from '../hooks/useCanvasRendering';

const Canvas = ({
  canvasSize,
  tool,
  setTool,
  color,
  strokeWidth,
  shapes,
  setShapes,
  currentShape,
  setCurrentShape,
  selectedShapeId,
  setSelectedShapeId,
  isDrawing,
  setIsDrawing,
  dragOffset,
  setDragOffset,
  resizeHandle,
  setResizeHandle,
  setTextPosition,
  setIsTyping,
  setTextInput,
  setShowProperties,
  saveToHistory,
  sendCursorMovement,
  sendShapeUpdate,
  sendDrawingState,
  userDrawings,
  userCursors,
  connectedUsers
}) => {
  const canvasRef = useRef(null);

  const {
    startDrawing,
    draw,
    stopDrawing
  } = useCanvasDrawing({
    canvasRef,
    canvasSize,
    tool,
    setTool,
    color,
    strokeWidth,
    shapes,
    setShapes,
    currentShape,
    setCurrentShape,
    selectedShapeId,
    setSelectedShapeId,
    isDrawing,
    setIsDrawing,
    dragOffset,
    setDragOffset,
    resizeHandle,
    setResizeHandle,
    setTextPosition,
    setIsTyping,
    setTextInput,
    setShowProperties,
    saveToHistory,
    sendCursorMovement,
    sendShapeUpdate,
    sendDrawingState
  });

  // Render canvas
  useCanvasRendering({
    canvasRef,
    canvasSize,
    shapes,
    currentShape,
    selectedShapeId,
    tool,
    userDrawings,
    userCursors,
    connectedUsers
  });

  const getCursorStyle = () => {
    switch(tool) {
      case 'select': return 'default';
      case 'pencil': return 'crosshair';
      case 'rectangle': return 'crosshair';
      case 'circle': return 'crosshair';
      case 'line': return 'crosshair';
      case 'text': return 'text';
      default: return 'crosshair';
    }
  };

  return (
    <canvas 
      ref={canvasRef} 
      width={canvasSize.width} 
      height={canvasSize.height}
      className="absolute inset-0 bg-white"
      style={{ cursor: getCursorStyle() }}
      onMouseDown={startDrawing} 
      onMouseMove={draw} 
      onMouseUp={stopDrawing} 
      onMouseLeave={stopDrawing} 
    />
  );
};

export default Canvas;