export const siteConfig = {
  name: "enspeek.ai",
  description: "Create studies, generate questions, and launch surveys instantly with AI.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  keywords: ["AI", "Survey", "Study Creation", "Question Generator", "Analytics", "Education", "Research"],
  links: {
    email: "support@enspeek.ai",
  },
  header: [
    {
      trigger: "Features",
      content: {
        main: {
          title: "AI-Powered Research Tools",
          description: "Work faster and smarter with AI-generated studies, questions, and surveys.",
          href: "#",
        },
        items: [
          {
            href: "#",
            title: "Create Study",
            description: "Turn any topic into a structured study in seconds.",
          },
          {
            href: "#",
            title: "Generate Questions",
            description: "AI-generated quizzes, exams, and survey questions tailored to your content.",
          },
          {
            href: "#",
            title: "Launch Surveys",
            description: "Easily create and share surveys with live links.",
          },
          {
            href: "#",
            title: "Analytics Dashboard",
            description: "Get instant insights with word clouds, charts, and reports.",
          },
          {
            href: "#",
            title: "Collaboration",
            description: "Invite teammates or classmates to work together seamlessly.",
          },
        ],
      },
    },
    {
      trigger: "Solutions",
      content: {
        items: [
          {
            title: "For Students",
            href: "#",
            description: "Generate study material, practice questions, and exam prep instantly.",
          },
          {
            title: "For Teachers",
            href: "#",
            description: "Create tests, quizzes, and interactive surveys for classrooms.",
          },
          {
            title: "For Researchers",
            href: "#",
            description: "Design surveys, collect responses, and analyze data with AI.",
          },
          {
            title: "For Businesses",
            href: "#",
            description: "Collect employee or customer feedback through smart surveys.",
          },
          {
            title: "For Enterprises",
            href: "#",
            description: "Scalable survey and analytics tools for large organizations.",
          },
        ],
      },
    },
    {
      href: "/blog",
      label: "Blog",
    },
  ],
  faqs: [
    {
      question: "What is Enspeek?",
      answer: (
        <span>
          Enspeek is an AI-powered platform that helps you create studies,
          generate questions, launch surveys, and analyze responses—all in one place.
        </span>
      ),
    },
    {
      question: "How does Enspeek save time?",
      answer: (
        <span>
          Instead of manually preparing study materials or surveys, Enspeek uses AI
          to instantly generate structured content and analytics, so you can focus
          on insights and decision-making.
        </span>
      ),
    },
    {
      question: "Who can use Enspeek?",
      answer: (
        <span>
          Enspeek is designed for students, teachers, researchers, and businesses.
          Whether you’re preparing for exams, teaching a class, or collecting
          customer feedback, Enspeek makes it effortless.
        </span>
      ),
    },
    {
      question: "What kind of analytics does Enspeek provide?",
      answer: (
        <span>
          Enspeek automatically generates data visualizations such as word clouds,
          charts, and percentage breakdowns, helping you make sense of survey and
          study results instantly.
        </span>
      ),
    },
    {
      question: "Do I need technical skills to use Enspeek?",
      answer: (
        <span>
          No technical skills are required. Enspeek is built with a simple,
          conversational interface that guides you step by step—perfect for both
          beginners and professionals.
        </span>
      ),
    },
  ],
};

export type SiteConfig = typeof siteConfig;
