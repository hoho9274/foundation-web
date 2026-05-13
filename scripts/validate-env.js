import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const examplePath = path.join(__dirname, "..", ".env.example");

if (!fs.existsSync(examplePath)) {
  console.error("Missing .env.example file.");
  process.exit(1);
}

const content = fs.readFileSync(examplePath, "utf8");
const lines = content.split("\n");

const requiredVariables = [];
const optionalVariables = [];

for (const line of lines) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("─")) continue;

  const [key, value] = trimmed.split("=");
  if (!key) continue;

  // Variables with example values are required
  if (value && value !== "" && !value.includes("your-")) {
    requiredVariables.push(key);
  } else {
    optionalVariables.push(key);
  }
}

console.log("Environment Variable Validation");
console.log("=================================");
console.log(`Required variables (${requiredVariables.length}):`);
requiredVariables.forEach((v) => console.log(`  ✓ ${v}`));
console.log(`\nOptional variables (${optionalVariables.length}):`);
optionalVariables.forEach((v) => console.log(`  - ${v}`));

console.log(`\nTotal: ${requiredVariables.length + optionalVariables.length} variables defined.`);
console.log("Update .env with your values based on .env.example.");

// Check if .env exists
const envPath = path.join(__dirname, "..", ".env");
if (fs.existsSync(envPath)) {
  console.log("\n✓ .env file found.");
  const envContent = fs.readFileSync(envPath, "utf8");

  // Check that required vars are actually set in .env
  let missingCount = 0;
  const criticalVars = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  ];

  for (const varName of criticalVars) {
    const regex = new RegExp(`^${varName}=(.+)$`, "m");
    const match = envContent.match(regex);
    if (!match || !match[1] || match[1].includes("your-")) {
      console.error(`  ✗ Missing or placeholder value: ${varName}`);
      missingCount++;
    }
  }

  if (missingCount > 0) {
    console.error(
      `\n⚠ ${missingCount} critical variable(s) missing or still placeholder.`
    );
    console.error(
      "The app will start but auth and database features will not work."
    );
  } else {
    console.log("\n✓ All critical variables are configured.");
  }
} else {
  console.log("\n⚠ No .env file found. Run: cp .env.example .env");
}
