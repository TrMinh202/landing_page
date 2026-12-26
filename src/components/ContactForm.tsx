"use client";

import { useState, type FormEvent } from "react";
import { contact, projectTypes, timelines } from "@/data/content";
import T from "./T";

const isVi = () => document.documentElement.lang !== "en";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [type, setType] = useState(projectTypes[0]);
  const [time, setTime] = useState(timelines[0]);
  const [message, setMessage] = useState("");
  const [body, setBody] = useState("");
  const [note, setNote] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    setBody(`Name: ${name}\nCompany: ${company || "-"}\nProject type: ${type}\nTimeline: ${time}\n\n${message}`);
    setNote(isVi() ? `Sao chép rồi gửi tới ${contact.email}` : `Copy it and send to ${contact.email}`);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setNote(isVi() ? "Đã sao chép." : "Copied.");
    } catch {
      setNote(isVi() ? "Không sao chép được, hãy bôi đen để copy." : "Copy blocked, select the text instead.");
    }
  }

  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent("Project inquiry: " + type)}&body=${encodeURIComponent(body)}`;

  return (
    <form onSubmit={submit}>
      <label>
        <span><T vi="Tên của bạn" en="Your name" /></span>
        <input id="fname" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        <span><T vi="Công ty" en="Company" /></span>
        <input id="fco" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
      </label>
      <label>
        <span><T vi="Loại dự án" en="Project type" /></span>
        <select id="ftype" value={type} onChange={(e) => setType(e.target.value)}>
          {projectTypes.map((p) => <option key={p}>{p}</option>)}
        </select>
      </label>
      <label>
        <span><T vi="Thời gian mong muốn" en="Timeline" /></span>
        <select id="ftime" value={time} onChange={(e) => setTime(e.target.value)}>
          {timelines.map((p) => <option key={p}>{p}</option>)}
        </select>
      </label>
      <label className="full">
        <span><T vi="Mô tả dự án hoặc dán JD" en="Project brief or paste the JD" /></span>
        <textarea id="fmsg" required value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <div className="row full">
        <button className="btn" type="submit"><T vi="Tạo yêu cầu" en="Prepare request" /></button>
      </div>
      {body && (
        <div className="out">
          <pre>{body}</pre>
          <div className="row">
            <button className="btn" type="button" onClick={copy}><T vi="Sao chép" en="Copy" /></button>
            <a className="btn line" href={mailto}><T vi="Mở trong email" en="Open in email" /></a>
            <span className="msg" aria-live="polite">{note}</span>
          </div>
        </div>
      )}
    </form>
  );
}
