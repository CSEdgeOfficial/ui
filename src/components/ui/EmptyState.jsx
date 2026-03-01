import React from "react";
import "../../styles/csedge-ui.css";

export function EmptyState({
  title = "Nothing here yet",
  message = "Add content to get started.",
  action = null,
  className = "",
}) {
  return (
    <div className={"cs-empty-state " + className}>
      <h3>{title}</h3>
      <p>{message}</p>
      {action ? <div>{action}</div> : null}
    </div>
  );
}
