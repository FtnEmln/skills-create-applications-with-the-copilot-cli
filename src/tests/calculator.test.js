const assert = require("node:assert/strict");
const { describe, it } = require("node:test");
const { calculate } = require("../calculator");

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

  describe("input validation", () => {
    it("rejects unsupported operators", () => {
      assert.throws(() => calculate(2, "^", 3), /Unsupported operator/);
    });

    it("rejects empty, non-numeric, and non-finite operands", () => {
      assert.throws(() => calculate("", "+", 1), /operands must be numbers/);
      assert.throws(() => calculate(1, "+", "not-a-number"), /finite numbers/);
      assert.throws(() => calculate(Infinity, "+", 1), /finite numbers/);
    });
  });
});
