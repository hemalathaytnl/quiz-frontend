import React from "react";

export default function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="w-full bg-gray-200 h-3 rounded">
      <div className="bg-primary h-3 rounded" style={{ width: `${pct}%` }} />
    </div>
  );
}
