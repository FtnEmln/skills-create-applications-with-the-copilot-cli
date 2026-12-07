#!/usr/bin/env node

// Supports +, -, *, /, %, **, and square root (sqrt).
function toFiniteNumber(value) {
  if (String(value).trim() === "") {
    throw new Error("Operands must be numbers.");
  }

  const number = Number(value);
  if (!Number.isFinite(number)) {
    throw new Error("Operands must be finite numbers.");
  }

  return number;
}

function moduloValues(dividend, divisor) {
  if (divisor === 0) {
    throw new Error("Cannot calculate modulo by zero.");
  }

  return dividend % divisor;
}

function powerValues(base, exponent) {
  const result = base ** exponent;
  if (!Number.isFinite(result)) {
    throw new Error("Power result must be a finite number.");
  }

  return result;
}

function modulo(a, b) {
  return moduloValues(toFiniteNumber(a), toFiniteNumber(b));
}

function power(base, exponent) {
  return powerValues(toFiniteNumber(base), toFiniteNumber(exponent));
}

function squareRoot(n) {
  const value = toFiniteNumber(n);
  if (value < 0) {
    throw new Error("Cannot calculate the square root of a negative number.");
  }

  return Math.sqrt(value);
}

const operations = {
  "+": (first, second) => first + second,
  "-": (first, second) => first - second,
  "*": (first, second) => first * second,
  "/": (first, second) => {
    if (second === 0) {
      throw new Error("Cannot divide by zero.");
    }

    return first / second;
  },
  "%": moduloValues,
  "**": powerValues,
};

function calculate(first, operator, second) {
  if (!Object.hasOwn(operations, operator)) {
    throw new Error(`Unsupported operator "${operator}". Use +, -, *, /, %, or **.`);
  }

  const left = toFiniteNumber(first);
  const right = toFiniteNumber(second);

  return operations[operator](left, right);
}

function main(args) {
  try {
    if (args[0] === "sqrt" && args.length === 2) {
      console.log(squareRoot(args[1]));
      return;
    }

    if (args.length === 3) {
      console.log(calculate(args[0], args[1], args[2]));
      return;
    }

    console.error(
      "Usage: node src/calculator.js <number> <+|-|*|/|%|**> <number> | sqrt <number>",
    );
    process.exitCode = 1;
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { calculate, modulo, power, squareRoot };
