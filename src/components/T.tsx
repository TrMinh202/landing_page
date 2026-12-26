import type { Bi } from "@/data/content";

// Hiển thị cả hai ngôn ngữ; CSS ẩn ngôn ngữ không được chọn (theo <html lang>).
export default function T({ t, vi, en }: { t?: Bi; vi?: string; en?: string }) {
  return (
    <>
      <span className="vi">{t?.vi ?? vi}</span>
      <span className="en">{t?.en ?? en}</span>
    </>
  );
}
