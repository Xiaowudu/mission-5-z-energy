import React from "react";

const Button = ({ children, ...props }) => (
  <button
    style={{
      padding: "0.5rem 1rem",
      borderRadius: 4,
      border: "1px solid #ccc",
      background: "#eee",
      cursor: "pointer",
    }}
    {...props}
  >
    {children}
  </button>
);

export default Button;
