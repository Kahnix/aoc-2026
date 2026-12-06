import fs from 'node:fs';


let numbers = new Map<string, number>
let top = []
const file = fs.readFileSync("./input", 'utf-8')

const lines = file.trim().split('\n')

for (const line of lines) {
  let number = numbers.get(line) ?? 0
  numbers.set(line, ++number)
}

top = [...numbers.entries()].sort((a, b) => a[1] - b[1]).slice(0, 3)
let total = 1
for (const [id] of top) {
  total = total * Number(id)
}
console.log(total)
