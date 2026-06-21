// ============================================================
// PORTFOLIO DATA — Single source of truth
// ============================================================

export const personal = {
  name: "Aniruddha M V",
  title: "Full Stack Developer",
  subtitle: "MCA Student",
  email: "anirudhmv96@gmail.com",
  phone: "+91-9113567500",
  github: "https://github.com/aniruddha-m-v",
  linkedin: "https://www.linkedin.com/in/aniruddha-m-v-40a5642b4",
  resumeUrl: "/resume.pdf",
  bio: "MCA student with solid full-stack development skills, experienced in building practical, responsive, and user-centric web applications. Enthusiastic about solving real-world problems through clean and efficient code.",
  careerObjective:
    "Aspiring Full Stack Developer passionate about crafting elegant, performant applications. I thrive at the intersection of clean architecture and intuitive user experience, and I am actively looking for internship and entry-level opportunities to grow and contribute.",
};

// ============================================================
// SKILLS
// ============================================================
export const skills = [
  {
    category: "Frontend",
    icon: "◈",
    items: ["HTML", "CSS", "JavaScript", "Bootstrap", "EJS Templating", "React.js"],
  },
  {
    category: "Backend",
    icon: "⬡",
    items: ["Node.js", "Express.js", "RESTful APIs", "RESTful Routing"],
  },
  {
    category: "Database",
    icon: "◉",
    items: ["MongoDB", "Mongoose", "MySQL (Basics)"],
  },
  {
    category: "Tools",
    icon: "◈",
    items: ["Git", "GitHub", "Postman", "VS Code", "Browser DevTools", "Render", "Vercel", "Netlify"],
  },
  {
    category: "Languages",
    icon: "⬡",
    items: ["C", "Java", "Python"],
  },
  {
    category: "CS Fundamentals",
    icon: "◉",
    items: ["Data Structures", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

// ============================================================
// PROJECTS
// ============================================================
// To replace images: drop your PNG/JPG into public/images/projects/
// and update the `image` field below with the filename.
export const featuredProjects = [
  {
    id: "forgeflow",
    title: "ForgeFlow AI",
    tagline: "AI-Powered Manufacturing Workflow Platform",
    description:
      "Built an AI-powered manufacturing order management platform using React, Node.js, and Groq NLP. Implemented natural-language order creation, authentication, and real-time order tracking.",
    tech: ["React", "Node.js", "Groq NLP", "MongoDB", "Express.js"],
    image: "/images/projects/forgeflow.jpg",
    liveUrl: "https://worked-dun.vercel.app/",
    githubUrl: null, // Add GitHub URL if available
    featured: true,
  },
  {
    id: "yelpcamp",
    title: "YelpCamp",
    tagline: "Full-Stack Campground Listing Application",
    description:
      "Built a full-stack campground listing platform where users can create, edit, and review campgrounds. Developed using Node.js, Express.js, MongoDB, Mongoose, and EJS with CRUD operations, authentication, and session management.",
    tech: ["Node.js", "Express.js", "MongoDB", "Mongoose", "EJS", "Bootstrap"],
    image: "/images/projects/yelpcamp.jpg",
    liveUrl: "https://yelpcamp-plg0.onrender.com/",
    githubUrl: null,
    featured: true,
  },
  {
    id: "abyss-assault",
    title: "Abyss Assault",
    tagline: "JavaScript Browser Game",
    description:
      "Built a 2D browser game using JavaScript with real-time game logic, animations, and user controls. Implemented collision detection, scoring, object movement, and game state management for smooth gameplay.",
    tech: ["JavaScript", "HTML5 Canvas", "CSS3"],
    image: "/images/projects/abyss-assault.jpg",
    liveUrl: "https://game-dev-xi-eosin.vercel.app/",
    githubUrl: null,
    featured: true,
  },
];

export const additionalProjects = [
  {
    id: "weather-app",
    title: "Weather App",
    tagline: "Real-time Weather Application",
    description: "A responsive weather application fetching live data from a weather API.",
    tech: ["JavaScript", "HTML", "CSS", "Weather API"],
    image: "/images/projects/weather-app.jpg",
    liveUrl: "https://aniruddha-m-v.github.io/PRODIGY_WD_05/",
    githubUrl: null,
  },
  {
    id: "tic-tac-toe",
    title: "Tic Tac Toe",
    tagline: "Interactive Browser Game",
    description: "A classic Tic Tac Toe game with smooth UI and game state management.",
    tech: ["JavaScript", "HTML", "CSS"],
    image: "/images/projects/tic-tac-toe.jpg",
    liveUrl: "https://aniruddha-m-v.github.io/PRODIGY_WD_03/",
    githubUrl: null,
  },
];

// ============================================================
// EDUCATION
// ============================================================
export const education = [
  {
    level: "MCA",
    degree: "Master of Computer Applications",
    institution: "Vidyavardhaka College of Engineering",
    location: "Mysuru, Karnataka",
    period: "2025 – Present",
    score: "Currently Pursuing",
    scoreLabel: "",
    current: true,
  },
  {
    level: "BCA",
    degree: "Bachelor of Computer Applications",
    institution: "Sri Dharmasthala Manjunatheshwara (Autonomous) College",
    location: "Ujire, Dakshina Kannada",
    period: "2022 – 2025",
    score: "8.31 CGPA",
    scoreLabel: "78.90%",
    current: false,
  },
  {
    level: "PUC",
    degree: "Pre-University Course",
    institution: "Sri J.C.B.M. Pre-University College",
    location: "Sringeri, Chickamagaluru",
    period: "2020 – 2022",
    score: "95%",
    scoreLabel: "",
    current: false,
  },
  {
    level: "SSLC",
    degree: "Secondary School",
    institution: "Jaycees High School",
    location: "Sringeri",
    period: "2020",
    score: "80.96%",
    scoreLabel: "",
    current: false,
  },
];

// ============================================================
// ACHIEVEMENTS
// ============================================================
export const achievements = [
  {
    id: "internship",
    icon: "◈",
    title: "Prodigy InfoTech Internship",
    subtitle: "Web Developer Intern",
    description:
      "Developed responsive web pages using HTML, CSS, and JavaScript at Prodigy InfoTech, improving user interface and usability. Jan 2025 – Feb 2025.",
    tag: "Experience",
  },
  {
    id: "bootcamp",
    icon: "⬡",
    title: "The Web Developer Bootcamp",
    subtitle: "Udemy Certification — Nov 2025",
    description:
      "Completed a comprehensive full-stack web development bootcamp covering HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.",
    tag: "Certification",
  },
  {
    id: "gamedev",
    icon: "◉",
    title: "Game Development in JavaScript",
    subtitle: "Udemy Certification — Nov 2025",
    description:
      "Mastered browser-based game development with JavaScript, including canvas rendering, collision detection, and game state management.",
    tag: "Certification",
  },
  {
    id: "bgmi",
    icon: "◈",
    title: "BGMI Tournament Winner",
    subtitle: "Daksha DVITI Season 3 — State Level",
    description:
      "Secured Winner Position in the BGMI (PUBG) Tournament at Daksha DVITI Season 3, a State-Level Inter-Collegiate Fest organized by Daksha First Grade College, Mysuru.",
    tag: "Achievement",
  },
  {
    id: "hackathon",
    icon: "⬡",
    title: "Nova Nexus Hackathon",
    subtitle: "Instellation-2K26 — DSATM, Bengaluru",
    description:
      "Participated in the Nova Nexus 6-Hour Hackathon at Instellation-2K26, organized by the Department of MCA, Dayananda Sagar Academy of Technology and Management, Bengaluru.",
    tag: "Hackathon",
  },
  {
    id: "webdesign",
    icon: "◉",
    title: "Web Kala Vinayasa",
    subtitle: "Inter-College Web Design Competition",
    description:
      "Participated in the Web Kala Vinayasa inter-college web designing competition at Siddaganga Institute of Technology, gaining hands-on experience in UI design and rapid problem-solving.",
    tag: "Competition",
  },
];
