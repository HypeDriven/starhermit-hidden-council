// Casual 2-minute player (1280x720) via native --render-check; PNGs land in out/playtest/casual.
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, mkdtempSync, readdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir, homedir } from 'node:os';

const PLAY = `# viewport 1280x720@1
until 600 Hidden Council
frames 30
save 01-title
click =Daily Chime
until 500 Your move
frames 200
save 02-chime-start
click Do:
frames 60
save 03-task
click Do:
frames 60
save 04-task2
click Hint
frames 30
save 05-hint
click Go:
frames 60
save 06-moved
click Do:
frames 60
save 07-task3
repeat 2500 until Session over
click Wait
frames 30
end
frames 40
save 07b-after
save 08-end
frames 200
save 08b-end
key Escape 1
frames 60
save 08c-esc
`;
const out = 'out/playtest/casual'; mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) unlinkSync(join(out, f));
const exe = process.env.STARHERMIT || join(homedir(), 'sh/runtime/1.62.0/starhermit-1.62.0-linux-x86_64/starhermit');
const work = mkdtempSync(join(tmpdir(), 'casual-'));
const play = join(work, 'casual.play'); writeFileSync(play, process.env.PLAY_OVERRIDE || PLAY);
const r = spawnSync(exe, ['.', '--render-check', '--no-motion-blur', '--guest', '--script', play], { encoding: 'utf8', cwd: process.cwd(), env: { ...process.env, STARHERMIT_RENDER_CHECK_PNG: join(process.cwd(), out) } });
console.log(r.stdout, r.stderr);
console.log(readdirSync(out));
process.exit(r.status ?? 0);
