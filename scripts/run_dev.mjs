import { readdirSync } from "node:fs";
import { spawn } from "node:child_process";
import { resolve } from "node:path";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const ROOT_DIR = process.cwd();
const VITE_BIN = resolve(ROOT_DIR, "node_modules/vite/bin/vite.js");
const EXTRA_ARGS = process.argv.slice(2);

/**
 * Discover available Vite modes from .env* files in the project root.
 * Ignores *.example and *.local files.
 */
function discoverEnvironments() {
    const files = readdirSync(ROOT_DIR).filter((name) => {
        if (name === ".env") return true;
        if (!name.startsWith(".env.")) return false;
        if (name.endsWith(".example") || name.endsWith(".local")) return false;
        return true;
    });

    const modeToFiles = new Map();
    for (const file of files) {
        const mode = file === ".env" ? "development" : file.slice(".env.".length);
        if (!modeToFiles.has(mode)) modeToFiles.set(mode, []);
        modeToFiles.get(mode).push(file);
    }

    if (modeToFiles.size === 0) {
        modeToFiles.set("development", [".env"]);
    }

    // Put "development" first, "production" last, others alphabetically in between
    const sortedModes = [...modeToFiles.keys()].sort((a, b) => {
        if (a === "development") return -1;
        if (b === "development") return 1;
        if (a === "production") return 1;
        if (b === "production") return -1;
        return a.localeCompare(b);
    });

    return sortedModes.map((mode) => ({
        mode,
        files: modeToFiles.get(mode),
    }));
}

function startVite(args) {
    const child = spawn(process.execPath, [VITE_BIN, ...args], {
        stdio: "inherit",
    });
    child.on("exit", (code, signal) => {
        if (signal) process.kill(process.pid, signal);
        process.exit(code ?? 0);
    });
}

async function main() {
    // If --mode was already passed or terminal is non-interactive, launch Vite directly
    const hasExplicitMode = EXTRA_ARGS.some(
        (arg) => arg === "--mode" || arg === "-m" || arg.startsWith("--mode=")
    );
    if (hasExplicitMode || !stdin.isTTY) {
        startVite(EXTRA_ARGS);
        return;
    }

    const envs = discoverEnvironments();
    if (envs.length === 1) {
        const [{ mode, files }] = envs;
        console.log(`Starting Vite in "${mode}" mode (${files.join(", ")})...`);
        startVite(["--mode", mode, ...EXTRA_ARGS]);
        return;
    }

    console.log("\nSelect environment for dev server:");
    envs.forEach((env, index) => {
        console.log(`  ${index + 1}) ${env.mode} (${env.files.join(", ")})`);
    });

    const rl = createInterface({ input: stdin, output: stdout });
    try {
        while (true) {
            const answer = (await rl.question("\nChoose environment [1]: ")).trim();

            if (!answer) {
                const chosen = envs[0];
                console.log(`\nStarting Vite in "${chosen.mode}" mode...\n`);
                rl.close();
                startVite(["--mode", chosen.mode, ...EXTRA_ARGS]);
                return;
            }

            const byNumber = Number.parseInt(answer, 10);
            const chosen =
                Number.isInteger(byNumber) &&
                byNumber >= 1 &&
                byNumber <= envs.length &&
                String(byNumber) === answer
                    ? envs[byNumber - 1]
                    : envs.find((e) => e.mode.toLowerCase() === answer.toLowerCase());

            if (chosen) {
                console.log(`\nStarting Vite in "${chosen.mode}" mode...\n`);
                rl.close();
                startVite(["--mode", chosen.mode, ...EXTRA_ARGS]);
                return;
            }

            console.log(`Invalid choice "${answer}". Enter 1-${envs.length} or a mode name.`);
        }
    } catch {
        rl.close();
        process.exit(130);
    }
}

main();
