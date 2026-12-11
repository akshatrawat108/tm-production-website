import React, { useRef, useState, useEffect } from 'react';
import './DraggableMarquee.css';

export default function DraggableMarquee({ children, speed = 1 }) {
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  
  const state = useRef({
    position: 0,
    startX: 0,
    startPosition: 0,
    isHovered: false,
    velocity: 0,
    dragLastX: 0,
    dragLastTime: 0
  });

  useEffect(() => {
    let animationFrameId;
    
    const render = () => {
      if (!trackRef.current) return;
      
      const trackWidth = trackRef.current.scrollWidth / 2; // Because we duplicate children
      
      if (!isDragging) {
        // Apply momentum or steady speed
        if (Math.abs(state.current.velocity) > 0.1) {
          state.current.velocity *= 0.95; // friction
          state.current.position -= state.current.velocity;
        } else if (!state.current.isHovered) {
          state.current.position -= speed;
        }
      }
      
      // Loop the marquee seamlessly
      if (state.current.position <= -trackWidth) {
        state.current.position += trackWidth;
      } else if (state.current.position > 0) {
        state.current.position -= trackWidth;
      }
      
      trackRef.current.style.transform = `translateX(${state.current.position}px)`;
      animationFrameId = requestAnimationFrame(render);
    };
    
    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, [speed, isDragging]);

  const onPointerDown = (e) => {
    setIsDragging(true);
    state.current.startX = e.pageX;
    state.current.startPosition = state.current.position;
    state.current.velocity = 0;
    state.current.dragLastX = e.pageX;
    state.current.dragLastTime = Date.now();
    if (containerRef.current) {
      containerRef.current.setPointerCapture(e.pointerId);
    }
  };

  const onPointerMove = (e) => {
    if (!isDragging) return;
    const delta = e.pageX - state.current.startX;
    state.current.position = state.current.startPosition + delta;
    
    // Calculate velocity for momentum
    const now = Date.now();
    const timeDelta = now - state.current.dragLastTime;
    if (timeDelta > 0) {
      state.current.velocity = (e.pageX - state.current.dragLastX) / timeDelta * 16; // rough estimate per frame
    }
    state.current.dragLastX = e.pageX;
    state.current.dragLastTime = now;
  };

  const onPointerUp = (e) => {
    setIsDragging(false);
    if (containerRef.current) {
      containerRef.current.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div 
      className={`draggable-marquee-container ${isDragging ? 'dragging' : ''}`}
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onMouseEnter={() => state.current.isHovered = true}
      onMouseLeave={() => {
        state.current.isHovered = false;
        setIsDragging(false);
      }}
    >
      <div className="draggable-marquee-track" ref={trackRef}>
        {children}
        {children}
      </div>
    </div>
  );
}
