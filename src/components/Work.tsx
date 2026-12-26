"use client";

import { useState } from "react";
import { cases, type Case } from "@/data/content";
import T from "./T";
import Icon from "./Icon";
import { Flow } from "./Chips";

type Filter = "all" | "own" | "ent";

const filters: { id: Filter; vi: string; en: string }[] = [
  { id: "all", vi: "Tất cả", en: "All" },
  { id: "own", vi: "Dự án studio", en: "Studio projects" },
  { id: "ent", vi: "Doanh nghiệp", en: "Enterprise" },
];

function CaseCard({ c }: { c: Case }) {
  return (
    // Thẻ thu gọn chỉ hiện nhãn + tên; di chuột (hoặc chạm / Tab vào thẻ) để mở phần chi tiết.
    <article className="card case" tabIndex={0} style={{ "--c": c.color } as React.CSSProperties}>
      <div className="kind">
        <span className={c.own ? "badge own" : "badge"}>
          {c.own ? <T vi="Dự án studio" en="Studio project" /> : <T vi="Thành viên tham gia" en="Member contribution" />}
        </span>
        <span className="badge">{c.kind}</span>
      </div>
      <div className="title-row">
        <h3><T t={c.title} /></h3>
        <span className="plus" aria-hidden="true" />
      </div>
      <div className="more">
        <div>
          <p><T t={c.summary} /></p>
          <Flow className="pipe" items={c.flow} />
          <ul className="vi">{c.points.vi.map((p) => <li key={p}>{p}</li>)}</ul>
          <ul className="en">{c.points.en.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="tech">Tech: {c.tech}</p>
          {c.big.length > 0 && (
            <div className="nums">
              {c.big.map((b) => (
                <div key={b.n}><b>{b.n}</b><span><T t={b.label} /></span></div>
              ))}
            </div>
          )}
          {c.link && (
            <a className="btn applink" href={c.link.href} target="_blank" rel="noopener noreferrer">
              <T t={c.link.label} />
              <Icon name="external" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Work({ heading }: { heading: React.ReactNode }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [touched, setTouched] = useState(false); // chỉ chạy hiệu ứng đổi lọc sau lần bấm đầu
  const shown = cases.filter((c) => filter === "all" || (filter === "own") === c.own);

  return (
    <>
      <div className="head">
        {heading}
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => { setFilter(f.id); setTouched(true); }}>
              <T vi={f.vi} en={f.en} />
            </button>
          ))}
        </div>
      </div>
      <div key={filter} className={touched ? "cases swap" : "cases"}>
        {shown.map((c) => <CaseCard key={c.title.en} c={c} />)}
      </div>
    </>
  );
}
