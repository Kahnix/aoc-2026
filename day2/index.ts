import fs from "node:fs";

const file = fs.readFileSync(process.argv.includes("--example") ? "./example" : "./input", "utf-8");
const lines = file.trimEnd().split("");
const waypoints = "roygbv";

function calcDistance(arr: string, start: number, end: number): number {
  if (end <= start) {
    return arr.length - start + end;
  } else {
    return end - start;
  }
}

function part1(input: string[]): number | string {
  let current = 0;
  const runningSum = input.reduce((acc, curr) => {
    for (const letter of curr) {
      let letterPosition = waypoints.indexOf(letter);
      acc += calcDistance(waypoints, current, letterPosition);
      current = letterPosition;
    }
    return acc;
  }, 0);

  return runningSum;
}

function part2(input: string[]): number | string {
  const order = [0, 5, 4, 3, 2, 1];
  let current = 0;
  let total = 0;
  const jumpAmounts = Array.from<number>({ length: waypoints.length }).fill(0);
  for (const letter of input) {
    jumpAmounts[waypoints.indexOf(letter)]++;
  }
  for (const color of order) {
    while (jumpAmounts[color] > 0) {
      total += calcDistance(waypoints, current, color);
      current = color;
      jumpAmounts[color]--;
    }
  }
  return total;
}

console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
