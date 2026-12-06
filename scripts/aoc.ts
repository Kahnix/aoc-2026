import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');

const template = `import fs from 'node:fs';

const file = fs.readFileSync(process.argv.includes('--example') ? './example' : './input', 'utf-8');
const lines = file.trimEnd().split('\\n');

function part1(input: string[]): number | string {
  return 0;
}

function part2(input: string[]): number | string {
  return 0;
}

console.log('Part 1:', part1(lines));
console.log('Part 2:', part2(lines));
`;

function resolveNextDay(): number {
  let day = 1;
  while (fs.existsSync(path.join(rootDir, `day${day}`, 'index.ts'))) {
    day++;
  }
  return day;
}

function parseDay(arg: string | undefined): number {
  const num = Number(arg);
  if (!Number.isInteger(num) || num < 1 || num > 25) {
    console.error(`Invalid day: "${arg ?? ''}". Expected an integer between 1 and 25.`);
    process.exit(1);
  }
  return num;
}

function createDay(day: number): void {
  const dayDir = path.join(rootDir, `day${day}`);
  fs.mkdirSync(dayDir, { recursive: true });

  const files: Array<[string, string]> = [
    ['index.ts', template],
    ['input', ''],
    ['example', ''],
  ];

  for (const [name, content] of files) {
    const filePath = path.join(dayDir, name);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, content, 'utf-8');
      console.log(`Created day${day}/${name}`);
    } else {
      console.log(`Skipped day${day}/${name} (already exists)`);
    }
  }
}

function runDay(day: number, extraArgs: string[]): void {
  const dayDir = path.join(rootDir, `day${day}`);
  const entry = path.join(dayDir, 'index.ts');

  if (!fs.existsSync(entry)) {
    console.error(`day${day}/index.ts not found. Run "npm run new ${day}" first.`);
    process.exit(1);
  }

  const result = spawnSync(process.execPath, ['index.ts', ...extraArgs], {
    cwd: dayDir,
    stdio: 'inherit',
  });

  process.exit(result.status ?? 1);
}

const [command, dayArg, ...rest] = process.argv.slice(2);

if (command === 'new') {
  const day = dayArg ? parseDay(dayArg) : resolveNextDay();
  createDay(day);
} else if (command === 'run') {
  const day = parseDay(dayArg);
  runDay(day, rest);
} else {
  console.error('Usage: node scripts/aoc.ts <new|run> [day]');
  process.exit(1);
}
