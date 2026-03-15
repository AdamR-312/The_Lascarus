import { NextResponse } from "next/server";
import { execFile } from "child_process";
import { promisify } from "util";
import path from "path";

const execFileAsync = promisify(execFile);

export async function GET() {
  if (process.platform !== "darwin") {
    return NextResponse.json({ messages: [], error: "iMessages only available on macOS" });
  }

  const pythonPath = process.env.IMESSAGES_PYTHON_PATH ?? "/usr/bin/python3";
  const scriptPath =
    process.env.IMESSAGES_SCRIPT_PATH ?? path.join(process.cwd(), "scripts", "imessages_bridge.py");
  const limit = process.env.IMESSAGES_LIMIT ?? "10";

  try {
    const { stdout } = await execFileAsync(pythonPath, [scriptPath, "--limit", limit], {
      timeout: 5000,
    });
    const data = JSON.parse(stdout);
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ messages: [], error: (err as Error).message });
  }
}
