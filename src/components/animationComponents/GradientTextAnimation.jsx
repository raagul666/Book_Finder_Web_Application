import React from "react";

/**
 * Animated gradient text component
 */
const GradientTextAnimation = ({ text, className = "" }) => {
  return (
    <span
      className={`gradient-text-animated ${className}`}
      style={{
        background: "linear-gradient(90deg, #6251da, #38ead2, #ffb159, #ff6b9d, #6251da)",
        backgroundSize: "300% 300%",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        color: "transparent",
        fontWeight: 600,
        animation: "gradientFlow 8s ease infinite",
      }}
    >
      {text}
    </span>
  );
};

export default GradientTextAnimation;
