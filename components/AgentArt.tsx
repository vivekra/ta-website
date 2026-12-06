/**
 * Hero artwork: agents talking to agents through the AI deployment platform.
 * A globe (compute everywhere) with orbits, ArimaLite at the centre as the hub, four agents
 * passing messages through it, and three outcome chips: lower cost, less time, accurate data.
 * Transparent background with theme variables (--art-*): sits on the white page in light mode and on the navy page in dark mode; the globe stays a dark sphere. No invented numbers.
 */
const AGENTS = [
  { x: 20, y: 70, name: "Agent A", role: "Research", c: "var(--logo-blue)" },
  { x: 452, y: 50, name: "Agent B", role: "Analysis", c: "var(--logo-red)" },
  { x: 462, y: 270, name: "Agent C", role: "Decision", c: "var(--logo-blue)" },
  { x: 14, y: 280, name: "Agent D", role: "Action", c: "rgb(var(--art-amber))" },
];
const HUB = { x: 280, y: 200 };

export function AgentArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 500" className={className} role="img" aria-label="Agents exchanging messages through the ArimaLite AI deployment platform over a globe, with lower cost, less time and accurate data as outcomes" xmlns="http://www.w3.org/2000/svg" fontFamily="var(--font-sans), sans-serif">
      <defs>
        <radialGradient id="aa-globe" cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#1d4a8f" />
          <stop offset="0.6" stopColor="#0d2a5c" />
          <stop offset="1" stopColor="#081a3d" />
        </radialGradient>
        <clipPath id="aa-clip"><circle cx={HUB.x} cy={HUB.y} r="118" /></clipPath>
      </defs>

      {/* stars */}
      {[[40,30],[120,20],[210,40],[360,24],[520,30],[540,150],[30,200],[60,430],[330,470],[250,455],[530,420]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" fill="var(--logo-blue)" opacity="0.5" />
      ))}

      {/* globe */}
      <circle cx={HUB.x} cy={HUB.y} r="118" fill="url(#aa-globe)" />
      <g clipPath="url(#aa-clip)" fill="none" stroke="#5aa9ff" strokeOpacity="0.35" strokeWidth="1">
        <ellipse cx={HUB.x} cy={HUB.y} rx="118" ry="40" />
        <ellipse cx={HUB.x} cy={HUB.y} rx="118" ry="80" />
        <ellipse cx={HUB.x} cy={HUB.y} rx="40" ry="118" />
        <ellipse cx={HUB.x} cy={HUB.y} rx="80" ry="118" />
        <line x1={HUB.x - 118} y1={HUB.y} x2={HUB.x + 118} y2={HUB.y} />
        <line x1={HUB.x} y1={HUB.y - 118} x2={HUB.x} y2={HUB.y + 118} />
      </g>
      {/* city lights */}
      {[[230,150],[250,175],[310,140],[335,165],[240,235],[320,250],[290,280],[205,205],[350,215],[270,120]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill="#ffd9a0" opacity="0.9" />
      ))}
      <circle cx={HUB.x} cy={HUB.y} r="118" fill="none" stroke="#5aa9ff" strokeOpacity="0.7" strokeWidth="1.5" />

      {/* orbits */}
      <ellipse cx={HUB.x} cy={HUB.y} rx="235" ry="82" transform={`rotate(-18 ${HUB.x} ${HUB.y})`} fill="none" stroke="var(--logo-blue)" strokeOpacity="0.55" strokeWidth="1.5" />
      <ellipse cx={HUB.x} cy={HUB.y} rx="225" ry="70" transform={`rotate(22 ${HUB.x} ${HUB.y})`} fill="none" stroke="var(--logo-red)" strokeOpacity="0.8" strokeWidth="1.5" />
      <ellipse cx={HUB.x} cy={HUB.y} rx="205" ry="150" transform={`rotate(-50 ${HUB.x} ${HUB.y})`} fill="none" stroke="rgb(var(--art-amber))" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 6" />

      {/* messages: agent to hub */}
      {AGENTS.map((a) => {
        const ax = a.x + 47, ay = a.y + 24;
        const mx = (ax + HUB.x) / 2, my = (ay + HUB.y) / 2 - 30;
        return (
          <g key={a.name}>
            <path d={`M${ax} ${ay} Q${mx} ${my} ${HUB.x} ${HUB.y}`} fill="none" stroke={a.c} strokeWidth="1.6" strokeDasharray="5 5" />
            <circle cx={mx * 0.5 + ((ax + HUB.x) / 2) * 0.5} cy={my * 0.5 + ((ay + HUB.y) / 2) * 0.5} r="3.5" fill={a.c} />
          </g>
        );
      })}

      {/* hub */}
      <g>
        <rect x={HUB.x - 54} y={HUB.y - 20} width="108" height="40" rx="3" fill="#0b4a9e" stroke="#9cc9ff" strokeWidth="1.2" />
        <text x={HUB.x} y={HUB.y - 2} textAnchor="middle" fontSize="13" fontWeight="600" fill="#fff">ArimaLite</text>
        <text x={HUB.x} y={HUB.y + 12} textAnchor="middle" fontSize="9.5" fill="#bcd7ff">AI deployment platform</text>
      </g>

      {/* agents */}
      {AGENTS.map((a) => (
        <g key={a.name} transform={`translate(${a.x} ${a.y})`}>
          <rect width="94" height="48" rx="3" fill="rgb(var(--art-card))" stroke={a.c} strokeOpacity="0.8" strokeWidth="1.2" />
          <rect x="10" y="12" width="12" height="12" fill={a.c} />
          <circle cx="16" cy="18" r="3" fill="rgb(var(--art-card))" />
          <text x="30" y="22" fontSize="12" fontWeight="600" fill="rgb(var(--art-text))">{a.name}</text>
          <text x="10" y="39" fontSize="10" fill="rgb(var(--art-dim))">{a.role}</text>
        </g>
      ))}

      {/* outcomes */}
      {[
        { x: 20, t: "Lower cost", d: "right-sized compute" },
        { x: 198, t: "Less time", d: "deploy in minutes" },
        { x: 376, t: "Accurate data", d: "same context, every agent" },
      ].map((c) => (
        <g key={c.t} transform={`translate(${c.x} 396)`}>
          <rect width="164" height="76" rx="3" fill="rgb(var(--art-card))" stroke="rgb(var(--art-stroke))" />
          <rect x="0" y="0" width="4" height="76" fill="var(--logo-blue)" />
          <path d="M16 24l5 5 9-10" fill="none" stroke="#22a559" strokeWidth="2.2" />
          <text x="40" y="29" fontSize="13.5" fontWeight="600" fill="rgb(var(--art-text))">{c.t}</text>
          <text x="16" y="52" fontSize="10.5" fill="rgb(var(--art-dim))">{c.d}</text>
          <rect x="16" y="60" width="132" height="4" fill="rgb(var(--art-track))" />
          <rect x="16" y="60" width="92" height="4" fill="var(--logo-blue)" />
        </g>
      ))}
    </svg>
  );
}
