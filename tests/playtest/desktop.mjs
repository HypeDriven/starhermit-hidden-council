// Competitive desktop player (1440x900) via the native render-check; PNGs copied to out/playtest/desktop.
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir, homedir } from 'node:os';

const PLAY = `# viewport 1440x900@1
until 600 Hidden Council
frames 30
save 01-title
click =Journey
until 180 Oil and Ink
frames 12
save 02-journey
click =Oil and Ink — difficulty 1
until 180 Expected length
save 03-setup
click =Begin
until 400 Your move
frames 180
save 04-station
click Do:
frames 60
save 05-task
frames 200
save 06-later
until 3000 Council in session
frames 25
save 07-council
click =Vote: skip
frames 30
save 08-voted
until 4000 Score breakdown
frames 40
save 09-results
`;
const out = 'out/playtest/desktop'; rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
const exe = process.env.STARHERMIT || join(homedir(), 'sh/runtime/1.62.0/starhermit-1.62.0-linux-x86_64/starhermit');
const work = mkdtempSync(join(tmpdir(), 'desktop-'));
const play = join(work, 'desktop.play'); writeFileSync(play, PLAY);
const r = spawnSync(exe, ['.', '--render-check', '--no-motion-blur', '--guest', '--script', play], { encoding: 'utf8', cwd: process.cwd(), env: { ...process.env, STARHERMIT_RENDER_CHECK_PNG: join(process.cwd(), out) } });
console.log(r.stdout, r.stderr);
console.log(readdirSync(out));
process.exit(r.status ?? 0);
