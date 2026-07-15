// Minimalist inline-SVG diagrams, one per EnterpriseAnalytics card, each
// depicting the actual concept/algorithm the card describes rather than a
// generic stock photo — consistent with this codebase's existing pattern of
// hand-rolled SVG visuals (see the Insights prototype's BarChart/DonutChart).

export function OrchestrationGraphic() {
  const satellites = [
    { x: 40, y: 40, label: 'CRM' },
    { x: 220, y: 40, label: 'ERP' },
    { x: 40, y: 160, label: 'Data' },
    { x: 220, y: 160, label: 'API' },
  ]
  return (
    <svg viewBox="0 0 260 200" className="h-full w-full" role="img" aria-label="Diagram of a central AI hub orchestrating CRM, ERP, data, and API systems">
      {satellites.map((s) => (
        <line
          key={s.label}
          x1="130"
          y1="100"
          x2={s.x}
          y2={s.y}
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="1.5"
        />
      ))}
      {satellites.map((s) => (
        <g key={s.label}>
          <circle cx={s.x} cy={s.y} r="20" className="fill-white/10" stroke="currentColor" strokeOpacity="0.35" />
          <text x={s.x} y={s.y + 4} textAnchor="middle" className="fill-white/70 text-[9px]">
            {s.label}
          </text>
        </g>
      ))}
      <circle cx="130" cy="100" r="32" className="fill-brand-blue/20" stroke="currentColor" />
      <text x="130" y="105" textAnchor="middle" className="fill-white text-xs font-medium">
        AI
      </text>
    </svg>
  )
}

export function PipelineGraphic() {
  const steps = [
    { x: 24, label: 'Trigger', shape: 'circle' as const },
    { x: 96, label: 'Process', shape: 'rect' as const },
    { x: 176, label: 'Review', shape: 'dashed' as const },
    { x: 248, label: 'Done', shape: 'circle' as const },
  ]
  return (
    <svg viewBox="0 0 272 80" className="h-full w-full" role="img" aria-label="Diagram of an automated pipeline: trigger, process, human review, complete">
      <line x1="24" y1="40" x2="248" y2="40" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
      {steps.map((s) => (
        <g key={s.label}>
          {s.shape === 'rect' && (
            <rect x={s.x - 18} y="24" width="36" height="32" rx="8" className="fill-white/10" stroke="currentColor" strokeOpacity="0.35" />
          )}
          {s.shape === 'dashed' && (
            <rect
              x={s.x - 18}
              y="24"
              width="36"
              height="32"
              rx="8"
              className="fill-white/10"
              stroke="currentColor"
              strokeOpacity="0.5"
              strokeDasharray="4 3"
            />
          )}
          {s.shape === 'circle' && (
            <circle cx={s.x} cy="40" r="16" className="fill-brand-blue/20" stroke="currentColor" strokeOpacity="0.5" />
          )}
          <text x={s.x} y="70" textAnchor="middle" className="fill-white/70 text-[9px]">
            {s.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function ForecastGraphic() {
  return (
    <svg viewBox="0 0 260 140" className="h-full w-full" role="img" aria-label="Line chart showing historical data transitioning into a forecasted projection">
      <polygon
        points="150,90 180,70 210,78 240,50 240,100 150,100"
        className="fill-brand-blue/15"
      />
      <polyline
        points="10,110 45,95 80,100 115,80 150,90"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <polyline
        points="150,90 180,70 210,78 240,50"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <circle cx="150" cy="90" r="3" className="fill-brand-blue" />
      <line x1="150" y1="20" x2="150" y2="115" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="3 3" />
      <text x="150" y="130" textAnchor="middle" className="fill-white/50 text-[9px]">
        today
      </text>
    </svg>
  )
}
