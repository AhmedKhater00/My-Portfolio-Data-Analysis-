import MyImage from "../../public/images/MyPhoto.webp"
export const portfolio = {
  name: "Ahmed Khater",
  brand: "Ahmed Khater",
  roles: [
    "Data Analyst",
    "Data Engineer",
    "Data Scientist",
    "AI Automation Engineer",
    "BI Developer",
  ],
  location: "Cairo, Egypt",
  email: "ahmedaakhater@gmail.com",
  phone: "+20 155 538 4472",
  profileImage:
    MyImage,
  resumeUrl: "",
  greeting: "Hello, I’m",
  heroStatement: "I turn scattered data into clear decisions.",
  summary:
    "I build dependable data products—from tidy pipelines and well-shaped models to dashboards that help teams see what matters, ask better questions, and move with confidence.",
  about:
    "I’m a data professional who enjoys the full journey: understanding a business question, making its data trustworthy, and shaping the answer into an experience people can actually use. I value thoughtful modeling, calm collaboration, and clear explanations as much as the final chart.",
  locationNote: "Available for remote collaboration",
  demoNotice:
    "Fictional portfolio content for demonstration. Replace identity, sample metrics, contact details, credentials, and links before publishing.",
  stats: [
    { value: "12+", label: "projects" },
    { value: "4", label: "domains" },
    { value: "8+", label: "Tools explored" },
  ],
  socials: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/ahmed-khater-1bb2a324a/",
      handle: "Profile",
    },
    { name: "GitHub", url: "https://github.com/AhmedKhater00", handle: "Sample repos" },
  ],
  freelance: [
    { name: "Upwork", url: "https://www.upwork.com/" },
    { name: "Mostaql", url: "https://mostaql.com/" },
  ],
} as const;