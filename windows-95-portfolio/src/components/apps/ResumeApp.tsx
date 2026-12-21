import React from "react";
import { Download, Mail, Phone, Linkedin, Github, Printer, FileText, ExternalLink } from "lucide-react";

const PDF_RESUME_URL = "/karan-gade-resume.pdf";

const resumeText = `KARAN GADE
Full Stack Web & Mobile Developer (MERN, React Native) | AI-Integrated Applications
gadekaran24@gmail.com | +91 8446726903 | https://portfolio-karan-gade.vercel.app/
LinkedIn: https://www.linkedin.com/in/karan-gade-998087321/
GitHub: https://github.com/KaranGade24/

PROFESSIONAL SUMMARY
Full Stack Web & Mobile Developer with a B.E. in Electronics & Telecommunication Engineering, a web development internship, and hands-on experience shipping full-stack MERN applications. Experienced with React/Vite frontends, Node.js/Express APIs, MongoDB data modeling, JWT authentication, Socket.IO, WebRTC, and React Native (Expo). Recently building AI-powered products with LangGraph, LangChain, and Google Gemini, including tool-using agents, streamed responses, and voice-driven billing. Comfortable owning projects end to end, from design through deployment.

SKILLS
Languages: C, C++, Python, JavaScript (ES6+)
Frontend & Mobile: React.js, React Native, Expo Router, NativeWind, Tailwind CSS, Vite, React Router, i18next, EJS, HTML5, CSS3, Bootstrap
Backend & Databases: Node.js, Express.js, REST APIs, MongoDB, Mongoose, MySQL, SQLite, Zod
AI & LLM: LangGraph, LangChain, Google Gemini API, agent workflows, tool calling, SSE, speech-to-text
Real-Time & Media: Socket.IO, WebRTC, barcode scanning, Cloudinary, Multer
Auth & Security: JWT, bcrypt, Email OTP, cookie sessions, role-based access, Helmet, rate limiting, idempotency keys
Tools: Git/GitHub, GitHub Releases, Postman, VS Code, Gradle, Render, Vercel

EXPERIENCE
Web Developer Intern - RAME Publishers, Pune, Maharashtra (1 month)
- Developed a publication management system with Node.js, Express, MongoDB, Mongoose, and EJS.
- Contributed to Book Management, Conference Submission, and Admin Dashboard modules; designed schemas and CRUD operations with form validation.
- Implemented Multer and Cloudinary uploads and responsive role-based Admin and Student interfaces.
- Assisted with JWT authentication, cookie sessions, and protected routes.

PROJECTS
DukaanVoice - Voice-First Shop Management App (React Native, MERN, Gemini)
GitHub: https://github.com/KaranGade24/DukaanVoice
Android APK v1.0.0: https://github.com/KaranGade24/DukaanVoice/releases/tag/v1.0.0
- Released multilingual Android app (English, Hindi, Marathi) with universal, ARM64, and ARMv7 APKs.
- Built an Express 5 and MongoDB/Mongoose API with 12 models and 50+ endpoints; secured with JWT, bcrypt, Helmet, rate limiting, and Zod. Sales use transactions and idempotency keys.
- Built a Gemini + LangGraph voice/text billing assistant with 24 tool-calling functions and a single-use, server-issued confirmation token for posting sales.
- Added POS billing, barcode scanning, cash/UPI/credit payments, customer khata, supplier purchases, stock alerts, PDF receipts, and speech input.
- Engineered an Android SQLite offline cache with a 50 MB cap and eviction.

AI Chat Application - Agentic AI Chat with LangGraph & Gemini
Live: https://ai-chat-application-8t31.onrender.com/ | GitHub: https://github.com/KaranGade24/AI-chat-application
- Built streamed AI chat with React, Vite, Node.js, Express, MongoDB, and Server-Sent Events.
- Designed LangGraph workflows for history retrieval, intent analysis, tool execution, response generation, and persistence.
- Added Gemini model fallback, multi-provider web search, and JWT cookie authentication with bcrypt.

VoltBox - Personal Cloud Storage
Live: https://voltbox.onrender.com | GitHub: https://github.com/KaranGade24/volt_box_cloud_Storage
- Built secure MERN cloud storage with JWT authentication, Cloudinary uploads, and file, folder, and album management.

ChatFlow - Real-Time Chat Application
Live: https://chatflow-pbbi.onrender.com | GitHub: https://github.com/KaranGade24/chat_application
- Built MERN messaging with Socket.IO, WebRTC calls, email OTP, presence, typing indicators, and Cloudinary media sharing.

EDUCATION
Bachelor of Engineering (B.E.), Electronics & Telecommunication Engineering
JSPM's Narhe Technical Campus, Pune | 2026 | CGPA: 9.04 / 10.00`;

export default function ResumeApp() {
  const handlePrint = () => window.print();

  const handleDownloadText = () => {
    const element = document.createElement("a");
    const file = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    element.download = "karan-gade-resume.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    window.setTimeout(() => URL.revokeObjectURL(element.href), 0);
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-black">
      <div className="resume-print-toolbar flex flex-wrap items-center justify-between gap-2 p-1.5 border-b border-gray-400 bg-gray-200 select-none text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <a
            href={PDF_RESUME_URL}
            download="Karan_Gade_Resume.pdf"
            className="win95-btn flex items-center gap-1.5 px-3 py-1 font-sans"
            title="Download PDF Resume"
          >
            <FileText size={12} />
            <span>Download PDF</span>
          </a>
          <button onClick={handleDownloadText} className="win95-btn flex items-center gap-1.5 px-3 py-1 font-sans" title="Download Plain Text Resume">
            <Download size={12} />
            <span>Export Text</span>
          </button>
          <button onClick={handlePrint} className="win95-btn flex items-center gap-1.5 px-3 py-1 font-sans" title="Print Resume Document">
            <Printer size={12} />
            <span>Print</span>
          </button>
        </div>
        <span className="text-[10px] text-gray-500 font-mono pr-2">Resume - Updated Dec 2026</span>
      </div>

      <div className="resume-print-scroll flex-1 bg-gray-600 p-3 md:p-4 overflow-y-auto flex justify-center">
        <article className="resume-print-sheet w-full max-w-[720px] bg-white p-5 md:p-8 shadow-2xl border-4 border-double border-gray-400 text-black font-sans leading-relaxed text-xs select-text">
          <header className="text-center pb-4 border-b-2 border-gray-300">
            <h1 className="text-2xl font-extrabold text-blue-950 uppercase tracking-wide">Karan Gade</h1>
            <p className="text-xs text-blue-900 font-bold mt-1">Full Stack Web &amp; Mobile Developer (MERN, React Native) | AI-Integrated Applications</p>
            <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1.5 mt-3 text-[10px] text-gray-600">
              <a href="mailto:gadekaran24@gmail.com" className="flex items-center gap-1 hover:underline"><Mail size={11} className="text-blue-900" />gadekaran24@gmail.com</a>
              <span className="flex items-center gap-1"><Phone size={11} className="text-blue-900" />+91 8446726903</span>
              <a href="https://portfolio-karan-gade.vercel.app/" target="_blank" rel="noreferrer" className="flex items-center gap-1 text-blue-900 hover:underline"><ExternalLink size={11} />Portfolio</a>
            </div>
            <div className="flex justify-center gap-4 mt-2 text-[10px]">
              <a href="https://github.com/KaranGade24" target="_blank" rel="noreferrer" className="flex items-center gap-1 text-blue-950 font-bold hover:underline"><Github size={11} />KaranGade24</a>
              <a href="https://www.linkedin.com/in/karan-gade-998087321/" target="_blank" rel="noreferrer" className="flex items-center gap-1 text-blue-950 font-bold hover:underline"><Linkedin size={11} />Karan-Gade</a>
            </div>
          </header>

          <section className="mt-4">
            <SectionTitle>Professional Summary</SectionTitle>
            <p className="text-gray-700 leading-relaxed">Full Stack Web &amp; Mobile Developer with a B.E. in Electronics &amp; Telecommunication Engineering and web development internship experience. Ships full-stack MERN applications and Android apps with React Native (Expo). Experienced in React/Vite, Node.js/Express, MongoDB, JWT, Socket.IO, WebRTC, and AI products built with LangGraph, LangChain, and Google Gemini, including voice-driven billing.</p>
          </section>

          <section className="mt-4">
            <SectionTitle>Skills</SectionTitle>
            <div className="space-y-1 text-[10px] text-gray-700">
              <SkillLine label="Languages" value="C, C++, Python, JavaScript (ES6+)" />
              <SkillLine label="Frontend & Mobile" value="React.js, React Native, Expo Router, NativeWind, Tailwind CSS, Vite, React Router, i18next, EJS, HTML5, CSS3, Bootstrap" />
              <SkillLine label="Backend & Data" value="Node.js, Express.js, REST APIs, MongoDB, Mongoose, MySQL, SQLite, Zod" />
              <SkillLine label="AI & LLM" value="LangGraph, LangChain, Google Gemini API, agent workflows, tool calling, SSE, speech-to-text" />
              <SkillLine label="Real-Time & Media" value="Socket.IO, WebRTC, barcode scanning, Cloudinary, Multer" />
              <SkillLine label="Auth & Security" value="JWT, bcrypt, Email OTP, cookie sessions, role-based access, Helmet, rate limiting, idempotency keys" />
              <SkillLine label="Tools & Platforms" value="Git/GitHub, GitHub Releases, Postman, VS Code, Gradle, Render, Vercel" />
            </div>
          </section>

          <section className="mt-4">
            <SectionTitle>Experience</SectionTitle>
            <div className="flex justify-between gap-3">
              <strong className="text-gray-900 text-[11px]">Web Developer Intern - RAME Publishers, Pune, Maharashtra</strong>
              <span className="text-gray-500 text-[10px] font-mono shrink-0">1 month</span>
            </div>
            <ul className="list-disc pl-4 mt-1 text-[10px] text-gray-700 space-y-0.5">
              <li>Developed a publication management system with Node.js, Express, MongoDB, Mongoose, and EJS.</li>
              <li>Contributed to Book Management, Conference Submission, and Admin Dashboard modules; designed MongoDB schemas and CRUD operations with form validation.</li>
              <li>Implemented Multer and Cloudinary uploads, responsive role-based interfaces, and assisted with JWT authentication, cookie sessions, and protected routes.</li>
            </ul>
          </section>

          <section className="mt-4">
            <SectionTitle>Projects</SectionTitle>
            <div className="space-y-3">
              <ProjectEntry
                title="DukaanVoice - Voice-First Shop Management App"
                stack="React Native, Expo, NativeWind, Node.js, Express 5, MongoDB, LangGraph, Gemini, SQLite"
                links={[
                  { label: "GitHub", href: "https://github.com/KaranGade24/DukaanVoice" },
                  { label: "Android APK v1.0.0", href: "https://github.com/KaranGade24/DukaanVoice/releases/tag/v1.0.0" }
                ]}
                bullets={[
                  "Released a multilingual English, Hindi, and Marathi shop app with universal, ARM64, and ARMv7 Android APKs.",
                  "Built an Express 5 and MongoDB/Mongoose API with 12 models and 50+ endpoints, secured with JWT, bcrypt, Helmet, rate limiting, and Zod; sales use transactions and idempotency keys.",
                  "Created a Gemini + LangGraph voice/text billing assistant with 24 tool-calling functions. It drafts bills, while a single-use server-issued confirmation token authorizes a sale.",
                  "Added POS billing, barcode scanning, cash/UPI/credit payments, customer khata, supplier purchases and payments, low-stock alerts, PDF receipts, and speech input.",
                  "Engineered a native Android SQLite offline cache with a 50 MB cap and eviction."
                ]}
              />
              <ProjectEntry
                title="AI Chat Application - Agentic AI Chat with LangGraph & Gemini"
                stack="React, Vite, Node.js, Express, MongoDB, LangGraph, LangChain, Gemini, SSE, JWT"
                links={[
                  { label: "Live demo", href: "https://ai-chat-application-8t31.onrender.com/" },
                  { label: "GitHub", href: "https://github.com/KaranGade24/AI-chat-application" }
                ]}
                bullets={[
                  "Built a full-stack chat app with streamed token responses over Server-Sent Events and persistent conversation history.",
                  "Designed LangGraph workflows for history retrieval, intent analysis, tool execution, response generation, and persistence; added Gemini fallback and multi-provider web search.",
                  "Implemented JWT cookie authentication with bcrypt and conversation create, resume, and delete workflows."
                ]}
              />
              <ProjectEntry
                title="VoltBox - Personal Cloud Storage"
                stack="React, Node.js, Express, MongoDB, Cloudinary, JWT"
                links={[
                  { label: "Live demo", href: "https://voltbox.onrender.com" },
                  { label: "GitHub", href: "https://github.com/KaranGade24/volt_box_cloud_Storage" }
                ]}
                bullets={["Built secure MERN cloud storage with JWT authentication, Cloudinary uploads, and file, folder, and album management."]}
              />
              <ProjectEntry
                title="ChatFlow - Real-Time Chat Application"
                stack="React, Node.js, Express, MongoDB, Socket.IO, WebRTC, Cloudinary, Multer, JWT"
                links={[
                  { label: "Live demo", href: "https://chatflow-pbbi.onrender.com" },
                  { label: "GitHub", href: "https://github.com/KaranGade24/chat_application" }
                ]}
                bullets={["Built MERN messaging with Email OTP, one-to-one chat, online/offline presence, typing indicators, media sharing, and WebRTC voice/video calls."]}
              />
            </div>
          </section>

          <section className="mt-4">
            <SectionTitle>Education</SectionTitle>
            <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-[10px]">
              <div>
                <strong className="text-gray-900 text-[11px]">Bachelor of Engineering (B.E.)</strong>
                <span className="text-gray-600"> - Electronics &amp; Telecommunication Engineering</span>
                <p className="text-gray-500">JSPM&apos;s Narhe Technical Campus, Pune</p>
              </div>
              <div className="text-right text-blue-900 font-bold">2026 | CGPA: 9.04 / 10.00</div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xs font-bold font-mono tracking-wider text-blue-950 uppercase border-b-2 border-blue-950 pb-0.5 mb-2">{children}</h2>;
}

function SkillLine({ label, value }: { label: string; value: string }) {
  return <p><strong className="text-blue-950">{label}:</strong> {value}</p>;
}

function ProjectEntry({
  title,
  stack,
  links,
  bullets
}: {
  title: string;
  stack: string;
  links: Array<{ label: string; href: string }>;
  bullets: string[];
}) {
  return (
    <div>
      <strong className="text-gray-900 text-[11px]">{title}</strong>
      <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5 text-[10px]">
        {links.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="text-blue-800 hover:underline">{link.label} ↗</a>
        ))}
      </div>
      <p className="text-[10px] text-gray-600 mt-0.5 italic">{stack}</p>
      <ul className="list-disc pl-4 mt-0.5 text-[10px] text-gray-700 space-y-0.5">
        {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
      </ul>
    </div>
  );
}
