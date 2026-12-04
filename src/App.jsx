import {
  ArrowDown, ArrowUpRight, AtSign, BarChart3, BookOpen, Code2,
  Github, GraduationCap, Layers3, Mail, Menu, MessageCircle, Mic,
  Plane, Send, Server, X
} from "lucide-react";
import { useState } from "react";

const navLinks = [["Work", "#work"], ["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"]];

const projects = [
  {
    number: "01",
    name: "Capital Connect",
    type: "Full-stack application",
    description: "A flight-training portal for students, instructors and administrators, with role-based dashboards, account management, flight schedules and booking workflows.",
    stack: ["React", "Ruby on Rails", "PostgreSQL", "REST API"],
    icon: Plane,
    featured: true,
    links: [
      ["Frontend", "https://github.com/codertinie/Capital-Connect-Client"],
      ["API", "https://github.com/codertinie/Capital-Connect-API"]
    ]
  },
  {
    number: "02",
    name: "AI Exam Generator",
    type: "Education technology",
    description: "A tool to help teachers turn curriculum material into structured exam questions and manage assessments.",
    stack: ["Django", "AI", "REST API"],
    icon: BookOpen
  },
  {
    number: "03",
    name: "Inventory & Sales Manager",
    type: "Business software",
    description: "A small-business tool for tracking products, stock levels and sales, with low-stock alerts and performance summaries.",
    stack: ["React", "JavaScript", "SQL"],
    icon: BarChart3
  },
  {
    number: "04",
    name: "Smart Voice Assistant",
    type: "AI experiment",
    description: "A lightweight assistant exploring speech recognition, voice commands, sentiment analysis and translation.",
    stack: ["Python", "Speech recognition", "NLP"],
    icon: Mic
  },
  {
    number: "05",
    name: "Hand Gesture Control",
    type: "Computer vision",
    description: "An experiment that recognises hand gestures and uses them as inputs for simple interactive controls.",
    stack: ["Python", "OpenCV", "MediaPipe"],
    icon: Layers3
  }
];

const skillGroups = [
  ["Frontend", ["HTML & CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap"]],
  ["Backend", ["Python", "Django", "Flask", "Ruby on Rails", "REST APIs"]],
  ["Data & AI", ["Pandas", "NumPy", "Matplotlib", "Scikit-learn", "OpenCV"]],
  ["Tools", ["Git & GitHub", "SQL", "Postman", "VS Code", "Google Colab"]]
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav container">
        <a className="brand" href="#home"><span className="brand-mark">m.</span> Martin Munyao</a>
        <div className="nav-links">
          {navLinks.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </div>
        <a className="nav-contact" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>
      {menuOpen && <div className="mobile-menu">
        {navLinks.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </div>}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="hero-main">
        <p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · NAIROBI, KENYA</p>
        <h1>I build useful things<br />with <em>thoughtful code.</em></h1>
        <p className="hero-description">
          I'm Martin, a software engineer and coding educator. I enjoy turning
          complex ideas into clear, practical digital experiences.
        </p>
        <div className="hero-buttons">
          <a className="button button-primary" href="#work">View selected work <ArrowDown size={16} /></a>
          <a className="button button-text" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
        </div>
        <div className="hero-meta">
          <span><Code2 size={16} /> Web development</span>
          <span><BookOpen size={16} /> Coding education</span>
          <span><BarChart3 size={16} /> AI & data</span>
        </div>
      </div>
      <div className="hero-aside" aria-label="Portfolio introduction">
        <div className="hero-card">
          <div className="hero-card-top"><span>IN A NUTSHELL</span><span>001 / 003</span></div>
          <div className="hero-monogram">M<span>.</span></div>
          <div className="hero-card-bottom">
            <strong>Curious by nature.</strong>
            <span>Building with purpose, learning as I go.</span>
          </div>
        </div>
        <p className="hero-note">A little engineering.<br />A little creativity.<br />A lot of curiosity.</p>
      </div>
      <a className="scroll-link" href="#work">SCROLL TO EXPLORE <span>↓</span></a>
    </section>
  );
}

function SectionTitle({ eyebrow, title, description }) {
  return <div className="section-title">
    <p className="eyebrow">{eyebrow}</p>
    <h2>{title}</h2>
    {description && <p className="section-description">{description}</p>}
  </div>;
}

function ProjectCard({ project }) {
  const Icon = project.icon;
  return (
    <article className={`project-card ${project.featured ? "project-featured" : ""}`}>
      <div className={`project-visual visual-${project.number}`}>
        <span className="project-number">{project.number}</span>
        <div className="project-icon"><Icon size={project.featured ? 42 : 34} strokeWidth={1.5} /></div>
        {project.featured && <div className="project-visual-label">FLIGHT TRAINING PLATFORM</div>}
      </div>
      <div className="project-content">
        <p className="project-type">{project.type}</p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <div className="tag-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
        {project.links && <div className="project-links">
          {project.links.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer">{label} repository <ArrowUpRight size={14} /></a>)}
        </div>}
      </div>
    </article>
  );
}

function Work() {
  return (
    <section className="section section-muted" id="work">
      <div className="container">
        <SectionTitle eyebrow="01 / SELECTED WORK" title={<>A selection of things<br />I've <em>worked on.</em></>} description="A few projects across web development, education and experimentation." />
        <div className="projects-grid">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div>
        <a className="all-work-link" href="https://github.com/codertinie" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15} /></a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section container" id="about">
      <div className="about-layout">
        <SectionTitle eyebrow="02 / ABOUT" title={<>Technology should<br />feel <em>human.</em></>} />
        <div className="about-copy">
          <p className="about-lead">I care about the problem behind the code.</p>
          <p>My work brings together software engineering, education and a practical approach to problem-solving. I enjoy building tools that make everyday tasks easier, and helping other people understand how technology works.</p>
          <p>Whether I'm working on an application or teaching a new concept, I value clarity, usefulness and steady improvement.</p>
          <div className="about-facts">
            <div><span>BASED IN</span><strong>Nairobi, Kenya</strong></div>
            <div><span>INTERESTS</span><strong>Software · AI · Education</strong></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-muted" id="skills">
      <div className="container">
        <SectionTitle eyebrow="03 / SKILLS" title={<>A practical <em>toolkit.</em></>} description="The technologies I use to explore ideas and build working products." />
        <div className="skills-grid">
          {skillGroups.map(([name, items], index) => <article className="skill-card" key={name}>
            <div className="skill-card-heading"><span>0{index + 1}</span><h3>{name}</h3></div>
            <div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
          </article>)}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const entries = [
    ["2025", "Master's in Computer Science", "University of Nairobi"],
    ["2022 — 2023", "Software Engineering Certificate", "Moringa School"],
    ["2014 — 2020", "BSc Computer Science", "University of Nairobi"],
    ["TEACHING", "Coding Instructor", "Live online lessons in Python, JavaScript and problem-solving."]
  ];
  return (
    <section className="section container" id="experience">
      <div className="experience-layout">
        <SectionTitle eyebrow="04 / EXPERIENCE & LEARNING" title={<>Learning is part<br />of the <em>work.</em></>} description="A foundation in computer science, hands-on software training and experience helping young learners build confidence with code." />
        <div className="timeline">
          {entries.map(([date, title, detail]) => <article className="timeline-entry" key={title}>
            <span className="timeline-date">{date}</span>
            <div><h3>{title}</h3><p>{detail}</p></div>
          </article>)}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [opened, setOpened] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get("subject") || "Portfolio enquiry");
    const body = encodeURIComponent(`Hi Martin,\n\n${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
    window.location.href = `mailto:munyao25@gmail.com?subject=${subject}&body=${body}`;
    setOpened(true);
  }
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-layout">
        <div>
          <SectionTitle eyebrow="05 / CONTACT" title={<>Have something<br /><em>in mind?</em></>} description="Have a project, an idea or an opportunity to discuss? I'd be glad to hear from you." />
          <a className="contact-email" href="mailto:munyao25@gmail.com">munyao25@gmail.com <ArrowUpRight size={18} /></a>
          <div className="social-links">
            <a href="https://github.com/codertinie" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
            <a href="mailto:munyao25@gmail.com"><Mail size={16} /> Email</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Name<input name="name" placeholder="Your name" required /></label>
          <label>Email<input name="email" type="email" placeholder="you@example.com" required /></label>
          <label>Subject<input name="subject" placeholder="What would you like to discuss?" /></label>
          <label>Message<textarea name="message" rows="4" placeholder="Write your message..." required /></label>
          <button className="button button-light" type="submit">{opened ? "Open your email app" : "Prepare email"} <Send size={15} /></button>
          <p className="form-hint">Your email app will open with the message filled in.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="footer"><div className="container footer-inner">
    <a className="brand" href="#home"><span className="brand-mark">m.</span> Martin Munyao</a>
    <span>Designed and built with care · Kenya</span>
    <a href="#home">Back to top ↑</a>
  </div></footer>;
}

export default function App() {
  return <><Header /><main><Hero /><Work /><About /><Skills /><Experience /><Contact /></main><Footer /></>;
}
