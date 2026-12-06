import fs from 'node:fs';

const file = fs.readFileSync(process.argv.includes('--example') ? './example' : './input', 'utf-8');
const lines = file.trimEnd().split('');
const waypoints = 'roygbv'


function part1(input: string[]): number | string {
  let current = 0
  const runningSum = input.reduce((acc, curr) => {
    for (const letter of curr) {
      const letterPosition = waypoints.indexOf(letter)
      if (letterPosition <= current) {
        acc += (waypoints.length - current) + letterPosition
      }
      else {
        acc += letterPosition - current
      }
      current = letterPosition
    }
    return acc
  }, 0)

  return runningSum;
}

function part2(input: string[]): number | string {
  return 0;
}

console.log('Part 1:', part1(lines));
console.log('Part 2:', part2(lines));
