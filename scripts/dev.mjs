import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const children = [];
let shuttingDown = false;

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    if (!child.killed) {
      try {
        child.kill();
      } catch {
        // ignore cleanup errors
      }
    }
  }
  process.exit(exitCode);
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

async function isBackendHealthy(url = "http://127.0.0.1:5000/api/health") {
  try {
    const res = await fetch(url);
    return res.ok;
  } catch {
    return false;
  }
}

async function waitForBackend(url = "http://127.0.0.1:5000/api/health") {
  for (let i = 0; i < 40; i++) {
    if (shuttingDown) return false;
    if (await isBackendHealthy(url)) return true;
    await new Promise((r) => setTimeout(r, 150));
  }
  return false;
}

if (!(await isBackendHealthy())) {
  const serverProc = spawn(process.execPath, ["server.js"], {
    cwd: rootDir,
    stdio: "inherit",
    env: { ...process.env },
  });
  children.push(serverProc);

  serverProc.on("exit", (code) => {
    if (!shuttingDown) {
      console.error(`[dev] Backend server exited unexpectedly (code ${code ?? 0}).`);
      shutdown(code || 1);
    }
  });

  const ready = await waitForBackend();
  if (!ready && !shuttingDown) {
    console.error("[dev] Backend API did not become ready on http://127.0.0.1:5000.");
    shutdown(1);
  }
} else {
  console.log("[dev] Reusing existing backend API on http://127.0.0.1:5000");
}

const viteBin = path.join(rootDir, "node_modules", "vite", "bin", "vite.js");
const viteArgs = process.argv.slice(2);
const viteProc = spawn(process.execPath, [viteBin, ...viteArgs], {
  cwd: rootDir,
  stdio: "inherit",
  env: { ...process.env },
});
children.push(viteProc);

viteProc.on("exit", (code) => {
  if (!shuttingDown) {
    shutdown(code ?? 0);
  }
});
