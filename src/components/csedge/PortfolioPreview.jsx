"use client";

import { useMemo } from "react";
import { portfolio } from "../../data/portfolio";
import { renderPortfolioHtml } from "../../lib/csedge/template-renderer";

export function PortfolioPreview(props) {
  const data = props?.data || portfolio;
  const html = useMemo(() => renderPortfolioHtml(data), [JSON.stringify(data)]);
  return <iframe title="Portfolio Preview" srcDoc={html} style={{ width: "100%", minHeight: "80vh", border: "1px solid #2b3242", borderRadius: 12 }} />;
}
