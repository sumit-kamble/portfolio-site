import type { ContactLink, FocusArea } from "@/types/portfolio";

export const profile = {
  name: "Sumit Kamble",
  role: "Software Engineer",
  headline: "Hi, I'm Sumit",
  summary:
    "Building scalable backend systems, exploring distributed architectures and engineering practical AI applications.",
  focusAreas: [
    {
      title: "Backend",
      description:
        "Designing and developing backend services, APIs and microservice based applications. Focused on clean architecture, performance optimization and maintainable code.",
    },
    {
      title: "Systems",
      description:
        "Building low level systems, like an HTTP/1.1 server, chat rooms. Exploring TCP, HTTP internals, connection management and concurrent request handling.",
    },
    {
      title: "Applied AI",
      description:
        "Building AI-powered applications using LLMs, Retrieval-Augmented Generation (RAG). Integrating AI capabilities into applications.",
    },
  ] satisfies FocusArea[],
  stackHighlights: [
    "Java /Spring-Boot",
    "Go",
    "C++",
    "Python /FastAPI",
    "React",
    "PostgreSQL",
    "Docker",
    "Kubernetes",
    "AWS",
    "GCP",
    "Kafka",
    "RabbitMQ",
  ],
  contactLinks: [
    {
      label: "Email",
      value: "sumitbkamble2@gmail.com",
      href: "mailto:sumitbkamble2@gmail.com",
    },
    {
      label: "GitHub",
      value: "github.com/sumit-kamble",
      href: "https://github.com/sumit-kamble",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/sumitkamble7",
      href: "https://www.linkedin.com/in/sumitkamble7",
    },
    {
      label: "Resume",
      value: "sumit-kamble-resume",
      href: "https://drive.google.com/file/d/1y1aoHFyfQL0XImVb4n_Ag61no1fesFXW/view",
    },
  ] satisfies ContactLink[],
};
