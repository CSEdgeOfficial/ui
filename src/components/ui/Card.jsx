import React from "react";
import "../../styles/csedge-ui.css";

export function Card({ children, className = "" }) {
  return <div className={"cs-card " + className}>{children}</div>;
}
