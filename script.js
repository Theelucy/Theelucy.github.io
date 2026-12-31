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
    imageAlt: "SecureSwift project banner artwork",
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
    image: "assets/projects/abc-retail.png",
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
    image: "assets/projects/agristream.png",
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
    image: "assets/projects/municipal-services.png",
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
    image: "assets/projects/product-management.png",
  },
  {
    title: "Student Wellness Website (Study Break Studio)",
    year: "2025",
    category: "Web application · Student wellbeing",
    description: "A student-focused wellness and self-care website with services, offers, and appointment booking.",
    technologies: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Theelucy/Study-Break-Studio",
    privateRepo: true,
    theme: "learning",
    icon: "Ed",
    image: "assets/projects/study-break-studio.png",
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
    image: "assets/projects/qhawelami.png",
  },
  {
    title: "TerraBloom",
    year: "2025",
    category: "Agriculture · Smart farming",
    description: "A smart agriculture website with farm insights, IoT monitoring, crop information, and sustainable farming resources.",
    technologies: ["HTML", "CSS", "JavaScript", "IoT"],
    repo: "https://github.com/Theelucy/Terrabloom",
    privateRepo: true,
    theme: "agri",
    icon: "Ag",
    image: "assets/projects/terrabloom.png",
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
    image: "assets/projects/robocodes.png",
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
    image: "assets/projects/aquaguard.png",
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
    image: "assets/projects/my-campus-cafe.png",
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
    image: "assets/projects/academic-wellbeing.png",
  },
  {
    title: "StudentSavers",
    year: "2025",
    category: "Student learning · Wellbeing",
    description: "A learning platform for student support, academic success, wellness, and community.",
    technologies: ["Django", "Python", "HTML", "CSS"],
    repo: "https://github.com/Theelucy/HCIAssignment2025",
    privateRepo: true,
    theme: "network",
    icon: "SS",
    image: "assets/projects/studentsavers.png",
  },
  {
    title: "Earth_Beyond",
    year: "GitHub project",
    category: "Education · Space exploration",
    description: "An educational website exploring Earth, the planets, and space science.",
    technologies: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Theelucy/Earth_Beyond",
    privateRepo: true,
    theme: "network",
    icon: "E",
    image: "assets/projects/earth-beyond.png",
  },
  {
    title: "Ikhaya Lo Musa",
    year: "GitHub project",
    category: "Community · Support platform",
    description: "A community ministry platform for sharing practical support, donations, and volunteer opportunities.",
    technologies: ["React", "JavaScript", "CSS"],
    repo: "https://github.com/Theelucy/ikhaya-lo-musa",
    privateRepo: true,
    theme: "wellness",
    icon: "I",
    image: "assets/projects/ikhaya-lo-musa.png",
  },
  {
    title: "Food Parcels SPU",
    year: "GitHub project",
    category: "Community · Food support",
    description: "A food parcel project supporting people in need through community food assistance.",
    technologies: ["React", "JavaScript", "Firebase"],
    repo: "https://github.com/Theelucy/Food-Parcels-SPU",
    privateRepo: true,
    theme: "business",
    icon: "FP",
    image: "assets/projects/food-parcels.png",
  },
  {
    title: "TelkomProj",
    year: "GitHub project",
    category: "Games · Interactive learning",
    description: "A collection of interactive games and activities, including robot navigation missions.",
    technologies: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Theelucy/TelkomProj",
    privateRepo: true,
    theme: "learning",
    icon: "T",
    image: "assets/projects/telkom-proj.png",
  },
  {
    title: "GreenTech",
    year: "GitHub project",
    category: "Agriculture · Sustainability",
    description: "A farming information and crop-management website focused on sustainable agriculture.",
    technologies: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Theelucy/GreenTech",
    privateRepo: true,
    theme: "agri",
    icon: "G",
    image: "assets/projects/greentech.png",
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
    image.alt = project.imageAlt || `Screenshot of the ${project.title} project homepage`;
    image.loading = "eager";
    image.decoding = "async";
    image.addEventListener("error", () => {
      if (!image.src.endsWith("/assets/portfolio-home.png")) {
        image.src = "assets/portfolio-home.png";
        image.alt = `Portfolio preview for ${project.title}`;
      }
    });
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
