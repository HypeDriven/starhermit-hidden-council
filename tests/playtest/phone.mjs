// First-time phone player (390x844) through the native render-check (software-GL Chrome frames are blank).
// The play script is embedded below; PNGs are copied to out/playtest/phone.
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, mkdtempSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir, homedir } from 'node:os';

const PLAY = `# viewport 390x844@1
until 600 Hidden Council
frames 40
save 01-title
touch =Help
until 180 How to Play
frames 20
save 02-help
touch =← Back
until 180 Hidden Council
touch =▶ Play
until 120 Choose Your Session
frames 10
save 03-modes
touch =Tutorial
until 120 Tutorial Lessons
frames 10
touch =Getting Around
until 500 Rooms are joined
frames 180
touch Go: Gearwright Workshop
until 300 Good. Move once more
frames 20
save 04-moved
touch Go: Pendulum Core
frames 60
save 05-moved2
until 3000 The Station Turns Again
frames 60
save 06-lesson-results
touch =← Title
until 300 Hidden Council
touch =▶ Play
until 120 Choose Your Session
touch =Tutorial
until 120 Tutorial Lessons
touch =Work of the Crew
until 300 Your move
frames 120
save 07-crew-lesson
touch Do:
frames 60
save 08-task
until 3000 The Station Turns Again
frames 60
save 09-results
touch =← Title
until 300 Hidden Council
touch =▶ Play
until 120 Choose Your Session
touch =Practice
until 120 Difficulty 1
touch =Difficulty 1
until 300 Your move
frames 120
save 10-practice
key KeyH 1
frames 20
save 11-hint
touch Do:
frames 60
save 12-after-task
key Escape 1
until 60 Leave Session
save 13-pause
touch =Leave Session
until 300 Hidden Council
touch =Journey
until 120 Oil and Ink
save 14-journey
touch =Oil and Ink — difficulty 1
until 120 Expected length
save 15-setup
touch =Begin
until 300 Your move
frames 120
save 16-stage
touch Do: Bleed
frames 60
save 17-task1
touch Do: Sort
frames 60
touch Do: Tune
frames 60
save 18-tasks3
touch Go: Gearwright
frames 60
save 19-gearwright
touch Go: Pendulum
frames 60
save 20-pendulum
touch =Vote: Dessa
frames 90
save 21-voted
touch Go: Starlens
frames 60
save 22-starlens
touch Go: Windup
frames 60
save 23-aviary
touch =Next Stage
frames 1
frames 60
save 24-next
touch =Begin
until 300 Your move
frames 120
save 25-stage2
touch =Wait
frames 30
save 26-wait
touch Go: Gearwright
frames 40
save 27-s2-move
frames 400
save 27b-s2-mid
save 28-s2-end
touch =Next Stage
frames 60
save 29-s3-setup
touch =Begin
until 300 Your move
frames 120
save 30-stage3
touch Go: Starlens
frames 40
save 31-s3-a
touch Go: Windup
frames 40
save 32-s3-b
`;

const out = 'out/playtest/phone'; mkdirSync(out, { recursive: true });
const exe = process.env.STARHERMIT || join(homedir(), 'sh/runtime/1.62.0/starhermit-1.62.0-linux-x86_64/starhermit');
const work = mkdtempSync(join(tmpdir(), 'phone-'));
const play = join(work, 'phone.play'); writeFileSync(play, process.env.PLAY_OVERRIDE || PLAY);
const r = spawnSync(exe, ['.', '--render-check', '--no-motion-blur', '--guest', '--script', play], { encoding: 'utf8', cwd: process.cwd(), env: { ...process.env, STARHERMIT_RENDER_CHECK_PNG: join(process.cwd(), out) } });
console.log(r.stdout, r.stderr);
console.log(readdirSync(out));
process.exit(r.status ?? 0);
