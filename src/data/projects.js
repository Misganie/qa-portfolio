const projects = [
  {
    id: 1,

    title: "Inventory Management System (IMS)",

    role: "QA & Test Automation Engineer",

    summary:
      "Developed and maintained a Playwright automation framework for a web-based Inventory Management System. Performed manual, regression, smoke, exploratory, and API testing to ensure software quality across multiple business modules.",

    image: "/projects/ims.png",

    tools: ["Playwright", "TypeScript", "Postman", "Jira", "Git", "VS Code"],

    responsibilities: [
      "Designed and maintained a scalable Playwright automation framework.",
      "Implemented the Page Object Model (POM) for reusable test components.",
      "Created automated regression test suites.",
      "Performed functional, smoke, and regression testing.",
      "Validated REST APIs using Postman.",
      "Logged, tracked, and verified defects in Jira.",
      "Collaborated with developers to reproduce and resolve issues.",
    ],

    testingScope: [
      "Authentication",
      "Inventory",
      "Purchase Requests",
      "Approval Workflow",
      "Store Management",
      "Reports",
    ],

    achievements: [
      "Improved regression testing efficiency through automation.",
      "Enhanced test coverage for critical business workflows.",
      "Reduced repetitive manual testing effort.",
      "Improved defect reporting quality with detailed bug documentation.",
    ],

    github: "",

    demo: "",
  },

  {
    id: 2,

    title: "Project Management System (PM System)",

    role: "QA Engineer",

    summary:
      "Performed comprehensive manual testing of a Project Management System covering project planning, BOQ management, approval workflows, scheduling, and reporting while identifying functional, validation, and usability defects.",

    image: "/projects/pms.png",

    tools: ["Manual Testing", "Jira", "Excel", "Postman", "SQL"],

    responsibilities: [
      "Executed functional and exploratory testing.",
      "Validated Bill of Quantities (BOQ) workflows.",
      "Verified approval and project lifecycle processes.",
      "Created detailed bug reports with clear reproduction steps.",
      "Performed regression testing after bug fixes.",
      "Verified exported reports and application data consistency.",
    ],

    testingScope: [
      "Project Creation",
      "BOQ",
      "Approval Workflow",
      "Scheduling",
      "Reports",
      "User Permissions",
    ],

    achievements: [
      "Identified critical validation issues affecting BOQ processing.",
      "Improved software quality through comprehensive regression testing.",
      "Documented reproducible defects for faster developer resolution.",
    ],

    github: "",

    demo: "",
  },

  {
    id: 3,

    title: "Personal QA Portfolio Website",

    role: "Frontend Developer & QA Engineer",

    summary:
      "Designed and developed a modern responsive portfolio website to showcase QA engineering expertise, automation projects, technical skills, and professional experience using React and Tailwind CSS.",

    image: "/projects/portfolio.png",

    tools: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vite",
      "GitHub",
    ],

    responsibilities: [
      "Designed responsive user interfaces.",
      "Built reusable React components.",
      "Implemented smooth animations using Framer Motion.",
      "Applied modern UI/UX principles.",
      "Optimized application performance.",
    ],

    testingScope: [
      "Responsive Design",
      "Navigation",
      "Animations",
      "Accessibility",
      "Performance",
    ],

    achievements: [
      "Built a modern single-page portfolio using React.",
      "Implemented reusable component architecture.",
      "Created an engaging user experience with smooth animations.",
    ],

    github: "",

    demo: "",
  },
];

export default projects;
