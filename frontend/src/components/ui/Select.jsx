// Select component
// TODO: Reusable select UI
import React from "react";

export default function Select({ label, value, onChange, options }) {
  return (
    <div style={{ marginBottom: 12 }}>
      {label && (
        <label style={{ display: "block", marginBottom: 4 }}>{label}</label>
      )}

      <select
        value={value}
        onChange={onChange}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #ccc",
          width: "100%",
        }}
      >
        {options.map((opt) => (
          <option key={opt.key || opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
