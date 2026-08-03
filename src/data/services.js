import {
  ClipboardCheck,
  Bot,
  Server,
  FileText,
  Workflow,
  Bug,
} from "lucide-react";

const services = [
  {
    icon: ClipboardCheck,
    title: "Manual Testing",
    description:
      "Perform functional, regression, smoke, sanity, exploratory, and user acceptance testing to ensure high-quality software releases.",
  },

  {
    icon: Bot,
    title: "Test Automation",
    description:
      "Build and maintain scalable automation frameworks using Playwright and Cypress to accelerate regression testing and improve reliability.",
  },

  {
    icon: Server,
    title: "API Testing",
    description:
      "Validate REST APIs using Postman and automated API tests to ensure correctness, security, and seamless system integration.",
  },

  {
    icon: FileText,
    title: "Test Documentation",
    description:
      "Prepare comprehensive test plans, test cases, checklists, traceability matrices, and execution reports for complete test coverage.",
  },

  {
    icon: Workflow,
    title: "CI/CD Testing",
    description:
      "Integrate automated tests into CI/CD pipelines to provide rapid feedback and maintain software quality throughout the delivery process.",
  },

  {
    icon: Bug,
    title: "Bug Reporting",
    description:
      "Create detailed, reproducible bug reports with supporting evidence, logs, and screenshots to speed up issue resolution.",
  },
];

export default services;
