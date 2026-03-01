import React from "react";
import "../../styles/csedge-ui.css";

export function StatCard({ label, value, helper, className = "" }) {
  return (
    <div className={"cs-stat-card " + className}>
      <div className="cs-stat-label">{label}</div>
      <div className="cs-stat-value">{value}</div>
      {helper ? <div className="cs-stat-helper">{helper}</div> : null}
    </div>
  );
}
