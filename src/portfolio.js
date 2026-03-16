import emoji from "react-easy-emoji";

/* Splash Screen */

const splashScreen = {
enabled: false
};

/* Illustration */

const illustration = {
  animated: false,
  image: require("./assets/images/profile.png")
};

/* Greeting */

const greeting = {
username: "Praveen Kumar",
title: "Hi all, I'm Praveen 👋",
subTitle:
"AI & Full Stack Developer 🚀 passionate about building intelligent systems, machine learning models and scalable web applications.",
resumeLink: "#",
displayGreeting: true
};

/* Social Media Links */

const socialMediaLinks = {
github: "https://github.com/YOUR_GITHUB",
linkedin: "https://linkedin.com/in/YOUR_LINKEDIN",
gmail: "mailto:praveenkumar@gmail.com",
display: true
};

/* Skills Section */

const skillsSection = {
title: "What I Do",
subTitle: "AI ENGINEER & FULL STACK DEVELOPER",

skills: [
emoji("⚡ Build AI agents and machine learning models"),
emoji("⚡ Develop scalable full-stack web applications"),
emoji("⚡ Work with APIs, automation and LLM technologies"),
emoji("⚡ Data science and machine learning with Python")
],

softwareSkills: [
{skillName: "Python", fontAwesomeClassname: "fab fa-python"},
{skillName: "React", fontAwesomeClassname: "fab fa-react"},
{skillName: "NodeJS", fontAwesomeClassname: "fab fa-node-js"},
{skillName: "JavaScript", fontAwesomeClassname: "fab fa-js"},
{skillName: "HTML5", fontAwesomeClassname: "fab fa-html5"},
{skillName: "CSS3", fontAwesomeClassname: "fab fa-css3-alt"},
{skillName: "Git", fontAwesomeClassname: "fab fa-git-alt"}
],

display: true
};

/* Tech Stack */

const techStack = {
viewSkillBars: true,
experience: [
{Stack: "AI / Machine Learning", progressPercentage: "85%"},
{Stack: "Python Development", progressPercentage: "90%"},
{Stack: "React JS", progressPercentage: "80%"},
{Stack: "Node JS", progressPercentage: "75%"},
{Stack: "Data Science", progressPercentage: "85%"}
],
display: true
};

/* Education */

const educationInfo = {
display: true,
schools: [
{
schoolName: "Kings Engineering College",
subHeader: "B.Tech Artificial Intelligence & Data Science",
duration: "2022 - 2026",
desc: "Focused on Artificial Intelligence and Data Science."
}
]
};

/* Work Experience */

const workExperiences = {
display: true,
experience: [
{
role: "AI Developer",
company: "Personal Projects",
date: "2024 – Present",
desc: "Building AI systems and automation tools."
}
]
};

/* Open Source */

const openSource = {
showGithubProfile: "true",
display: true
};

/* Projects */

const bigProjects = {
title: "Projects",
subtitle: "Some of my AI and development projects",

projects: [
{
projectName: "AI Startup Co-Founder Agent",
projectDesc:
"AI powered system that generates startup ideas, market research and investor pitch decks.",
footerLink: [
{
name: "GitHub",
url: "https://github.com/YOUR_GITHUB"
}
]
}
],

display: true
};

/* Achievements */

const achievementSection = {
title: "Achievements",
subtitle: "Achievements and Certifications",

achievementsCards: [
{
title: "AI Startup Cofounder Agent – MCP",
subtitle:
"Building a scalable AI SaaS platform for predicting chronic diseases using React, Node.js, Python and TensorFlow.",
image: require("./assets/images/ai-startup-agent.jpg"),
footerLink: [
{
name: "Project Details",
url: "https://github.com/YOUR_GITHUB"
}
]
}
],

display: true
};

/* Blog */

const blogSection = {
display: false
};

/* Talks */

const talkSection = {
display: false
};

/* Podcast */

const podcastSection = {
display: false
};

/* Resume */

const resumeSection = {
title: "Resume",
subtitle: "Download my Resume",
display: true
};

/* Contact */

const contactInfo = {
title: "Contact Me",
subtitle: "My inbox is always open.",
email_address: "[praveenkumar@gmail.com](mailto:praveenkumar@gmail.com)"
};

/* Twitter */

const twitterDetails = {
display: false
};

/* Hireable */

const isHireable = true;

/* Export */

export {
splashScreen,
illustration,
greeting,
socialMediaLinks,
skillsSection,
techStack,
educationInfo,
workExperiences,
openSource,
bigProjects,
achievementSection,
blogSection,
talkSection,
podcastSection,
resumeSection,
contactInfo,
twitterDetails,
isHireable
};
