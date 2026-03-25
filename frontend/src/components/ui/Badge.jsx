// Badge component
// TODO: Reusable badge UI
import React from "react";

export default function Badge({ children, color = "#ff8800" }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "4px 8px",
        borderRadius: 6,
        background: color,
        color: "white",
        fontSize: 12,
        fontWeight: 600,
        marginRight: 6,
      }}
    >
      {children}
    </span>
  );
}
