import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-body", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-head", subsets: ["latin", "vietnamese"], weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  title: "Studio · Web & AI",
  description:
    "Studio làm website, web app và giải pháp AI (AI Agent, chatbot RAG, Computer Vision) cho doanh nghiệp, từ giao diện, backend đến mô hình AI, triển khai và bàn giao trọn gói.",
};

// Áp dụng ngôn ngữ đã lưu trước lần vẽ đầu tiên để không bị nháy chữ.
const langScript = `(function(){try{var l=localStorage.getItem("tam-lang");if(l==="en"||l==="vi")document.documentElement.lang=l}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
