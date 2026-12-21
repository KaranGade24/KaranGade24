import { Project } from "../types";

export const PROJECTS_DATA: Project[] = [
  {
    id: "dukaan-voice",
    name: "DukaanVoice - Voice-First Shop Management",
    githubUrl: "https://github.com/KaranGade24/DukaanVoice",
    releaseUrl: "https://github.com/KaranGade24/DukaanVoice/releases/tag/v1.0.0",
    primaryLanguage: "React Native / Expo / Node.js / Gemini AI",
    description: "A multilingual shop-management app for Indian kirana stores, combining an Expo mobile client with an Express and MongoDB backend and an optional Gemini-powered voice billing assistant.",
    bullets: [
      "Released v1.0.0 for Android with universal, ARM64, and ARMv7 APKs; supports English, Hindi, and Marathi.",
      "Built an Express 5 REST API with MongoDB/Mongoose, 12 models, and 50+ endpoints across authentication, inventory, sales, customers, suppliers, and purchases.",
      "Added a Gemini and LangGraph voice/text billing assistant with 24 tool-calling functions; sales require a single-use server-issued confirmation token.",
      "Implemented POS billing, barcode scanning, cash/UPI/credit payments, customer khata, supplier purchasing, stock alerts, PDF receipts, and speech input.",
      "Added a native Android SQLite offline cache with a 50 MB cap and eviction."
    ],
    date: "Dec 2026"
  },
  {
    id: "surveillance-client",
    name: "Surveillance System (Client Side)",
    githubUrl: "https://github.com/KaranGade24/surveillance-system-clientSide",
    primaryLanguage: "Python",
    description: "The edge/client-side IoT component of a fire and smoke surveillance system designed for deployment on Raspberry Pi or local machines equipped with hardware cameras.",
    bullets: [
      "Utilizes OpenCV and a pre-trained ONNX fire-detection deep learning model to run real-time inference on raw video frames.",
      "Exposes a lightweight, live MJPEG video stream via a Python Flask web server with drawn real-time bounding boxes.",
      "Integrates with Cloudflare Tunnels (cloudflared) to seamlessly expose local streams securely to the public internet.",
      "Contains ESP8266 Arduino sketches for hardware sensor triggers that interface with the python server."
    ],
    date: "Jul 2026"
  },
  {
    id: "surveillance-admin",
    name: "Surveillance System (Admin Hub)",
    githubUrl: "https://github.com/KaranGade24/surveillance-system-Admin",
    primaryLanguage: "JavaScript / React",
    description: "The complete monitoring dashboard and administrative back-office managing fire surveillance streams, system records, and instant alerts.",
    bullets: [
      "Features a modern React + Vite dashboard for security personnel to inspect real-time video streams, system logs, and camera layouts.",
      "Backend API built on Node.js and Express to catalog alert records, flag emergency actions, and query surveillance statuses.",
      "Integrates Twilio API for sending instant SMS alerts to specified phone numbers when smoke or fire hazards are detected.",
      "Supports automated recording uploads to Google Drive with clean cataloging of historic event footage, using Socket.IO for push alerts."
    ],
    date: "Jul 2026"
  },
  {
    id: "ai-chat-app",
    name: "AI Chat Application",
    githubUrl: "https://github.com/KaranGade24/AI-chat-application",
    liveUrl: "https://ai-chat-application-8t31.onrender.com/",
    primaryLanguage: "MERN Stack / Generative AI",
    description: "A secure, fully functional chat ecosystem built around the Google Gemini API, mirroring the product experience of modern chat platforms.",
    bullets: [
      "Implements token-by-token real-time streaming of conversational AI responses using Express server endpoints and the Gemini API.",
      "Features robust email/password user registration and login, powered by secure JWTs and HTTP-only cookie-based session management.",
      "Integrates MongoDB and Mongoose schemas to store, retrieve, update, and manage persistent conversation histories per user account.",
      "Designed with a sleek, responsive chat sidebar, clean Markdown message rendering, and typing state indicators."
    ],
    date: "Jul 2026"
  },
  {
    id: "online-notepad",
    name: "Online Notepad",
    githubUrl: "https://github.com/KaranGade24/online-notepad",
    liveUrl: "https://karangade24.github.io/online-notepad/",
    primaryLanguage: "JavaScript / HTML5",
    description: "A lightweight, beautiful, web-based text editor built to maximize productivity with instantaneous client-side persistence.",
    bullets: [
      "Supports classic keyboard shortcuts and rich styling configurations including bold, italic, and underline markdown equivalents.",
      "Features a dynamic, live word and character counter tracking document metrics in real-time as the user types.",
      "Implements client-side automatic saves using the browser's localStorage API, ensuring work is never lost between accidental tab reloads.",
      "Allows instantaneous downloads of current text notes directly onto the user's hard drive as structured plain text (.txt) files."
    ],
    date: "Feb 2026"
  },
  {
    id: "volt-box",
    name: "VoltBox Cloud Storage",
    githubUrl: "https://github.com/KaranGade24/volt_box_cloud_Storage",
    liveUrl: "https://voltbox.onrender.com",
    primaryLanguage: "MERN Stack / Cloudinary",
    description: "A self-contained personal cloud storage web app facilitating seamless media management, uploads, and file directories.",
    bullets: [
      "Utilizes Cloudinary CDN with Multer middleware on Express to safely receive, stream, resize, and host high-resolution user uploads.",
      "Features a modern file manager panel for folders, albums, categorized file types (Images, Videos, Docs), and list/grid rendering.",
      "Provides rich visual dashboard statistics calculating storage quota usage, file counts, and recent activity metrics.",
      "Maintains secure sessions via JWT tokens, safeguarding private directories, folder creation, renames, and deletions."
    ],
    date: "Sep 2025"
  },
  {
    id: "grocery-management",
    name: "Grocery Management System",
    githubUrl: "https://github.com/KaranGade24/grocery-management-system",
    liveUrl: "https://grocery-management-system-sandy.vercel.app/",
    primaryLanguage: "Node.js / Express / SQLite",
    description: "An academic DBMS platform designed to streamline retail operations, monitor inventory shelves, and track visual sale graphs.",
    bullets: [
      "Built as a third-year database coursework project with precise transactional SQL procedures to avoid inventory race conditions.",
      "Provides full CRUD operations for product catalogs, suppliers, stock counts, and dynamic pricing categories.",
      "Features an automated cart settlement system that updates warehouse counts instantly upon checkout.",
      "Includes an intuitive admin dashboard presenting visual revenue charts, net profit calculators, and restocking trigger alerts."
    ],
    date: "Sep 2025"
  },
  {
    id: "chat-flow",
    name: "ChatFlow Real-Time Suite",
    githubUrl: "https://github.com/KaranGade24/chat_application",
    liveUrl: "https://chatflow-pbbi.onrender.com",
    primaryLanguage: "MERN / Socket.IO / WebRTC",
    description: "A feature-rich instant messenger application bringing real-time peer-to-peer data pipes and voice/video call rooms to the browser.",
    bullets: [
      "Powers real-time, low-latency 1:1 chat messages, live online/offline indicators, and typing notifications using Socket.io sockets.",
      "Integrates fully functional WebRTC signaling to let users launch high-quality, peer-to-peer audio and video calls inside chat panels.",
      "Secures authentication via JWT with email OTP validation using Nodemailer, and supports media uploads using Multer and Cloudinary.",
      "Enables responsive search panels, friend request accept/reject workflows, and clean media-sharing history records."
    ],
    date: "Sep 2025"
  },
  {
    id: "ping-pong",
    name: "Retro Ping Pong Game",
    githubUrl: "https://github.com/KaranGade24/PingPongGame",
    liveUrl: "https://karangade24.github.io/PingPongGame/",
    primaryLanguage: "HTML5 / Vanilla JS / Canvas",
    description: "A nostalgic, arcade-style browser game reproducing the timeless fun of the classic table tennis game with custom themes.",
    bullets: [
      "Engineered on HTML5 2D Canvas with physics calculations driving ball angle reflections, speed increments, and paddle boundary collisions.",
      "Provides intuitive local two-player keyboard controls: W/S for Left Paddle, Arrow Up/Down keys for Right Paddle.",
      "Features dynamic win-detection loops, instant scoreboard updates, retro sound effects, and an interactive game-over screen.",
      "Includes instant retry shortcuts, responsive canvas rendering, and vintage glowing scanline effects."
    ],
    date: "Jul 2025"
  },
  {
    id: "web-calculator",
    name: "Smart Web Calculator",
    githubUrl: "https://github.com/KaranGade24/webCalculator",
    liveUrl: "https://karangade24.github.io/webCalculator/",
    primaryLanguage: "HTML5 / CSS3 / JavaScript",
    description: "A sleek, scientific and basic calculator web utility providing historical tracking and responsive layouts.",
    bullets: [
      "Supports full keyboard event listeners mapping numbers, decimals, enter (=), and clear (ESC) to on-screen buttons.",
      "Integrates a slide-out calculations history drawer letting users examine and recall past expressions back into the prompt.",
      "Designed with an eye-catching semi-brutalist theme, responsive layouts for mobile tap targets, and smooth sliding transitions."
    ],
    date: "Jul 2025"
  },
  {
    id: "smart-attendance",
    name: "Smart Attendance (Facial Recognition)",
    githubUrl: "https://github.com/KaranGade24/smart_attendance_system",
    primaryLanguage: "Node.js / Python / OpenCV",
    description: "An automated biometric check-in application processing camera captures to cross-reference face metrics against registers.",
    bullets: [
      "Utilizes an Express server combined with Multer to receive facial photos uploaded from remote clients (e.g., ESP32-CAM or browsers).",
      "Spawns a Python child process executing `face_recognition` (dlib-based) and OpenCV to analyze, extract, and match facial landmarks.",
      "Logs identified users dynamically inside an attendance CSV sheet (`attendance.csv`) with corresponding timestamps.",
      "Supports real-time monitoring streams, user registration folder uploads, and success alerts via socket updates."
    ],
    date: "Mar 2025"
  }
];
