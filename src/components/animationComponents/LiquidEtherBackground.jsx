import React from "react";

/**
 * Liquid Ether Background (fluid cyan gradient)
 */
const LiquidEtherBackground = ({ children }) => (
  <div
    style={{
      background: "radial-gradient(ellipse at center, #c6fff3 0%, #00b3ff 70%, #0088cc 100%)",
      minHeight: "100vh",
      position: "relative",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse at 20% 50%, rgba(255,255,255,0.1), transparent 60%)",
        animation: "drift 15s ease-in-out infinite",
      }}
    />
    <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
  </div>
);

export default LiquidEtherBackground;