import { Fragment } from "react";

export default function Chips({ items }: { items: string[] }) {
  return <div className="chips">{items.map((x) => <span key={x}>{x}</span>)}</div>;
}

// Chuỗi các bước nối bằng mũi tên, ví dụ: Photo → YOLOv8 → CLIP.
export function Flow({ items, className }: { items: string[]; className: string }) {
  return (
    <div className={className}>
      {items.map((x, i) => (
        <Fragment key={x}>
          {i > 0 && <em>→</em>}
          <span>{x}</span>
        </Fragment>
      ))}
    </div>
  );
}
