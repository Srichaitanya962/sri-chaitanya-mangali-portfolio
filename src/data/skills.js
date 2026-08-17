// Skills are grouped by category and rendered with .map() in Skills.jsx.
// level must be one of: "comfortable" | "working" | "learning"
// (no fake percentages — just honest, professional labels)

export const skillGroups = [
  {
    category: "Programming",
    items: [
      { name: "Python", level: "comfortable" },
      { name: "Java", level: "working" },
      { name: "JavaScript", level: "comfortable" },
      { name: "PHP", level: "working" },
      { name: "SQL", level: "comfortable" },
      { name: "HTML", level: "comfortable" },
      { name: "CSS", level: "comfortable" },
    ],
  },
  {
    category: "Web Development",
    items: [
      { name: "HTML5", level: "comfortable" },
      { name: "CSS3", level: "comfortable" },
      { name: "JavaScript", level: "comfortable" },
      { name: "Responsive Web Design", level: "comfortable" },
      { name: "Frontend Development", level: "comfortable" },
      { name: "Backend Development", level: "working" },
      { name: "REST API Concepts", level: "working" },
    ],
  },
  {
    category: "Frameworks / Backend",
    items: [
      { name: "Django", level: "working" },
      { name: "FastAPI", level: "learning" },
      { name: "PHP", level: "working" },
      { name: "Node.js", level: "learning" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MySQL", level: "comfortable" },
      { name: "SQLite", level: "comfortable" },
      { name: "MongoDB Concepts", level: "learning" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", level: "comfortable" },
      { name: "GitHub", level: "comfortable" },
      { name: "VS Code", level: "comfortable" },
      { name: "PyCharm", level: "comfortable" },
      { name: "Android Studio", level: "working" },
      { name: "Postman", level: "working" },
    ],
  },
  {
    category: "Other Areas",
    items: [
      { name: "CRUD Applications", level: "comfortable" },
      { name: "Authentication", level: "working" },
      { name: "Database Management", level: "comfortable" },
      { name: "API Integration", level: "working" },
      { name: "Software Development", level: "comfortable" },
      { name: "Web Application Development", level: "comfortable" },
    ],
  },
];
