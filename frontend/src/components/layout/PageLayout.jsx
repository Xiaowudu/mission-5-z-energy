import React from "react";

const PageLayout = ({ children }) => (
  <div style={{ padding: "2rem", maxWidth: 1200, margin: "0 auto" }}>
    {children}
  </div>
);

export default PageLayout;
