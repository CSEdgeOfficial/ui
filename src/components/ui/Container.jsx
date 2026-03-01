import React from "react";
import "../../styles/csedge-ui.css";

export function Container({ children, className = "" }) {
  return <div className={"cs-container " + className}>{children}</div>;
}
