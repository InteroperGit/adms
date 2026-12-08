import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile, copyFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";

test("checks changed files and explicitly named content", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "encoding-check-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, "scripts", "checks"), { recursive: true });
  await copyFile(
    resolve("scripts/checks/verifyEncoding.mjs"),
    join(root, "scripts/checks/verifyEncoding.mjs"),
  );
  const git = (...args) => execFileSync("git", args, { cwd: root });
  git("init", "-q");
  git("config", "user.name", "Test");
  git("config", "user.email", "test@example.invalid");
  await writeFile(join(root, "tracked.txt"), "Hello\n");
  git("add", ".");
  git("commit", "-qm", "fixture");
  const run = (...args) =>
    spawnSync(
      process.execPath,
      ["scripts/checks/verifyEncoding.mjs", ...args],
      {
        cwd: root,
        encoding: "utf8",
      },
    );

  assert.equal(run().status, 0);
  await writeFile(
    join(root, "tracked.txt"),
    `caf${String.fromCharCode(0x0413, 0x00a9)}\n`,
  );
  const mojibake = run();
  assert.equal(mojibake.status, 1);
  assert.match(mojibake.stderr, /tracked\.txt:1/);
  await writeFile(
    join(root, "new file.txt"),
    "\u0420\u045f\u0421\u0402\u0420\u0455\u0420\u0451\u0420\u00b5\u0421\u201a\n",
  );
  const broken = run();
  assert.equal(broken.status, 1);
  assert.match(broken.stderr, /new file\.txt:1/);
  await writeFile(join(root, "new file.txt"), Buffer.from([0xff]));
  assert.match(run("new file.txt").stderr, /invalid UTF-8/);
  await writeFile(
    join(root, "new file.txt"),
    '{"actionLabel":"\x3f\x3f\x3f\x3f \x3f\x3f\x3f"}',
  );
  assert.match(run("--", "new file.txt").stderr, /new file\.txt:1/);
  await writeFile(join(root, "new file.txt"), "ok\n\x3f\x3f\x3f\r\x3f\x3f\x3f");
  const multipleLines = run("new file.txt");
  assert.match(multipleLines.stderr, /new file\.txt:2/);
  assert.match(multipleLines.stderr, /new file\.txt:3/);
  await writeFile(join(root, "new file.txt"), Buffer.from([0, 1]));
  assert.match(run("new file.txt").stderr, /NUL byte/);
  await writeFile(join(root, "tracked.txt"), "Hello\n");
  assert.equal(run().status, 0);
  await rm(join(root, "new file.txt"));
  await mkdir(join(root, "data", "content"), { recursive: true });
  await writeFile(join(root, ".gitignore"), "data/content/\n");
  await writeFile(
    join(root, "data", "content", "site.json"),
    '{"label":"\x3f\x3f\x3f"}',
  );
  assert.match(run().stderr, /data.content.site\.json:1/);
  assert.equal(run("tracked.txt").status, 0);
  assert.notEqual(run("missing.txt").status, 0);
});
