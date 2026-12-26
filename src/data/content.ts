// Toàn bộ nội dung trang nằm ở đây. Sửa file này để đổi chữ, dự án, thành viên, liên hệ.
export type Bi = { vi: string; en: string };

export const brand = "Studio";

export const contact = {
  email: "trananhminh110502@gmail.com",
  location: { vi: "Cầu Giấy, Hà Nội · làm việc từ xa", en: "Cau Giay, Hanoi · remote-friendly" },
};

export type IconName = "agent" | "rag" | "cv" | "api" | "web" | "app";

export type Service = { icon: IconName; title: Bi; body: Bi };

// Dịch vụ chia theo nhóm, mỗi nhóm là một cột. Mỗi dịch vụ chỉ nên có một câu ngắn.
export const serviceGroups: { title: Bi; items: Service[] }[] = [
  {
    title: { vi: "Web", en: "Web" },
    items: [
      {
        icon: "web",
        title: { vi: "Website & landing page", en: "Websites & landing pages" },
        body: { vi: "Nhanh, chuẩn mobile, dễ cập nhật nội dung.", en: "Fast, mobile-ready and easy to update." },
      },
      {
        icon: "app",
        title: { vi: "Web app tích hợp AI", en: "Web apps with AI inside" },
        body: { vi: "Dashboard, hệ thống quản trị có AI chạy bên trong.", en: "Dashboards and admin systems with AI built in." },
      },
      {
        icon: "api",
        title: { vi: "Backend & API", en: "Backend & APIs" },
        body: { vi: "Dịch vụ API, tích hợp vào hệ thống sẵn có của bạn.", en: "API services, integrated into your existing systems." },
      },
    ],
  },
  {
    title: { vi: "AI", en: "AI" },
    items: [
      {
        icon: "agent",
        title: { vi: "AI Agent & tự động hoá", en: "AI agents & automation" },
        body: { vi: "Đọc tài liệu, sinh nội dung, tự kiểm tra, có người duyệt.", en: "Read documents, generate content, self-check, with human review." },
      },
      {
        icon: "rag",
        title: { vi: "Chatbot RAG", en: "RAG chatbots" },
        body: { vi: "Trả lời có trích dẫn nguồn từ tài liệu của bạn.", en: "Source-cited answers from your own documents." },
      },
      {
        icon: "cv",
        title: { vi: "Computer Vision", en: "Computer vision" },
        body: { vi: "Nhận diện, tracking thời gian thực, OCR.", en: "Detection, real-time tracking, OCR." },
      },
    ],
  },
];

export type Case = {
  own: boolean;
  color: string;
  kind: string;
  title: Bi;
  summary: Bi;
  points: { vi: string[]; en: string[] };
  flow: string[];
  big: { n: string; label: Bi }[];
  tech: string;
  link?: { href: string; label: Bi };
};

export const cases: Case[] = [
  {
    own: true,
    color: "#ff8a1f",
    kind: "Computer Vision",
    title: { vi: "Food Tracker: Calorie Scanner", en: "Food Tracker: Calorie Scanner" },
    summary: {
      vi: "Nhận diện món ăn từ một bức ảnh, trả về calo và dinh dưỡng; tích hợp vào app đếm calo iOS và Android đang có người dùng thật.",
      en: "Recognises food from one photo and returns calories and nutrition; shipped in a live iOS and Android calorie app with real users.",
    },
    points: {
      vi: [
        "YOLOv8 định vị từng món, CLIP + FAISS nhận diện mở mà không cần huấn luyện lại.",
        "Tự xây và gán nhãn bộ dữ liệu nhiều món trên một ảnh.",
        "Backend FastAPI từ ảnh đến dữ liệu dinh dưỡng.",
      ],
      en: [
        "YOLOv8 localises each dish; CLIP + FAISS identifies it open-set without retraining.",
        "Built and labelled a multi-dish image dataset.",
        "FastAPI backend from photo to nutrition data.",
      ],
    },
    flow: ["Photo", "YOLOv8", "CLIP + FAISS", "Nutrition"],
    big: [
      { n: "0.85", label: { vi: "mAP@0.5", en: "mAP@0.5" } },
      { n: "+13%", label: { vi: "top-1 so với CNN", en: "top-1 vs CNN" } },
    ],
    tech: "YOLOv8, CLIP, FAISS, PyTorch, FastAPI",
    link: {
      href: "https://apps.apple.com/us/app/food-tracker-calorie-scanner/id6737880712",
      label: { vi: "Xem trên App Store", en: "View on App Store" },
    },
  },
  {
    own: true,
    color: "#eab308",
    kind: "Computer Vision",
    title: { vi: "Futsal: phân tích cầu thủ thời gian thực", en: "Futsal: real-time player analytics" },
    summary: {
      vi: "Theo dõi di chuyển cầu thủ futsal từ video trận đấu, kèm minimap chiến thuật trực tiếp.",
      en: "Tracks futsal player movement from match video, with a live tactical minimap.",
    },
    points: {
      vi: [
        "YOLOv8 phát hiện cầu thủ và bóng; ByteTrack giữ danh tính qua các khung hình.",
        "Homography chiếu vị trí lên mặt sân nhìn từ trên xuống.",
        "Dữ liệu tự gán nhãn từ video khách hàng và nguồn bổ sung.",
      ],
      en: [
        "YOLOv8 detects players and ball; ByteTrack keeps identities across frames.",
        "Homography projects positions onto a top-down pitch.",
        "Self-labelled data from client footage and extra sources.",
      ],
    },
    flow: ["Video", "YOLOv8", "ByteTrack", "Minimap"],
    big: [],
    tech: "YOLOv8, ByteTrack, OpenCV, PyTorch, FastAPI",
  },
  {
    own: false,
    color: "#ea580c",
    kind: "AI Agent · VinFast",
    title: { vi: "Nền tảng sinh & kiểm định test case xe điện", en: "EV test case generation & validation platform" },
    summary: {
      vi: "Nền tảng multi-agent nội bộ biến tài liệu yêu cầu thành test case có cấu trúc, truy vết được, đã kiểm định, cho Infotainment, Body, FOTA.",
      en: "An internal multi-agent platform turning requirement documents into structured, traceable, validated test cases for Infotainment, Body and FOTA.",
    },
    points: {
      vi: [
        "Agent trích xuất yêu cầu về JSON schema; agent sinh test case điều phối bằng LangGraph.",
        "Cổng chất lượng lai LLM + rule: độ phủ, truy vết, logic, điều kiện biên, trùng lặp.",
        "Vòng tự sửa và tester duyệt; khi yêu cầu đổi chỉ sinh lại phần bị ảnh hưởng.",
      ],
      en: [
        "Extraction agents normalise requirements to JSON schema; LangGraph orchestrates test generation.",
        "Hybrid LLM + rule quality gate: coverage, traceability, logic, boundaries, duplicates.",
        "Self-repair loop with tester review; only affected cases regenerate when requirements change.",
      ],
    },
    flow: ["Requirement", "Test case", "Validate", "Review"],
    big: [{ n: "3", label: { vi: "mảng phần mềm xe", en: "EV software domains" } }],
    tech: "Python, FastAPI, LangGraph, Gemini API",
  },
  {
    own: false,
    color: "#f59e0b",
    kind: "RAG · Sotatek",
    title: { vi: "BASAO AI: định giá bất động sản", en: "BASAO AI: real estate valuation" },
    summary: {
      vi: "Sản phẩm AI định giá bất động sản cho người mua nhà, nhà đầu tư và thẩm định viên.",
      en: "An AI valuation product for homebuyers, investors and appraisers.",
    },
    points: {
      vi: [
        "Chatbot RAG pháp lý, tài chính trên vài chục văn bản luật, LangGraph + Qdrant.",
        "Chunking theo điều/khoản để giữ nghĩa và trích dẫn chính xác; bảng, hình tìm kiếm được.",
        "LLM + web search tìm bất động sản tương tự để ước tính khoảng giá.",
      ],
      en: [
        "Legal and financial RAG chatbot over dozens of legal documents, LangGraph + Qdrant.",
        "Article/clause-aware chunking for exact citations; tables and figures searchable.",
        "LLM + web search finds comparable properties to estimate price ranges.",
      ],
    },
    flow: ["Docs", "Qdrant", "LangGraph", "Cited answer"],
    big: [],
    tech: "Python, FastAPI, LangGraph, LangChain, OpenAI API, Qdrant, Docker",
  },
];

export const steps: { title: Bi; body: Bi }[] = [
  { title: { vi: "Khảo sát", en: "Discovery" }, body: { vi: "Đọc JD, tài liệu, dữ liệu; chốt mục tiêu và tiêu chí nghiệm thu.", en: "Read the brief, documents and data; agree goals and acceptance criteria." } },
  { title: { vi: "Prototype", en: "Prototype" }, body: { vi: "Demo nhanh trên dữ liệu thật để kiểm chứng hướng đi.", en: "A quick demo on real data to prove the approach." } },
  { title: { vi: "Xây dựng", en: "Build" }, body: { vi: "Phát triển theo sprint, đo chất lượng đầu ra từng vòng.", en: "Sprints with measured output quality each round." } },
  { title: { vi: "Triển khai", en: "Deploy" }, body: { vi: "API FastAPI, Docker, tài liệu, tích hợp hệ thống.", en: "FastAPI service, Docker, docs, integration." } },
  { title: { vi: "Bàn giao", en: "Handover" }, body: { vi: "Mã nguồn, hướng dẫn và hỗ trợ sau bàn giao.", en: "Source code, walkthrough and post-launch support." } },
];

export type Member = {
  initials: string;
  name: string; // để trống: hiển thị "Thành viên thứ hai / Đang cập nhật"
  role: Bi;
  bio?: Bi;
  exp: { org: string; role: Bi }[];
  skills: string[];
  links: { label: string; href: string }[];
};

// Thành viên thứ hai để trống, chờ thông tin thật.
export const team: Member[] = [
  {
    initials: "TM",
    name: "Trần Anh Minh",
    role: { vi: "Co-founder · AI Engineer", en: "Co-founder · AI Engineer" },
    bio: {
      vi: "2 năm kinh nghiệm LLM, AI Agent và Computer Vision. Kỹ sư Điện tử và Tin học, ĐH Khoa học Tự nhiên – ĐHQG Hà Nội.",
      en: "2 years in LLMs, AI agents and computer vision. B.Eng. Electronic Engineering & Informatics, VNU University of Science, Hanoi.",
    },
    exp: [
      { org: "VinFast", role: { vi: "Automation & AI Developer · 06/2026 –", en: "Automation & AI Developer · 06/2026 –" } },
      { org: "Sotatek", role: { vi: "AI Engineer · 10/2024 – 04/2026", en: "AI Engineer · 10/2024 – 04/2026" } },
    ],
    skills: ["LangGraph", "RAG", "Qdrant", "YOLOv8", "FastAPI", "Docker"],
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/minh-tran-015964326/" },
      { label: "GitHub", href: "https://github.com/TranMinh11" },
    ],
  },
  {
    initials: "+",
    name: "",
    role: { vi: "Co-founder", en: "Co-founder" },
    exp: [],
    skills: [],
    links: [],
  },
];

export const stack: [string, string[]][] = [
  ["Web", ["HTML / CSS", "JavaScript", "React", "Next.js", "Responsive design", "REST API", "WebSocket"]],
  ["AI Agents & LLM", ["LangGraph", "LangChain", "Tool calling", "Prompt engineering", "Structured output", "OpenAI API", "Gemini API"]],
  ["RAG & Vector DB", ["Qdrant", "Chroma", "FAISS", "Chunking", "Citations"]],
  ["Computer Vision", ["YOLOv8", "U-Net", "ByteTrack", "CLIP", "OCR", "Pose estimation", "OpenCV"]],
  ["Deep Learning", ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "ResNet-50", "EfficientNet"]],
  ["Backend & Deploy", ["Python", "FastAPI", "Docker", "WebSocket", "Git/GitHub", "Ubuntu"]],
];

export const projectTypes = [
  "Website / Landing page",
  "Web app / Dashboard",
  "Web app + AI",
  "AI Agent / Automation",
  "RAG Chatbot",
  "Computer Vision",
  "API / Integration",
  "Other",
];
export const timelines = ["< 1 month", "1–3 months", "3+ months", "Ongoing"];
