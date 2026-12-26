"use client";

// Ngôn ngữ nằm ở <html lang>; script trong layout áp dụng lựa chọn đã lưu trước khi vẽ trang.
// Nhãn nút dùng .vi/.en nên không cần state, không lệch khi hydrate.
export const LANG_KEY = "tam-lang";

export default function LangToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.lang === "en" ? "vi" : "en";
    root.lang = next;
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {}
  }

  return (
    <button className="lang" type="button" aria-label="Switch language" onClick={toggle}>
      <span className="vi">EN</span>
      <span className="en">VI</span>
    </button>
  );
}
