import React from "react";
import "../../styles/csedge-ui.css";

export function SectionTitle({ children, className = "" }) {
  return <h2 className={"cs-section-title " + className}>{children}</h2>;
}
