import chalk from "chalk"; // Assuming you use chalk for colors

export const logger = {
  info: (msg) => console.log(chalk.blue("ℹ"), msg),
  success: (msg) => console.log(chalk.green("✔"), msg),
  error: (msg) => console.error(chalk.red("✖"), msg),
  warn: (msg) => console.warn(chalk.yellow("⚠"), msg),
};
