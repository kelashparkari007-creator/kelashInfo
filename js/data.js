/* ===== EDIT YOUR DATA HERE (this is the only file you need to change) ===== */
const PROFILE_IMG = "images/profile.jpg";   // replace the file images/profile.jpg with your photo (same name)
const CV_LINK = "";       // e.g. "files/Kelash-CV.pdf" (the Download CV button appears automatically)
const FORM_LINK = "https://docs.google.com/forms/d/e/1FAIpQLSfygOYn1qNkSZBoFGVqX5vgCUGLO9MKt8VzvsGAL2Jo5YLuxg/viewform";
const EMBED_FORM = true;  // true = Google Form shows inside the page (works when hosted online)

// Projects: img = screenshot, live = website link, code = GitHub link
const projects = [
  { e: "🔳", t: "QR Code Generator", d: "Type any text or link and get a QR code instantly.", g: ["HTML", "CSS", "JavaScript"], img: "images/projects/project-1.jpg", live: "", code: "" },
  { e: "🧾", t: "Receipt Generator", d: "Add items and prices to produce a print-ready receipt.", g: ["HTML", "CSS", "JavaScript"], img: "images/projects/project-2.jpg", live: "", code: "" },
  { e: "🗺️", t: "Interactive Map PK", d: "An interactive map of Pakistan with details for each region.", g: ["SVG", "JavaScript"], img: "images/projects/project-3.jpg", live: "", code: "" },
  { e: "📚", t: "Student Smart Planner", d: "Manage tasks, deadlines and study schedules in one place.", g: ["JavaScript", "LocalStorage"], img: "images/projects/project-4.jpg", live: "", code: "" }
];

// Certificates: img = photo of the certificate
const certs = [
  { t: "CIT Diploma (1 Year)", s: "AL-rehan Academy Naukot", e: "🎓", img: "images/certificates/certificate-1.jpg" },
  { t: "IT Diploma (1 Year)", s: "GIBCE Mithi", e: "💻", img: "images/certificates/certificate-2.jpg" },
  { t: "MS Office-365 Course", s: "STEP, SAU Tando Jam · 2 weeks", e: "📊", img: "images/certificates/certificate-3.jpg" },
  { t: "CSS Essentials", s: "Cisco Networking Academy · Dec 11, 2025", e: "🎨", img: "images/certificates/certificate-4.jpg" },
  { t: "HTML Essentials", s: "Cisco Networking Academy · Nov 10, 2025", e: "🌐", img: "images/certificates/certificate-5.jpg" },
  { t: "Certificate title", s: "Issuer and date", e: "🏅", img: "images/certificates/certificate-6.jpg" },
  { t: "Certificate title", s: "Issuer and date", e: "🏅", img: "images/certificates/certificate-7.jpg" }
];

const skills = [["HTML", 90], ["CSS", 85], ["JavaScript", 72], ["MS Word", 88], ["MS Excel", 80], ["CIT", 85], ["Frontend Development", 78]];
const langs = [["English", 45], ["Urdu", 85], ["Sindhi", 95]];
const roles = ["Frontend Developer", "HTML, CSS and JavaScript", "Problem Solver", "Future Software Engineer"];
