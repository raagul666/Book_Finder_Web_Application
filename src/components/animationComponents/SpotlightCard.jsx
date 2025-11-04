import React, { useState } from "react";

/**
 * Spotlight Card Component
 */
const SpotlightCard = ({ children, className = "" }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      style={{
        borderRadius: "16px",
        background: "radial-gradient(ellipse at center, #fefefe, #e8f1ff 80%)",
        boxShadow: `
          0 0 28px rgba(150, 160, 230, 0.2),
          ${Math.abs(mousePos.x - 200)}px ${Math.abs(mousePos.y - 200)}px 40px rgba(150, 160, 230, 0.1)
        `,
        padding: "24px",
        transition: "box-shadow .3s, background .3s",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
};

export default SpotlightCard;