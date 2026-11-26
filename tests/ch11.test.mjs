import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { Student } = require("../CH-11-CLASSES-OBJECTS/classes.js");
const { BankAccount, Circle, Rectangle } = require("../CH-11-CLASSES-OBJECTS/oop-models.js");
const { AppError, ValidationError, NotFoundError } = require("../CH-11-CLASSES-OBJECTS/errors.js");

test("Student enforces private GPA validation and static comparison", () => {
    const s1 = new Student("Alice", "a@uni.edu", "CS", 3.9);
    const s2 = new Student("Bob", "b@uni.edu", "EE", 3.5);
    assert.ok(s1.describe().includes("3.90"));
    assert.ok(Student.compareByGpa(s1, s2) < 0);
    assert.throws(() => { s1.gpa = 4.5; }, RangeError);
});

test("BankAccount protects private balance and Shape computes polymorphic areas", () => {
    const acct = new BankAccount("Tanmay", 100);
    assert.equal(acct.deposit(50), 150);
    assert.equal(acct.withdraw(40), 110);
    assert.throws(() => acct.withdraw(500), Error);

    const shapes = [new Circle(2), new Rectangle(3, 4)];
    assert.equal(shapes[1].area(), 12);
});

test("Custom error classes preserve instanceof and HTTP status codes", () => {
    const err = new NotFoundError("Course CS101");
    assert.equal(err instanceof AppError, true);
    assert.equal(err.statusCode, 404);
    assert.equal(new ValidationError("Missing ID").statusCode, 400);
});
