import React from "react";

export function Stack({ children, gap = 12, className = "", style = {} }) {
  return <div className={className} style={{ display: "grid", gap, ...style }}>{children}</div>;
}
