import React, { useState } from "react";

/**
 * Bounce Cards Component
 * Spring-like bounce animation on interaction
 */
const BounceCards = ({ items = [], onSelect = null }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          onMouseEnter={() => setHoveredIdx(idx)}
          onMouseLeave={() => setHoveredIdx(null)}
          style={{
            transform: hoveredIdx === idx ? "scale(1.12) translateY(-8px)" : "scale(1) translateY(0)",
            transition: "transform 0.4s cubic-bezier(.68, -.6, .32, 1.6)",
            cursor: "pointer",
          }}
          onClick={() => onSelect && onSelect(item)}
        >
          {item}
        </div>
      ))}
    </div>
  );
};

export default BounceCards;