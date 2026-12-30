import type { BrandName, IconName } from "@/components/icon";

export const site = {
  name: "Muhammad Zahidullah Khan",
  url: "https://muhammadzahidullah.github.io",
  title: "Muhammad Zahidullah Khan, Flutter and Firebase developer",
  description:
    "Software engineering graduate building mobile apps with Flutter and Firebase. I built and published HireNear, a local services marketplace, on Google Play.",
  ambition: "Full-Stack AI Systems Engineer (aspiring)",
  availability: "Open to remote roles and relocation. Also available for freelance projects.",
  location: "Khyber Pakhtunkhwa, Pakistan",
  email: "kmuhammadzahidullah@gmail.com",
  github: "https://github.com/MuhammadZahidullah",
  linkedin: "https://linkedin.com/in/muhammadzahidullah",
  /** Put the PDF in `public/` and set this to its path, e.g. "/cv.pdf", to show the button. */
  cv: null as string | null,
};

export const pages = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Skills", href: "/skills/" },
  { label: "Projects", href: "/projects/" },
  { label: "Contact", href: "/contact/" },
];

export const services: { title: string; short: string; text: string; icon: IconName }[] = [
  {
    title: "Mobile Development",
    short: "Flutter, Dart and Firebase.",
    text: "Building mobile apps with Flutter and Dart, connected to Firebase.",
    icon: "smartphone",
  },
  {
    title: "Web Development",
    short: "Learning Next.js, React and TypeScript.",
    text: "Learning to build web applications with Next.js, React and TypeScript.",
    icon: "globe",
  },
  {
    title: "AI Engineering",
    short: "Exploring LLMs and intelligent applications.",
    text: "Exploring LLM integration and intelligent systems. This is where I'm heading next.",
    icon: "brain",
  },
];

type Skill = { name: string; learning?: boolean };

export const skillCards: { title: string; text: string; icon: IconName; skills: Skill[] }[] = [
  {
    title: "Mobile Development",
    text: "My main work: mobile apps with Flutter and Dart.",
    icon: "smartphone",
    skills: [
      { name: "Flutter and Dart" },
      { name: "State management (Provider)" },
      { name: "Publishing on Google Play" },
    ],
  },
  {
    title: "Backend and Cloud",
    text: "Login, data and access control with Firebase.",
    icon: "cloud",
    skills: [
      { name: "Firebase Authentication and Cloud Firestore" },
      { name: "Firestore security rules" },
      { name: "REST APIs" },
      { name: "Cloud computing", learning: true },
    ],
  },
  {
    title: "Architecture and Tools",
    text: "How I organise and track my code.",
    icon: "box",
    skills: [
      { name: "Clean Architecture" },
      { name: "Git and GitHub" },
      { name: "Android Studio and VS Code" },
    ],
  },
  {
    title: "Programming Languages",
    text: "Languages I know besides Dart.",
    icon: "code-xml",
    skills: [{ name: "Python" }, { name: "C and C++" }, { name: "C#" }],
  },
  {
    title: "Web Development",
    text: "Growing from mobile into full-stack work.",
    icon: "globe",
    skills: [
      { name: "HTML and CSS" },
      { name: "JavaScript and TypeScript", learning: true },
      { name: "React and Next.js", learning: true },
      { name: "Tailwind CSS", learning: true },
    ],
  },
  {
    title: "AI Engineering",
    text: "The direction I'm working towards.",
    icon: "cpu",
    skills: [
      { name: "LLM integration", learning: true },
      { name: "AI-powered applications", learning: true },
    ],
  },
];

export const technologies: { name: string; icon: BrandName; color: string; learning?: boolean }[] = [
  { name: "Flutter", icon: "flutter", color: "#47c5fb" },
  { name: "Dart", icon: "dart", color: "#40c4ff" },
  { name: "Firebase", icon: "firebase", color: "#ffca28" },
  { name: "Git", icon: "git", color: "#ff6a4d" },
  { name: "GitHub", icon: "github", color: "#ffffff" },
  { name: "React", icon: "react", color: "#61dafb", learning: true },
  { name: "Next.js", icon: "nextdotjs", color: "#ffffff", learning: true },
  { name: "TypeScript", icon: "typescript", color: "#5a9ff0", learning: true },
  { name: "Tailwind CSS", icon: "tailwindcss", color: "#38bdf8", learning: true },
];

export const interests = [
  "Flutter and Dart",
  "Firebase",
  "Web development",
  "AI and LLMs",
  "Cloud computing",
  "Clean Architecture",
];

export const languages = "Pashto (native), Urdu (fluent), English (professional working proficiency)";
