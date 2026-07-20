import React from "react";
import { Download, Mail, Phone, Linkedin, Github, MapPin, Printer, FileText } from "lucide-react";

export default function ResumeApp() {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const resumeText = `
KARAN GADE
Full Stack Web Developer | Pune, India
Email: gadekaran24@gmail.com | Phone: +91 8446726903
GitHub: https://github.com/KaranGade24 | LinkedIn: https://www.linkedin.com/in/karan-gade-998087321/

=========================================
PROFESSIONAL SUMMARY
=========================================
Highly motivated Full Stack Web Developer with a strong foundation in MERN (MongoDB, Express, React, Node.js) development and real-time networking. Passionate about retro-tech, deep learning architectures, and embedding generative AI token loops. 

=========================================
TECHNICAL SKILLS
=========================================
- LANGUAGES: C, C++, JavaScript (ES6+), HTML5, CSS3, Python
- FRONTEND: React.js, Vite, Tailwind CSS, Bootstrap, Framer Motion
- BACKEND & API: Node.js, Express.js, REST API Design, JWT authentication
- DATABASES: MongoDB, Mongoose ODM, SQLite, MySQL
- AI & CLOUD SERVICES: Google Gemini API (streaming tokens, prompting), Socket.IO (instant chats), WebRTC (video calls), Cloudinary CDN, Multer, Nodemailer

=========================================
EDUCATION
=========================================
Bachelor of Engineering (B.E.) in Electronics & Telecommunication Engineering
JSPM's Narhe Technical Campus, Pune
CGPA: 9.04 / 10.00 | Graduated: September 2025

=========================================
CORE PROJECTS
=========================================
1. Surveillance System (Client Side & Admin Hub)
   - Python, OpenCV, Flask, ONNX, React, Node.js, Express, Twilio, Socket.IO
   - IoT component on Raspberry Pi utilizing OpenCV and ONNX fire-detection models for real-time inference.
   - React administrative dashboard with live video streams, alert logs, and instant SMS alerts via Twilio.

2. AI Chat Application
   - MongoDB, Express, React, Node.js (MERN), Google Gemini API
   - Real-time token streaming chat experience with secure JWT email/password login and Mongoose persistent history.

3. VoltBox Cloud Storage
   - MERN Stack, Cloudinary, Multer
   - Secure media storage manager hosting user images, videos, and documents with file/folder CRUD operations and quota metrics.

4. ChatFlow Real-Time Suite
   - MERN Stack, Socket.IO, WebRTC, Cloudinary
   - Low-latency 1:1 chat rooms, live status presence, JWT authentication, and high-quality peer-to-peer video/audio calls.

5. Smart Attendance (Facial Recognition)
   - Node.js, Express, Python, OpenCV, face_recognition
   - Biometric check-in matching photos via dlib face recognition models and logging timestamps to attendance logs.
`;

    const element = document.createElement("a");
    const file = new Blob([resumeText], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "karan_gade_resume.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-black">
      {/* MS Word-like toolbar */}
      <div className="flex items-center justify-between p-1.5 border-b border-gray-400 bg-gray-200 select-none text-xs">
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleDownloadText}
            className="win95-btn flex items-center gap-1.5 px-3 py-1 font-sans"
            title="Download Plain Text Resume"
          >
            <Download size={12} />
            <span>Export Text</span>
          </button>
          <button
            onClick={handlePrint}
            className="win95-btn flex items-center gap-1.5 px-3 py-1 font-sans"
            title="Print Resume Document"
          >
            <Printer size={12} />
            <span>Print</span>
          </button>
        </div>
        <div className="text-[10px] text-gray-500 font-mono pr-2">
          Page 1 of 1
        </div>
      </div>

      {/* Printable Sheet View */}
      <div className="flex-1 bg-gray-600 p-4 overflow-y-auto flex justify-center">
        <div className="w-full max-w-[620px] bg-white p-6 md:p-8 shadow-2xl border-4 border-double border-gray-400 text-black font-sans leading-relaxed text-xs relative select-text">
          {/* Top Header */}
          <div className="text-center pb-4 border-b-2 border-gray-300 select-text">
            <h1 className="text-2xl font-extrabold text-blue-950 uppercase tracking-wide select-text">
              Karan Gade
            </h1>
            <p className="text-xs text-blue-900 font-bold mt-1 select-text">
              Full Stack Web Developer
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1.5 mt-3 text-[10px] text-gray-600 select-text">
              <span className="flex items-center gap-1">
                <Mail size={11} className="text-blue-900" />
                <a href="mailto:gadekaran24@gmail.com" className="hover:underline select-all">gadekaran24@gmail.com</a>
              </span>
              <span className="flex items-center gap-1">
                <Phone size={11} className="text-blue-900" />
                <span className="select-all">+91 8446726903</span>
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={11} className="text-red-600" />
                <span>Pune, Maharashtra</span>
              </span>
            </div>
            <div className="flex justify-center gap-4 mt-2 text-[10px] select-text">
              <a
                href="https://github.com/KaranGade24"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-blue-950 font-bold hover:underline"
              >
                <Github size={11} />
                <span>KaranGade24</span>
              </a>
              <a
                href="https://www.linkedin.com/in/karan-gade-998087321/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-blue-950 font-bold hover:underline"
              >
                <Linkedin size={11} />
                <span>Karan-Gade</span>
              </a>
            </div>
          </div>

          {/* Experience Summary */}
          <div className="mt-4 select-text">
            <h2 className="text-xs font-bold font-mono tracking-wider text-blue-950 uppercase border-b-2 border-blue-950 pb-0.5 mb-2 select-none">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed select-text">
              Result-oriented **Full Stack Developer** with deep expertise in MERN stack architectures and real-time networking protocols. Highly proficient at building production-ready frontends in React paired with high-performance REST APIs in Node.js/Express. Strong background in embedding Google Gemini API systems and facial recognition biometrics.
            </p>
          </div>

          {/* Education */}
          <div className="mt-4 select-text">
            <h2 className="text-xs font-bold font-mono tracking-wider text-blue-950 uppercase border-b-2 border-blue-950 pb-0.5 mb-2 select-none">
              Education
            </h2>
            <div className="flex justify-between select-text">
              <div>
                <strong className="text-gray-900 text-xs">Bachelor of Engineering (B.E.)</strong>
                <p className="text-gray-600 mt-0.5">Electronics & Telecommunication Engineering</p>
                <p className="text-gray-500 text-[11px]">JSPM's Narhe Technical Campus, Pune</p>
              </div>
              <div className="text-right">
                <span className="font-bold text-blue-900 block">CGPA: 9.04 / 10.00</span>
                <span className="text-gray-500 text-[10px] font-mono">Graduated Sep 2025</span>
              </div>
            </div>
          </div>

          {/* Core Skills */}
          <div className="mt-4 select-text">
            <h2 className="text-xs font-bold font-mono tracking-wider text-blue-950 uppercase border-b-2 border-blue-950 pb-0.5 mb-2 select-none">
              Technical Skills Index
            </h2>
            <div className="grid grid-cols-2 gap-3 text-gray-700 select-text">
              <div>
                <span className="font-bold text-blue-950 block text-[11px]">Languages & Frontend:</span>
                <span className="font-mono text-[10px] leading-tight block mt-0.5">C, C++, Python, JavaScript (ES6+), React.js, Vite, Tailwind CSS, Framer Motion</span>
              </div>
              <div>
                <span className="font-bold text-blue-950 block text-[11px]">Backend & Databases:</span>
                <span className="font-mono text-[10px] leading-tight block mt-0.5">Node.js, Express, REST APIs, JWT, MongoDB, Mongoose, SQLite, MySQL</span>
              </div>
              <div className="col-span-2">
                <span className="font-bold text-blue-950 block text-[11px]">AI, Real-time & Tools:</span>
                <span className="font-mono text-[10px] leading-tight block mt-0.5">Google Gemini API (token-streaming), Socket.IO, WebRTC, Cloudinary CDN, Multer, OpenCV, Git & GitHub</span>
              </div>
            </div>
          </div>

          {/* Core Projects */}
          <div className="mt-4 select-text">
            <h2 className="text-xs font-bold font-mono tracking-wider text-blue-950 uppercase border-b-2 border-blue-950 pb-0.5 mb-2 select-none">
              Recent Engineering Ships
            </h2>
            <div className="space-y-3.5 select-text">
              <div>
                <div className="flex justify-between select-text">
                  <strong className="text-gray-900 text-[11px]">IoT Surveillance System (Raspberry Pi & React Admin Hub)</strong>
                  <span className="text-gray-500 text-[10px] font-mono">Jul 2026</span>
                </div>
                <p className="text-[11px] text-gray-600 mt-0.5 italic">Python, OpenCV, Flask, ONNX, React, Express, Twilio, Socket.IO</p>
                <ul className="list-disc pl-4 mt-1 text-[11px] text-gray-700 space-y-0.5">
                  <li>Built a lightweight Python Flask video engine using OpenCV and deep ONNX models to process fire triggers.</li>
                  <li>Created a unified React dashboard to examine stream metrics, SMS alarms via Twilio, and drive logs.</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between select-text">
                  <strong className="text-gray-900 text-[11px]">AI Chat Ecosystem (MERN Stack)</strong>
                  <span className="text-gray-500 text-[10px] font-mono">Jul 2026</span>
                </div>
                <p className="text-[11px] text-gray-600 mt-0.5 italic">MERN, Google Gemini API, JWT Cookies, MongoDB</p>
                <ul className="list-disc pl-4 mt-1 text-[11px] text-gray-700 space-y-0.5">
                  <li>Implemented real-time, token-by-token text streaming of conversational AI using Node endpoints.</li>
                  <li>Secured account authorizations via HttpOnly JWT tokens and cached chat states in Mongoose ODM.</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between select-text">
                  <strong className="text-gray-900 text-[11px]">VoltBox Cloud Storage (MERN & Cloudinary CDN)</strong>
                  <span className="text-gray-500 text-[10px] font-mono">Sep 2025</span>
                </div>
                <p className="text-[11px] text-gray-600 mt-0.5 italic">MERN Stack, Multer, Cloudinary API, JWT Sessions</p>
                <ul className="list-disc pl-4 mt-1 text-[11px] text-gray-700 space-y-0.5">
                  <li>Configured Cloudinary CDN pipeline for secure, optimized media directories and quota calculations.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
