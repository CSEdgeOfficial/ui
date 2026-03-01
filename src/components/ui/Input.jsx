import React from "react";
import "../../styles/csedge-ui.css";

export function Input({ className = "", ...props }) {
  return <input className={"cs-input " + className} {...props} />;
}
