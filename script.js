const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const projectGrid = document.querySelector("#project-grid");

const projects = [
  {
    title: "SecureSwift",
    year: "GitHub project",
    category: "Full-stack · Security",
    description: "International payments portal featuring authentication, role-based access, secure password handling, and DevSecOps safeguards.",
    technologies: ["React", "Node.js", "Express", "JWT"],
    repo: "https://github.com/Theelucy/APDS-GROUP-PROJECT",
    theme: "security",
    icon: "S",
    image: "https://raw.githubusercontent.com/Theelucy/APDS-GROUP-PROJECT/main/src/assets/banner.jpeg",
  },
  {
    title: "ABC Retail Cloud Migration",
    year: "GitHub project",
    category: "Cloud application · Azure",
    description: "ASP.NET Core MVC retail application demonstrating order processing, product catalog, media storage, and logging across Azure Storage services.",
    technologies: ["C#", "ASP.NET Core", "Azure"],
    repo: "https://github.com/Theelucy/10536223_CLDV7112_Project1",
    theme: "cloud",
    icon: "AZ",
  },
  {
    title: "Website Development for Small Businesses",
    year: "2023 — Current",
    category: "Freelance · Web development",
    description: "Website development for small businesses through freelance work and Guyz Technology.",
    technologies: ["HTML", "CSS", "JavaScript", "Python", "PHP"],
    repo: "https://github.com/Theelucy/ITBS",
    privateRepo: true,
    theme: "business",
    icon: "www",
  },
  {
    title: "AgriStream IoT System",
    year: "2026",
    category: "Cloud · IoT",
    description: "A cloud system that processes AgriStream IoT data in real time.",
    technologies: ["C#", "ASP.NET MVC", "SQL", "Azure"],
    repo: "https://github.com/Theelucy/ST10536223_CLDV7112_Practicum",
    theme: "agri",
    icon: "A",
  },
  {
    title: "Municipal Services App",
    year: "2026",
    category: "Desktop application · Civic tech",
    description: "Helps South African residents report local issues, find events, and track service requests.",
    technologies: ["C#", ".NET Framework", "Windows Forms"],
    repo: "https://github.com/Theelucy/ST10536223_MunicipalServicesApp",
    theme: "civic",
    icon: "M",
  },
  {
    title: "Product Management Web App",
    year: "2026",
    category: "Web application · Inventory",
    description: "Helps businesses add products and track inventory, product status, and expiry dates.",
    technologies: ["C#", "ASP.NET", "Razor", "HTML", "CSS"],
    repo: "https://github.com/Theelucy/10536223_CLDV7112_Project2",
    theme: "retail",
    icon: "01",
  },
  {
    title: "Educational Website",
    year: "2025",
    category: "Web application · Student wellbeing",
    description: "An educational website informed by research into student wellbeing and academic balance.",
    technologies: ["Django", "Python"],
    repo: "https://github.com/Theelucy/Study-Break-Studio",
    privateRepo: true,
    theme: "learning",
    icon: "Ed",
  },
  {
    title: "Qhawelami",
    year: "2025",
    category: "GBVF tracking app",
    description: "A GBVF tracking app with camera functions and live location tracking.",
    technologies: ["Android Studio", "Java", "SQL", "Django"],
    repo: "https://github.com/Theelucy/Qhawelami",
    privateRepo: true,
    theme: "safety",
    icon: "Q",
  },
  {
    title: "Agriculture Mobile App",
    year: "2025",
    category: "Mobile application · ML & IoT",
    description: "An agriculture-focused mobile app powered by machine learning and IoT.",
    technologies: ["MongoDB", "Python", "Django", "Flutter", "Android Studio"],
    repo: "https://github.com/Theelucy/Terrabloom",
    privateRepo: true,
    theme: "agri",
    icon: "Ag",
  },
  {
    title: "Student Wellness Website",
    year: "2025",
    category: "Web application · Student wellbeing",
    description: "A platform designed to help students rejuvenate and refocus.",
    technologies: ["JavaScript", "CSS", "HTML", "SQL"],
    repo: "https://github.com/Theelucy/Study-Break-Studio",
    privateRepo: true,
    theme: "wellness",
    icon: "W",
  },
  {
    title: "Gamified Educational Platform",
    year: "2024",
    category: "Learning · Gamification",
    description: "A gamified platform designed to help learners master coding concepts.",
    technologies: ["Android Studio", "Java", "SQL", "HTML", "CSS"],
    repo: "https://github.com/Theelucy/Robocodes",
    privateRepo: true,
    theme: "learning",
    icon: "</>",
  },
  {
    title: "Smart Water Meter",
    year: "2024",
    category: "IoT · Mapping",
    description: "Combines real-time usage tracking and alerts with IoT, GIS mapping, and gamification.",
    technologies: ["Java", "SQL", "HTML", "Python", "CSS"],
    repo: "https://github.com/Theelucy/Aquaguard",
    privateRepo: true,
    theme: "water",
    icon: "H₂O",
  },
  {
    title: "My Campus Café",
    year: "2023",
    category: "Online ordering · Small business",
    description: "An online ordering system designed for small businesses.",
    technologies: ["Android Studio", "Django", "Java"],
    repo: "https://github.com/Theelucy/MyWebsite",
    privateRepo: true,
    theme: "cafe",
    icon: "C",
  },
  {
    title: "Academic & Wellbeing Balance App",
    year: "2023",
    category: "Student support · Wellbeing",
    description: "An app addressing student stress and wellbeing challenges.",
    technologies: ["Java", "NetBeans IDE 17"],
    repo: "https://github.com/Theelucy/Project",
    privateRepo: true,
    theme: "wellness",
    icon: "心",
  },
  {
    title: "Enterprise Network Design",
    year: "2023",
    category: "Networking · Infrastructure",
    description: "Enterprise network design project modeled in Packet Tracer.",
    technologies: ["Cisco Packet Tracer"],
    repo: "https://github.com/Theelucy/HCIAssignment2025",
    privateRepo: true,
    theme: "network",
    icon: "↗",
  },
];

const yearOrder = {
  "2023 — Current": 0,
  "2026": 1,
  "2025": 2,
  "2024": 3,
  "2023": 4,
  "GitHub project": 5,
};
projects.sort((first, second) => yearOrder[first.year] - yearOrder[second.year]);

function createProjectCard(project, index) {
  const card = document.createElement("article");
  card.className = "project-card";

  const top = document.createElement("div");
  top.className = "project-top";

  const number = document.createElement("span");
  number.className = "project-number";
  number.textContent = `${String(index + 1).padStart(2, "0")} / ${project.year}`;
  top.append(number);

  if (project.repo) {
    const link = document.createElement("a");
    link.href = project.repo;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.className = project.privateRepo ? "repo-link private-link" : "repo-link";
    link.textContent = project.privateRepo ? "Private repo ↗" : "View project ↗";
    link.setAttribute("aria-label", `${project.privateRepo ? "Open private" : "Open"} ${project.title} repository`);
    top.append(link);
  } else {
    const status = document.createElement("span");
    status.className = "repo-status";
    status.textContent = "No matching public repo";
    top.append(status);
  }

  const art = document.createElement("div");
  art.className = `project-art art-${project.theme}`;
  art.setAttribute("role", "img");
  art.setAttribute("aria-label", `Illustrative preview for ${project.title}`);

  if (project.image) {
    const image = document.createElement("img");
    image.className = "project-photo";
    image.src = project.image;
    image.alt = `${project.title} project artwork`;
    image.loading = "lazy";
    art.append(image);
  } else {
    const label = document.createElement("span");
    label.className = "art-label";
    label.textContent = project.category;

    const mockup = document.createElement("div");
    mockup.className = "art-mockup";
    const chrome = document.createElement("div");
    chrome.className = "art-chrome";
    chrome.innerHTML = "<i></i><i></i><i></i><span>PROJECT PREVIEW</span>";
    const body = document.createElement("div");
    body.className = "art-body";
    const icon = document.createElement("span");
    icon.className = "art-icon";
    icon.textContent = project.icon;
    const lines = document.createElement("span");
    lines.className = "art-lines";
    lines.innerHTML = "<i></i><i></i><i></i>";
    body.append(icon, lines);
    const tiles = document.createElement("div");
    tiles.className = "art-tiles";
    tiles.innerHTML = "<i></i><i></i><i></i>";
    mockup.append(chrome, body, tiles);
    art.append(label, mockup);
  }

  const info = document.createElement("div");
  info.className = "project-info";
  const category = document.createElement("p");
  category.className = "project-type";
  category.textContent = project.category;
  const title = document.createElement("h3");
  title.textContent = project.title;
  const description = document.createElement("p");
  description.textContent = project.description;
  const tags = document.createElement("div");
  tags.className = "tags";
  for (const technology of project.technologies) {
    const tag = document.createElement("span");
    tag.textContent = technology;
    tags.append(tag);
  }
  info.append(category, title, description, tags);
  card.append(top, art, info);
  return card;
}

projects.forEach((project, index) => projectGrid.append(createProjectCard(project, index)));

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

const carouselCards = Array.from(document.querySelectorAll(".carousel-card"));
const carouselCaption = document.querySelector("#carousel-caption");
const carouselCounter = document.querySelector("#carousel-counter");
const carouselNav = document.querySelector("#carousel-nav");
const featuredProjects = ["SecureSwift", "AgriStream IoT System", "Municipal Services App"];
let activeCarouselIndex = 0;

function showFeaturedProject(index) {
  activeCarouselIndex = (index + carouselCards.length) % carouselCards.length;
  carouselCards.forEach((card, cardIndex) => {
    const position = (cardIndex - activeCarouselIndex + carouselCards.length) % carouselCards.length;
    card.classList.remove("active", "prev1", "prev2");
    card.classList.add(position === 0 ? "active" : position === 1 ? "prev1" : "prev2");
    card.setAttribute("aria-hidden", String(position !== 0));
  });
  carouselCaption.textContent = featuredProjects[activeCarouselIndex];
  carouselCounter.textContent = `${String(activeCarouselIndex + 1).padStart(2, "0")} / ${String(carouselCards.length).padStart(2, "0")}`;
  Array.from(carouselNav.children).forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === activeCarouselIndex);
    dot.setAttribute("aria-current", String(dotIndex === activeCarouselIndex));
  });
}

featuredProjects.forEach((title, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = `carousel-dot${index === 0 ? " active" : ""}`;
  dot.setAttribute("aria-label", `Show ${title}`);
  dot.addEventListener("click", () => showFeaturedProject(index));
  carouselNav.append(dot);
});

document.querySelector("#carousel-prev").addEventListener("click", () => {
  showFeaturedProject(activeCarouselIndex - 1);
});
document.querySelector("#carousel-next").addEventListener("click", () => {
  showFeaturedProject(activeCarouselIndex + 1);
});
showFeaturedProject(0);
document.querySelector("#carousel").addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showFeaturedProject(activeCarouselIndex - 1);
  if (event.key === "ArrowRight") showFeaturedProject(activeCarouselIndex + 1);
});

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const cursor = document.querySelector("#cursor");
  const cursorRing = document.querySelector("#cursor-ring");
  document.body.classList.add("has-pointer");
  window.addEventListener("pointermove", (event) => {
    document.body.classList.add("cursor-ready");
    cursor.style.left = `${event.clientX - 4}px`;
    cursor.style.top = `${event.clientY - 4}px`;
    cursorRing.style.left = `${event.clientX - 16}px`;
    cursorRing.style.top = `${event.clientY - 16}px`;
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();
