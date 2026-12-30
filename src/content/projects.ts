export type Screenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Category = "Mobile Apps" | "Web Apps" | "Firebase";

export type Project = {
  slug: string;
  categories: Category[];
  /** The few technologies shown on the project's card. */
  tags: string[];
  logo?: string;
  name: string;
  /** The app's name in the other languages it runs in. */
  localNames?: { text: string; lang: "ur" | "ar" }[];
  status: string;
  summary: string;
  role: string;
  problem: string;
  features: string[];
  howItWorks: string[];
  decision: { title: string; body: string[]; code?: { label: string; text: string } };
  builtWith: string[];
  links: { label: string; href: string }[];
  screenshots: Screenshot[];
  /** In Muhammad's own words. The section appears once this has text. */
  reflection?: { learned: string; improve: string };
};

const phone = { width: 630, height: 1278 };

export const projects: Project[] = [
  {
    slug: "hirenear",
    categories: ["Mobile Apps", "Firebase"],
    tags: ["Flutter", "Firebase", "Provider"],
    name: "HireNear",
    status: "Live on Google Play",
    summary:
      "A marketplace where customers find and book local skilled workers such as electricians, plumbers and carpenters.",
    role: "Designed, built and published by me as my final year project. A later redesign, developed with Ashfaq Khan, is in the GitHub repository.",
    problem:
      "People often find an electrician or a plumber by asking around. HireNear puts local workers in one place, so a customer can compare them, book one for a set date and time, and follow what happens next.",
    features: [
      "Customer and worker accounts",
      "Service categories, search and worker profiles",
      "Booking by date, time and location, with status tracking and cancellation",
      "Workers accept, reject and complete requests",
      "Favourites, ratings, reviews and in-app notifications",
    ],
    howItWorks: [
      "A customer picks a service, opens a worker's profile and sends a booking request with a date, time and location.",
      "The request appears on the worker's dashboard as pending. The worker accepts or rejects it, and marks it complete when the job is done.",
      "The customer sees each status in their bookings, and can cancel or leave a review.",
    ],
    decision: {
      title: "One booking record for both sides",
      body: [
        "Customers and workers need different screens for the same job. Each booking is one document in Cloud Firestore, and its status moves from pending to accepted to completed, or ends as rejected or cancelled.",
        "Both screens read that same document, so there are no separate customer and worker copies to keep in step.",
      ],
    },
    builtWith: ["Flutter", "Dart", "Provider", "Firebase Authentication", "Cloud Firestore"],
    links: [
      {
        label: "HireNear on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.hirenear.myapp",
      },
      {
        label: "HireNear code on GitHub",
        href: "https://github.com/MuhammadZahidullah/hire_near_fyp",
      },
    ],
    screenshots: [
      {
        src: "/images/hirenear-home.webp",
        alt: "HireNear home screen with a search box, eight service categories and a list of popular workers",
        caption: "Home: search, categories and popular workers",
        ...phone,
      },
      {
        src: "/images/hirenear-category.webp",
        alt: "HireNear driver category with filters and worker cards showing ratings and service fees",
        caption: "Category: filter workers and compare them",
        ...phone,
      },
      {
        src: "/images/hirenear-bookings.webp",
        alt: "HireNear bookings screen with pending, completed and cancelled tabs",
        caption: "Bookings: the customer follows each request",
        ...phone,
      },
      {
        src: "/images/hirenear-worker.webp",
        alt: "HireNear worker dashboard showing accepted jobs with a complete job button",
        caption: "Dashboard: the worker manages their jobs",
        ...phone,
      },
    ],
  },
  {
    slug: "suffah-education",
    categories: ["Mobile Apps", "Firebase"],
    tags: ["Flutter", "Firebase", "Clean Architecture"],
    logo: "/images/suffah-logo.webp",
    name: "Suffah Education",
    localNames: [
      { text: "صفہ ایجوکیشن", lang: "ur" },
      { text: "تعليم الصفة", lang: "ar" },
    ],
    status: "In closed testing",
    summary: "A management app for madrasas, in English, Urdu and Arabic.",
    role: "I'm developing this app, and it is now in closed testing on Google Play.",
    problem:
      "A madrasa keeps track of attendance, marks, fees and lessons for every student. Suffah Education brings those records into one app, in the languages its staff and students use.",
    features: [
      "Separate access for super admins, institution admins, teachers and students",
      "Attendance, exams and marks, fees, lesson progress and an academic calendar",
      "PDF reports for attendance, fees and lesson progress",
      "Several institutions in one app, each with separate data",
    ],
    howItWorks: [
      "A super admin approves institutions. Each institution's admin then manages its classes, subjects, teachers, students and fees.",
      "Teachers mark attendance, enter marks and record lesson progress for the classes assigned to them.",
      "Students see their own attendance, results, fees and progress.",
    ],
    decision: {
      title: "The database decides who can see what",
      body: [
        "Hiding a button in the app doesn't protect student records. In Suffah Education, Firestore security rules check a user's role, institution and class on the server, so a teacher can only reach the classes assigned to them.",
        "Each assignment is its own small document, named after the teacher and the class. The rule looks it up and checks that it is active and belongs to the same institution.",
      ],
      code: {
        label: "From the app's Firestore security rules",
        text: `function canTeacherAccessClass(classId) {
  let accessId = currentTeacherId() + '_' + classId;

  let accessPath =
    /databases/$(database)/documents/teacherClassAccess/$(accessId);

  return classId is string
    && classId != ''
    && exists(accessPath)
    && get(accessPath).data.teacherId == currentTeacherId()
    && get(accessPath).data.classId == classId
    && get(accessPath).data.isActive == true
    && get(accessPath).data.institutionId == userInstitutionId();
}`,
      },
    },
    builtWith: [
      "Flutter",
      "Dart",
      "Provider",
      "Firebase Authentication",
      "Cloud Firestore",
      "Cloud Functions",
      "feature-based Clean Architecture",
    ],
    links: [
      {
        label: "Suffah Education code on GitHub",
        href: "https://github.com/MuhammadZahidullah/madrasa_sofa/tree/suffah-mvp-completion",
      },
    ],
    screenshots: [],
  },
  {
    slug: "portfolio",
    categories: ["Web Apps"],
    tags: ["Next.js", "React", "TypeScript"],
    name: "This Portfolio",
    status: "Live on the web",
    summary: "The website you're reading, built with modern web tools as I learn full-stack work.",
    role: "I set the direction, content and visual design, and built it with AI assistance.",
    problem:
      "An employer should be able to see what I've built, and check it, in a minute or two. This site puts working links and real screenshots first.",
    features: [
      "Works on phones, tablets and computers",
      "Built to work with a keyboard and screen readers",
      "Each project has its own case study",
    ],
    howItWorks: [
      "The text and project details live in two content files, separate from the page layouts.",
      "Each change is built and tested automatically on GitHub, then published to GitHub Pages.",
    ],
    decision: {
      title: "Plain files, no server",
      body: [
        "Nothing on this site changes from one visitor to the next, so every page is built ahead of time and served as a plain file.",
        "That keeps it fast and free to host, with no server to maintain.",
      ],
    },
    builtWith: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GitHub Actions"],
    links: [
      {
        label: "Portfolio code on GitHub",
        href: "https://github.com/MuhammadZahidullah/muhammadzahidullah.github.io",
      },
    ],
    screenshots: [],
  },
];
