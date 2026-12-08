"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface Project {
  title: string;
  desc: string;
  img: string;
  category: string;
  badge: string;
  tags: string[];
  icon: string;
}

const projects: Project[] = [
  // Web Systems
  { title: "SKSU ICT Service Desk", desc: "ICT support and ticketing system for Sultan Kudarat State University - Isulan Campus to report equipment, software, or network issues and track progress via reference codes.", img: "/SKSUICT.jpg", category: "web", badge: "Web System", tags: ["CodeIgniter 4", "MySQL"], icon: "headset" },
  { title: "Library Book Management", desc: "A full-stack library management system with REST API backend, React frontend, and MySQL database for efficient book tracking and patron management.", img: "/LBMS.png", category: "web", badge: "Web System", tags: ["Laravel REST API", "React", "TypeScript", "Tailwind CSS", "MySQL"], icon: "book" },
  { title: "ClinicCare", desc: "Clinic management and authentication system designed for seamless healthcare administration.", img: "/ClinicCare.jpg", category: "web", badge: "Web System", tags: ["PHP", "Laravel", "Tailwind CSS", "MySQL"], icon: "activity" },
  { title: "LENDSYS", desc: "Comprehensive lending administration system featuring an analytics dashboard and loan tracking.", img: "/lendsys.jpg", category: "web", badge: "Web System", tags: ["PHP", "MySQL", "JS", "Tailwind CSS"], icon: "credit-card" },
  { title: "TripTrack", desc: "Tricycle ride information, operations management, and trip reporting analytics control system for efficient transportation oversight.", img: "/TripTrack.png", category: "web", badge: "Web System", tags: ["PHP", "MySQL", "Bootstrap 5"], icon: "map-pin" },
  { title: "POS Web System", desc: "Point-of-sale system built with PHP & MySQL featuring inventory management, transaction processing, and a responsive dashboard.", img: "/pos.jpg", category: "web", badge: "Web System", tags: ["PHP", "MySQL", "Bootstrap"], icon: "shopping-cart" },
  { title: "SENIOR-CARE System", desc: "Senior citizen Engagement, Assistance, and Records management System built to streamline tracking and support for the elderly community.", img: "/senior_care.png", category: "web", badge: "Web System", tags: ["PHP", "MySQL", "Bootstrap 5"], icon: "users" },
  { title: "JemSite Media Platform", desc: "Ad-free, high-performance streaming environment for KDrama and Anime content.", img: "/JemSite.jpg", category: "web", badge: "Web System", tags: ["Node.js", "API", "React"], icon: "film" },
  // Mobile Apps
  { title: "AI Facial Assistance", desc: "AI-powered facial health assessment app built with React Native & TensorFlow. Analyzes skin conditions and provides personalized recommendations.", img: "/AiFacialAssistance.jpg", category: "mobile", badge: "Mobile App", tags: ["React Native", "Firebase", "TensorFlow"], icon: "scan-face" },
  { title: "PawCare App", desc: "Mobile application for pet care management, allowing seamless control of automated feeders and monitoring pet activities.", img: "/PawCareApp.jpg", category: "mobile", badge: "Mobile App", tags: ["Flutter", "Firebase", "IoT"], icon: "smartphone" },
  { title: "Jems App", desc: "A comprehensive Budget Tracker mobile application tailored for user convenience, featuring an intuitive UI to manage finances efficiently.", img: "/Jems.jpg", category: "mobile", badge: "Mobile App", tags: ["React Native", "Expo"], icon: "app-window" },
  // Hardware & IoT
  { title: "Medicare Arduino", desc: "Medical assistance and health monitoring system powered by Arduino and specialized bio-sensors.", img: "/Medicare.jpg", category: "hardware", badge: "Hardware", tags: ["Arduino", "C++", "Sensors"], icon: "heart-pulse" },
  { title: "Laundry Notifier", desc: "Automated system that detects when laundry is finished and sends real-time notifications.", img: "/LaundryNotifier.jpg", category: "hardware", badge: "Hardware", tags: ["Arduino", "C++", "IoT"], icon: "bell" },
  { title: "Automated Pet Feeder", desc: "Automated Pet Feeder connected and controlled using the PawCare App, enabling precise meal scheduling and monitoring.", img: "/IoTSystem.jpg", category: "hardware", badge: "IoT System", tags: ["ESP32", "IoT", "Firebase"], icon: "dog" },
];

const iconSvgs: Record<string, string> = {
  "shopping-cart": '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>',
  users: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  "map-pin": '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  activity: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  film: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>',
  "credit-card": '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',
  "scan-face": '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/></svg>',
  smartphone: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
  "app-window": '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  "heart-pulse": '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  bell: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
  dog: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 4.34-5 7.5-.86 2.242.8 4.5 2.06 4.5 1.5 0 3.13-1.5 4.44-2.5"/><path d="M14 5.172C14 3.782 15.577 2.679 17.5 3c2.823.47 4.113 4.34 5 7.5.86 2.242-.8 4.5-2.06 4.5-1.5 0-3.13-1.5-4.44-2.5"/><path d="M2 20c0-1.5 1.5-3 3-3h14c1.5 0 3 1.5 3 3v0c0 1-1 2-2 2H4c-1 0-2-1-2-2z"/></svg>',
  book: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  headset: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/></svg>',
};

const FILTERS = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "mobile", label: "Mobile" },
  { value: "hardware", label: "Hardware & IoT" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 4);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section">
      <div className="max-w-[1000px] mx-auto px-6">
        <h2 data-reveal className="font-[family-name:var(--font-sans)] text-[1.3rem] font-semibold mb-10 tracking-tight relative inline-block">
          Projects
          <span className="absolute -bottom-2 left-0 w-12 h-[3px] bg-[var(--color-accent)] rounded-full" />
        </h2>

        <div data-reveal style={{ transitionDelay: "0.08s" }} className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => {
                setActiveFilter(f.value);
                setShowAll(false);
              }}
              aria-pressed={activeFilter === f.value}
              className={`filter-btn-comp ${activeFilter === f.value ? "active" : ""}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          {visibleProjects.map((project) => (
            <button
              key={project.title}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="card project-card-comp flex flex-col text-left"
              aria-label={`View details for ${project.title}`}
            >
              <div className="project-img-wrapper-comp w-full">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="project-meta-row flex items-center justify-between gap-2 mb-3 w-full">
                <span
                  className="text-[var(--color-text-muted)]"
                  dangerouslySetInnerHTML={{ __html: iconSvgs[project.icon] || "" }}
                />
                <span className="project-badge-comp">{project.badge}</span>
              </div>
              <h3 className="font-[family-name:var(--font-sans)] text-[1rem] font-semibold tracking-tight mb-0 sm:mb-2">
                {project.title}
              </h3>
              <p className="project-desc-text text-[0.85rem] text-[var(--color-text-muted)] leading-relaxed flex-1">
                {project.desc}
              </p>
              <div className="project-tags-comp">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </button>
          ))}
        </div>

        {filteredProjects.length > 4 && (
          <div data-reveal className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="projects-toggle-btn"
            >
              {showAll ? "Show Less" : `Show All Projects (${filteredProjects.length})`}
            </button>
          </div>
        )}
      </div>

      {selectedProject
        ? createPortal(
            <div
              className="modal-overlay"
              onClick={() => setSelectedProject(null)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
            >
              <div className="project-modal-card" onClick={(e) => e.stopPropagation()}>
                <div className="project-img-wrapper-comp w-full">
                  <img
                    src={selectedProject.img}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="text-[var(--color-text-muted)]"
                    dangerouslySetInnerHTML={{ __html: iconSvgs[selectedProject.icon] || "" }}
                  />
                  <span className="project-badge-comp">{selectedProject.badge}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-[family-name:var(--font-sans)] text-[1.15rem] font-semibold tracking-tight text-[var(--color-text)] mb-2"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-[0.9rem] text-[var(--color-text-muted)] leading-relaxed">
                  {selectedProject.desc}
                </p>
                <div className="project-tags-comp">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="modal-close-btn w-full mt-5"
                >
                  Close
                </button>
              </div>
            </div>,
            document.body
          )
        : null}
    </section>
  );
}
