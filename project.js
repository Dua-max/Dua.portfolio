const projects = {
  florist: {
    title: "Florist Website", category: "Web Development", tools: "HTML · CSS · JavaScript (edit)", role: "Personal project (edit)",
    lead: "A website project exploring how a floral brand can be presented through a thoughtful digital experience.",
    overview: "Describe the idea behind your florist website, the audience it is intended for, and the problem or need it addresses.",
    contribution: "Replace this with the parts you personally designed and developed. Mention your actual responsibilities only.",
    details: "Add screenshots and explain your layout, typography, color choices, responsive behavior, and any interactions you implemented."
  },
  second: {
    title: "Second Website Project", category: "Web Development", tools: "Add technologies", role: "Add your contribution",
    lead: "An editable project entry. Replace the title, overview, and visual assets when your project details are ready.",
    overview: "Add the purpose of this website and the experience you wanted to create.",
    contribution: "Describe your personal role and what you completed.",
    details: "Add the visual decisions, features, and lessons from this project."
  },
  hunar: {
    title: "Hunar Event Management System", category: "Event Management Website", tools: "Add technologies", role: "Add your contribution",
    lead: "An event management website concept for organizing event information and helping students discover upcoming events.",
    overview: "Describe the actual project scope and the needs it is designed to support. Update this text to match the final version.",
    contribution: "Describe the parts you personally worked on. Do not claim group work as an individual contribution.",
    details: "Add the confirmed admin, student, and teacher workflows, screenshots, and implementation details when available."
  },
  node: {
    title: "Node.js UI Design", category: "UI Design · Figma", tools: "Figma", role: "UI design (edit)",
    lead: "A user interface design project exploring layout, alignment, and the visual structure of a web application.",
    overview: "Explain the interface concept, intended users, and what the design is meant to help them do.",
    contribution: "Describe the screens and design decisions you personally created in Figma.",
    details: "Add frame screenshots and explain the navigation, spacing, typography, and component choices."
  }
};
const id = new URLSearchParams(location.search).get("id") || "florist";
const project = projects[id] || projects.florist;
document.title = `${project.title} — Your Name`;
document.getElementById("caseTitle").textContent = project.title;
document.getElementById("caseCategory").textContent = project.category.toUpperCase();
document.getElementById("caseLead").textContent = project.lead;
document.getElementById("factCategory").textContent = project.category;
document.getElementById("factTools").textContent = project.tools;
document.getElementById("factRole").textContent = project.role;
document.getElementById("caseOverview").textContent = project.overview;
document.getElementById("caseContribution").textContent = project.contribution;
document.getElementById("caseDetails").textContent = project.details;
document.getElementById("casePreview").firstChild.textContent = project.title.toUpperCase();
const saved = localStorage.getItem("portfolio-theme");
if (saved === "night") document.documentElement.dataset.theme = "night";
