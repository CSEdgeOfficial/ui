import React from "react";
import "../../styles/csedge-ui.css";

export function Button({ children, className = "", ...props }) {
  return <button className={"cs-btn " + className} {...props}>{children}</button>;
}
