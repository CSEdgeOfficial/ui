import React from "react";
import "../../styles/csedge-ui.css";

export function Badge({ children, className = "" }) {
  return <span className={"cs-badge " + className}>{children}</span>;
}
