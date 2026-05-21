import React, { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: false,
  theme: "default",
  securityLevel: "loose",
});

const cleanMermaidChart = (diagram) => {
  if (!diagram || typeof diagram !== "string") {
    return "";
  }

  let clean = diagram
    .replace(/\\n/g, "\n")     // convert literal \n into real new lines
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .trim();

  if (!clean.startsWith("graph")) {
    clean = `graph TD\n${clean}`;
  }

  return clean;
};

const sanitizeLabels = (diagram) => {
  if (!diagram) return "";

  return diagram.replace(/\[(.*?)\]/g, (_, label) => {
    const safeLabel = label
      .replace(/[\/:;"'(){}]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    return `[${safeLabel}]`;
  });
};

function MermaidSetup({ diagram }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!diagram || !containerRef.current) return;

    const renderDiagram = async () => {
      try {
        containerRef.current.innerHTML = "";

        const uniqueId = `mermaid-${Math.random()
          .toString(36)
          .substring(2, 9)}`;

        const safeChart = sanitizeLabels(cleanMermaidChart(diagram));

        const { svg } = await mermaid.render(uniqueId, safeChart);
        containerRef.current.innerHTML = svg;
      } catch (error) {
        console.error("Mermaid render failed:", error);
        containerRef.current.innerHTML = `
          <div style="
            padding:12px;
            border:1px solid #fecaca;
            background:#fef2f2;
            color:#b91c1c;
            border-radius:12px;
            font-weight:500;
          ">
            Diagram could not be rendered for this topic.
          </div>
        `;
      }
    };

    renderDiagram();
  }, [diagram]);

  return (
    <div className="bg-white border rounded-lg p-4 overflow-x-auto">
      <div ref={containerRef} />
    </div>
  );
}

export default MermaidSetup;