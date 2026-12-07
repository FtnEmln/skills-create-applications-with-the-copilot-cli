#!/usr/bin/env node

// Supports addition (+), subtraction (-), multiplication (*), and division (/).
const operations = {
  "+": (first, second) => first + second,
  "-": (first, second) => first - second,
  "*": (first, second) => first * second,
  "/": (first, second) => first / second,
};

function calculate(first, operator, second) {
  if (String(first).trim() === "" || String(second).trim() === "") {
    throw new Error("Both operands must be numbers.");
  }

  const left = Number(first);
  const right = Number(second);

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error("Both operands must be finite numbers.");
  }

  if (!Object.hasOwn(operations, operator)) {
    throw new Error(`Unsupported operator "${operator}". Use +, -, *, or /.`);
  }

  if (operator === "/" && right === 0) {
    throw new Error("Cannot divide by zero.");
  }

  return operations[operator](left, right);
}

function main(args) {
  if (args.length !== 3) {
    console.error("Usage: node src/calculator.js <number> <+|-|*|/> <number>");
    process.exitCode = 1;
    return;
  }

  try {
    console.log(calculate(args[0], args[1], args[2]));
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { calculate };
