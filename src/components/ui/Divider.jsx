import React from "react";
import "../../styles/csedge-ui.css";

export function Divider({ className = "" }) {
  return <hr className={"cs-divider " + className} />;
}
