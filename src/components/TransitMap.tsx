// Hình minh hoạ đầu trang: các pipeline AI vẽ như bản đồ tàu điện, gặp nhau ở ga FastAPI/Docker.
type Station = [number, number];
type Label = { x: number; y: number; text: string; anchor?: "start" | "middle" | "end"; dx?: number };

const lines: { color: string; d: string; stations: Station[] }[] = [
  { color: "#ffd29d", d: "M40 230H560", stations: [[40, 230], [120, 230], [195, 230], [420, 230], [560, 230]] },
  { color: "#ffffff", d: "M560 60H390L330 120V202M270 258V330L210 390H40", stations: [[560, 60], [475, 60], [390, 60], [330, 150], [270, 310], [40, 390]] },
  { color: "#ff8a1f", d: "M40 60H210L270 120V202M330 258V330L390 390H560", stations: [[40, 60], [125, 60], [210, 60], [270, 150], [330, 310], [450, 390], [560, 390]] },
];

const labels: Label[] = [
  { x: 32, y: 38, text: "Requirements" },
  { x: 125, y: 94, text: "Extract", anchor: "middle" },
  { x: 210, y: 38, text: "Generate", anchor: "middle", dx: 14 },
  { x: 256, y: 155, text: "Validate", anchor: "end" },
  { x: 344, y: 315, text: "Repair" },
  { x: 450, y: 420, text: "Review", anchor: "middle" },
  { x: 568, y: 420, text: "Test cases", anchor: "end" },
  { x: 390, y: 38, text: "ByteTrack", anchor: "middle", dx: -6 },
  { x: 475, y: 38, text: "YOLOv8", anchor: "middle" },
  { x: 568, y: 38, text: "Video", anchor: "end" },
  { x: 344, y: 155, text: "Homography" },
  { x: 256, y: 315, text: "Minimap", anchor: "end" },
  { x: 32, y: 420, text: "Analytics" },
  { x: 32, y: 262, text: "Docs" },
  { x: 120, y: 262, text: "Chunk", anchor: "middle" },
  { x: 195, y: 262, text: "Qdrant", anchor: "middle" },
  { x: 420, y: 262, text: "LangGraph", anchor: "middle" },
  { x: 568, y: 262, text: "Cited answer", anchor: "end" },
];

export default function TransitMap() {
  return (
    <div className="glass">
      <svg className="map" viewBox="0 0 600 440" role="img" aria-label="AI pipelines drawn as metro lines meeting at a FastAPI and Docker hub">
        {/* Đường ray: pathLength=1 để CSS "vẽ" đường bằng stroke-dashoffset. */}
        <g fill="none" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round">
          {lines.map((l, i) => (
            <path key={l.d} className="rail" d={l.d} stroke={l.color} pathLength={1} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </g>
        <g className="hub">
          <rect className="halo" x={232} y={196} width={136} height={68} rx={34} fill="none" stroke="#ffd29d" strokeWidth={2} />
          <rect x={232} y={196} width={136} height={68} rx={34} fill="#1c1d21" stroke="#ffd29d" strokeWidth={4} />
          <text x={300} y={226} textAnchor="middle" style={{ fontWeight: 700 }}>FastAPI</text>
          <text x={300} y={246} textAnchor="middle" style={{ fill: "#ffd29d" }}>Docker</text>
        </g>
        {lines.map((l) => (
          <g key={l.color} className="st" stroke={l.color}>
            {l.stations.map(([cx, cy], i) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={9} style={{ "--i": i } as React.CSSProperties} />
            ))}
          </g>
        ))}
        {labels.map((t) => (
          <text key={t.text} className="lbl" x={t.x} y={t.y} dx={t.dx} textAnchor={t.anchor ?? "start"}>{t.text}</text>
        ))}
        {/* "Tàu" phát sáng chạy dọc từng tuyến. */}
        {lines.map((l, i) => (
          <g key={`train-${l.color}`} className="train">
            <circle r={12} fill={l.color} opacity={0.3} />
            <circle r={5} fill="#fff7ed" stroke="#111214" strokeWidth={2} />
            <animateMotion dur={`${7 + i}s`} repeatCount="indefinite" path={l.d} />
          </g>
        ))}
      </svg>
    </div>
  );
}
