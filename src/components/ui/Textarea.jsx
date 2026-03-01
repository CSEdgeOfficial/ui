import React from "react";
import "../../styles/csedge-ui.css";

export function Textarea({ className = "", ...props }) {
  return <textarea className={"cs-textarea " + className} {...props} />;
}
