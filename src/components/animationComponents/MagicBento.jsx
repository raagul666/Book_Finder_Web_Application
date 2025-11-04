import React, { useState } from "react";

/**
 * Magic Bento Layout Component
 * Interactive grid layout
 */
const MagicBento = ({ cards = [] }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "2em",
        padding: "2em 0",
      }}
    >
      {cards.map((card, i) => (
        <div
          key={i}
          onMouseEnter={() => setHoveredIdx(i)}
          onMouseLeave={() => setHoveredIdx(null)}
          style={{
            borderRadius: "18px",
            background:
              hoveredIdx === i
                ? "linear-gradient(135deg, #c8b6ff 0%, #9d8be8 100%)"
                : "#dacefd",
            boxShadow:
              hoveredIdx === i
                ? "0 8px 32px #b6d2fc"
                : "0 2px 22px #e3eefe",
            padding: "1.8em",
            transition: "all .3s cubic-bezier(0.23, 1, 0.320, 1)",
            cursor: "pointer",
            transform:
              hoveredIdx === i ? "translateY(-4px) scale(1.03)" : "translateY(0) scale(1)",
          }}
        >
          <h5
            style={{
              fontSize: "1.1em",
              fontWeight: 600,
              margin: 0,
              color: hoveredIdx === i ? "#fff" : "#333",
              transition: "color .3s",
            }}
          >
            {card.title}
          </h5>
          {card.description && (
            <p
              style={{
                fontSize: "0.9em",
                marginTop: "0.5em",
                color: hoveredIdx === i ? "rgba(255,255,255,0.9)" : "#666",
                transition: "color .3s",
              }}
            >
              {card.description}
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

export default MagicBento;