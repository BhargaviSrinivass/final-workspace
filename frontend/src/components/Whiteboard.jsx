import React, { useState, useRef } from 'react';
import Toolbar from './Toolbar';
import PropertiesPanel from './PropertiesPanel';
import Canvas from './Canvas';
import StatusBar from './StatusBar';
import TextInput from './TextInput';
import VoiceChat from './VoiceChat';
import ChatPage from './ChatPage';
import { useWhiteboardState } from '../hooks/useWhiteboardState';
import { useSocket } from '../hooks/useSocket';
import { useCanvasSize } from '../hooks/useCanvasSize';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';

const Whiteboard = () => {
  const containerRef = useRef(null);
  const canvasSize = useCanvasSize(containerRef);

  const {
    tool, setTool, color, setColor, strokeWidth, setStrokeWidth, shapes, setShapes,
    currentShape, setCurrentShape, selectedShapeId, setSelectedShapeId, history,
    historyIndex, setHistory, setHistoryIndex, isDrawing, setIsDrawing, isTyping,
    setIsTyping, textInput, setTextInput, textPosition, setTextPosition, dragOffset,
    setDragOffset, resizeHandle, setResizeHandle, showProperties, setShowProperties,
    undo, redo, clearCanvas, deleteSelected, saveToHistory
  } = useWhiteboardState();

  const {
    socket,
    isConnected, connectedUsers, userCursors, userDrawings,
    sendCursorMovement, sendShapeUpdate, sendDrawingState
  } = useSocket(setShapes, setHistory, setHistoryIndex);

  // State to control the visibility of the voice chat panel
  const [isVoiceChatVisible, setIsVoiceChatVisible] = useState(false);
  // State to control the visibility of the chat page
  const [isChatVisible, setIsChatVisible] = useState(false);
  const roomId = 'main-workspace'; // Use actual workspace ID from your app's state or URL

  useKeyboardShortcuts({
    undo,
    redo,
    deleteSelected,
    isTyping,
    selectedShapeId,
    textInput
  });

  const updateSelectedShapeProperty = (property, value) => {
    if (!selectedShapeId) return;
    setShapes(prev => prev.map(shape => {
      if (shape.id === selectedShapeId) {
        const updatedShape = { ...shape, [property]: value };
        sendShapeUpdate('update', { shape: updatedShape });
        return updatedShape;
      }
      return shape;
    }));
  };

  const getSelectedShape = () => shapes.find(shape => shape.id === selectedShapeId);

  const handleSuggestion = (action) => {
    // Your existing suggestion logic...
    console.log('Suggestion action:', action);
  };

  const handleAIClick = () => {
    // Navigate to board.html
    window.location.href = '/board.html';
  };

  // If chat is visible, render the ChatPage component
  if (isChatVisible) {
    return (
      <ChatPage
        socket={socket}
        roomId={roomId}
        connectedUsers={connectedUsers}
        onBack={() => setIsChatVisible(false)}
      />
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100" ref={containerRef}>
      <Toolbar
        tool={tool}
        setTool={setTool}
        color={color}
        setColor={setColor}
        strokeWidth={strokeWidth}
        setStrokeWidth={setStrokeWidth}
        undo={undo}
        redo={redo}
        clearCanvas={clearCanvas}
        showProperties={showProperties}
        setShowProperties={setShowProperties}
        selectedShape={getSelectedShape()}
        historyIndex={historyIndex}
        historyLength={history.length}
        isConnected={isConnected}
        connectedUsers={connectedUsers}
      />

      <PropertiesPanel
        show={showProperties && getSelectedShape()}
        selectedShape={getSelectedShape()}
        updateSelectedShapeProperty={updateSelectedShapeProperty}
        deleteSelected={deleteSelected}
        canvasSize={canvasSize}
        onSuggestion={handleSuggestion}
      />

      <div className="flex-1 relative">
        <Canvas
          canvasSize={canvasSize}
          tool={tool}
          setTool={setTool}
          color={color}
          strokeWidth={strokeWidth}
          shapes={shapes}
          setShapes={setShapes}
          currentShape={currentShape}
          setCurrentShape={setCurrentShape}
          selectedShapeId={selectedShapeId}
          setSelectedShapeId={setSelectedShapeId}
          isDrawing={isDrawing}
          setIsDrawing={setIsDrawing}
          dragOffset={dragOffset}
          setDragOffset={setDragOffset}
          resizeHandle={resizeHandle}
          setResizeHandle={setResizeHandle}
          setTextPosition={setTextPosition}
          setIsTyping={setIsTyping}
          setTextInput={setTextInput}
          setShowProperties={setShowProperties}
          saveToHistory={saveToHistory}
          sendCursorMovement={sendCursorMovement}
          sendShapeUpdate={sendShapeUpdate}
          sendDrawingState={sendDrawingState}
          userDrawings={userDrawings}
          userCursors={userCursors}
          connectedUsers={connectedUsers}
        />

        {/* Communication Buttons - Bottom Right */}
        <div className="absolute bottom-6 right-6 z-40 flex flex-col gap-3">
          {/* AI Assistant Button - NEW */}
          <button
            onClick={handleAIClick}
            className="
              flex items-center justify-center w-14 h-14 rounded-full shadow-lg 
              bg-gradient-to-r from-purple-500 to-indigo-600 text-white 
              hover:from-purple-600 hover:to-indigo-700
              transition-all duration-300 transform hover:scale-110 hover:shadow-xl
            "
            title="AI Assistant"
          >
            <span className="text-xl" role="img" aria-label="AI icon">
              🤖
            </span>
            
            {/* Active indicator */}
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full ring-2 ring-white"></span>
          </button>

          {/* Voice Chat Button */}
          <button
            onClick={() => setIsVoiceChatVisible(prev => !prev)}
            className={`
              relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg 
              transition-all duration-300 transform hover:scale-110 hover:shadow-xl
              ${isVoiceChatVisible 
                ? 'bg-blue-500 text-white ring-4 ring-blue-200' 
                : 'bg-white text-gray-700 hover:bg-blue-50'
              }
            `}
            title={isVoiceChatVisible ? "Close Voice Chat" : "Open Voice Chat"}
          >
            <span className="text-xl" role="img" aria-label="voice chat icon">
              {isVoiceChatVisible ? '🔊' : '🎤'}
            </span>
            
            {/* Active indicator */}
            {isVoiceChatVisible && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full ring-2 ring-white"></span>
            )}
          </button>

          {/* Chat Button */}
          <button
            onClick={() => setIsChatVisible(true)}
            className="
              flex items-center justify-center w-14 h-14 rounded-full shadow-lg 
              bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600
              transition-all duration-300 transform hover:scale-110 hover:shadow-xl
            "
            title="Open Chat"
          >
            <span className="text-xl" role="img" aria-label="chat icon">
              💬
            </span>
            
            {/* Notification badge for new messages */}
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-400 rounded-full ring-2 ring-white"></span>
          </button>
        </div>

        {/* Voice Chat Component */}
        <VoiceChat
          socket={socket}
          roomId={roomId}
          isVisible={isVoiceChatVisible}
          position="bottom-right"
        />
      </div>

      <TextInput
        isVisible={isTyping}
        value={textInput}
        onChange={setTextInput}
        position={textPosition}
        color={color}
        strokeWidth={strokeWidth}
        onComplete={(text) => {
          if (text.trim()) {
            const newTextShape = {
              id: Date.now().toString(),
              type: 'text',
              x: textPosition.x,
              y: textPosition.y,
              text: text,
              color: color,
              fontSize: strokeWidth * 4,
              fontFamily: 'Arial'
            };
            setShapes(prev => [...prev, newTextShape]);
            sendShapeUpdate('add', { shape: newTextShape });
            saveToHistory();
          }
          setIsTyping(false);
          setTextInput('');
        }}
        onCancel={() => {
          setIsTyping(false);
          setTextInput('');
        }}
      />

      <StatusBar isConnected={isConnected} connectedUsers={connectedUsers} />
    </div>
  );
};

export default Whiteboard;