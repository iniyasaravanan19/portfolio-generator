import inquirer from "inquirer";
import fs from "fs-extra";
import { generateHTML } from "./template.js";

async function main() {
  console.log("✨ Welcome to the Portfolio Generator!");

  const answers = await inquirer.prompt([
    { name: "name", message: "Your full name:" },
    { name: "bio", message: "Short bio:" },
    { name: "github", message: "GitHub URL:" },
    { name: "linkedin", message: "LinkedIn URL:" },
    {
      type: "number",
      name: "projectCount",
      message: "How many projects do you want to add?",
      default: 2
    }
  ]);

  const projects = [];

  for (let i = 0; i < answers.projectCount; i++) {
    const project = await inquirer.prompt([
      { name: "title", message: `Project ${i + 1} title:` },
      { name: "description", message: `Project ${i + 1} description:` }
    ]);
    projects.push(project);
  }

  const html = generateHTML({ ...answers, projects });

  await fs.writeFile("index.html", html);

  console.log("🎉 Portfolio generated! Open index.html to view it.");
}

main();
