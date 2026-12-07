const assert = require("node:assert/strict");
const { describe, it } = require("node:test");
const { calculate, modulo, power, squareRoot } = require("../calculator");

describe("extended-operation examples", () => {
  it("calculates modulo, power, and square root from the image", () => {
    assert.equal(modulo(5, 2), 1);
    assert.equal(power(2, 3), 8);
    assert.equal(squareRoot(16), 4);
  });
});

describe("calculate", () => {
  describe("addition", () => {
    it("adds the example operands", () => {
      assert.equal(calculate("2", "+", "3"), 5);
    });

    it("handles zero, negative, and decimal operands", () => {
      assert.equal(calculate(-4, "+", 0), -4);
      assert.equal(calculate(-4, "+", 6), 2);
      assert.equal(calculate(0.5, "+", 0.25), 0.75);
    });
  });

  describe("subtraction", () => {
    it("subtracts the example operands", () => {
      assert.equal(calculate("10", "-", "4"), 6);
    });

    it("handles negative results and decimal operands", () => {
      assert.equal(calculate(4, "-", 10), -6);
      assert.equal(calculate(1.5, "-", 0.5), 1);
    });
  });

  describe("multiplication", () => {
    it("multiplies the example operands", () => {
      assert.equal(calculate("45", "*", "2"), 90);
    });

    it("handles zero, negative, and decimal operands", () => {
      assert.equal(calculate(7, "*", 0), 0);
      assert.equal(calculate(-3, "*", 4), -12);
      assert.equal(calculate(1.5, "*", 2), 3);
    });
  });

  describe("division", () => {
    it("divides the example operands", () => {
      assert.equal(calculate("20", "/", "5"), 4);
    });

    it("handles fractional results and negative operands", () => {
      assert.equal(calculate(1, "/", 2), 0.5);
      assert.equal(calculate(-12, "/", 3), -4);
    });

    it("rejects division by zero", () => {
      assert.throws(() => calculate(10, "/", 0), /Cannot divide by zero/);
      assert.throws(() => calculate(10, "/", -0), /Cannot divide by zero/);
    });
  });

  describe("modulo", () => {
    it("returns the remainder of the example operands", () => {
      assert.equal(modulo("10", "4"), 2);
    });

    it("handles negative operands", () => {
      assert.equal(modulo(-5, 2), -1);
      assert.equal(modulo(5, -2), 1);
    });

    it("rejects a zero divisor", () => {
      assert.throws(() => modulo(5, 0), /modulo by zero/);
    });

    it("is available through calculate", () => {
      assert.equal(calculate(10, "%", 4), 2);
    });
  });

  describe("power", () => {
    it("raises a base to the given exponent", () => {
      assert.equal(power("2", "3"), 8);
      assert.equal(power(5, 0), 1);
      assert.equal(power(2, -2), 0.25);
    });

    it("rejects results that are not finite real numbers", () => {
      assert.throws(() => power(-1, 0.5), /Power result must be a finite number/);
      assert.throws(() => power(1e308, 2), /Power result must be a finite number/);
    });

    it("is available through calculate", () => {
      assert.equal(calculate(2, "**", 3), 8);
    });
  });

  describe("square root", () => {
    it("returns square roots for zero, perfect squares, and decimals", () => {
      assert.equal(squareRoot(0), 0);
      assert.equal(squareRoot("16"), 4);
      assert.equal(squareRoot(2.25), 1.5);
    });

    it("rejects negative numbers", () => {
      assert.throws(() => squareRoot(-1), /square root of a negative number/);
    });
  });

  describe("input validation", () => {
    it("rejects unsupported operators", () => {
      assert.throws(() => calculate(2, "^", 3), /Unsupported operator/);
    });

    it("rejects empty, non-numeric, and non-finite operands", () => {
      assert.throws(() => calculate("", "+", 1), /operands must be numbers/i);
      assert.throws(() => calculate(1, "+", "not-a-number"), /finite numbers/);
      assert.throws(() => calculate(Infinity, "+", 1), /finite numbers/);
    });
  });
});
