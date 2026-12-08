import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const wasmDir = path.resolve(process.cwd(), "node_modules/@next/swc-wasm-nodejs");
const nextBin = path.resolve(process.cwd(), "node_modules/next/dist/bin/next");

const env = { ...process.env };
if (process.platform === "win32" && fs.existsSync(wasmDir)) {
  env.NEXT_TEST_WASM_DIR = process.env.NEXT_TEST_WASM_DIR || wasmDir;
}

const child = spawn(process.execPath, [nextBin, ...args], {
  stdio: "inherit",
  env,
});

child.on("exit", (code) => {
  process.exit(code ?? 1);
});
