#!/usr/bin/env node
import inquirer from "inquirer";
import chalk from "chalk";
import figlet from "figlet";
import boxen from "boxen";
import open from "open";

// 1. CLEAR SCREEN
// Clear the terminal so your resume is the only thing visible
console.clear();

// 2. DATA STORE
// Keep your data separate so it's easy to update later
const resume = {
  name: "Debangsu",
  tagline: "Full Stack Dev | DevOps Enthusiast | CyberSec Learner",
  socials: {
    github: "https://github.com/dev-angsu",
    linkedin: "https://www.linkedin.com/in/debangsu-s-002667102",
    website: "https://debangsu.in",
    chirpy: "https://chirpy-sgbk.onrender.com/product",
    projects: "To see my projects",
  },
  projects: [
    "1. Code-Context-CLI: A tool to prep codebases for LLMs",
    "2. Retro Asteroids: Next.js + MongoDB Game",
    "3. Kubernetes Blog: DevOps deep dives",
  ],
};

// 3. THE HEADER (ASCII ART)
// Use a promise wrapper if figlet gives you trouble, but sync is fine here
const showHeader = () => {
  console.log(
    chalk.cyan(figlet.textSync("Debangsu", { horizontalLayout: "full" }))
  );
};

// 4. THE BUSINESS CARD (Boxen)
const showCard = () => {
  const content = `
${chalk.bold(resume.name)}
${chalk.dim(resume.tagline)}

${chalk.green("Web:")}      ${resume.socials.website}
${chalk.blue("LinkedIn:")} ${resume.socials.linkedin}
${chalk.gray("GitHub:")}   ${resume.socials.github}
${chalk.magenta("Chirpy:")}  ${resume.socials.chirpy}
${chalk.magenta("Projects:")}  ${resume.socials.projects}
    `;

  console.log(
    boxen(content, {
      padding: 1,
      margin: 1,
      borderStyle: "round", // 'round', 'classic', 'double'
      borderColor: "cyan",
      title: "User Profile",
      titleAlignment: "center",
    })
  );
};

// 5. THE INTERACTIVE LOOP
const handleMenu = async () => {
  const answer = await inquirer.prompt({
    type: "list",
    name: "action",
    message: "What would you like to do?",
    choices: [
      { name: "🌐  Open Portfolio Website", value: "web" },
      { name: "💼  View LinkedIn Profile", value: "linkedin" },
      { name: "🐙  Check GitHub", value: "github" },
      { name: "📚  List Recent Projects", value: "projects" },
      { name: "📚  Chirpy", value: "chirpy" },
      new inquirer.Separator(),
      { name: "👋  Exit", value: "exit" },
    ],
  });

  switch (answer.action) {
    case "web":
      console.log(chalk.dim("Opening website..."));
      await open(resume.socials.website);
      break;
    case "linkedin":
      console.log(chalk.dim("Opening LinkedIn..."));
      await open(resume.socials.linkedin);
      break;
    case "github":
      console.log(chalk.dim("Opening GitHub..."));
      await open(resume.socials.github);
      break;
    case "projects":
      console.log(chalk.yellow("\nRecent Projects:"));
      resume.projects.forEach((p) => console.log(p));
      console.log("\n"); // spacer
      break;
    case "chirpy":
      console.log(chalk.dim("Opening LinkedIn..."));
      await open(resume.socials.chirpy);
      break;
    case "exit":
      console.log(chalk.cyan("Thanks for stopping by! Have a great day."));
      process.exit(0);
  }

  // Recursion: Go back to menu after action (unless exit)
  handleMenu();
};

// --- RUN THE APP ---
showHeader();
showCard();
handleMenu();
