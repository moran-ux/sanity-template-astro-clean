import { spawn } from "node:child_process";
const port = process.env.PORT || "4321";
const env = {
  ...process.env,
  PUBLIC_SANITY_STUDIO_PROJECT_ID: "abc12345",
  PUBLIC_SANITY_STUDIO_DATASET: "production",
  PUBLIC_SANITY_VISUAL_EDITING_ENABLED: "false",
};
const child = spawn("npm", ["run", "dev", "--workspace=frontend", "--", "--port", port, "--host", "127.0.0.1"], { env, stdio: "inherit" });
child.on("exit", (c) => process.exit(c ?? 0));
process.on("SIGTERM", () => child.kill("SIGTERM"));
