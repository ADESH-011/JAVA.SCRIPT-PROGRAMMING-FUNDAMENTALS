// Practical OOP Models: BankAccount Encapsulation & Shape Polymorphism

class BankAccount {
    #balance;

    constructor(owner, initialDeposit = 0) {
        if (initialDeposit < 0) throw new RangeError("Initial deposit cannot be negative");
        this.owner = owner;
        this.#balance = initialDeposit;
    }

    deposit(amount) {
        if (amount <= 0) throw new RangeError("Deposit must be positive");
        this.#balance += amount;
        return this.#balance;
    }

    withdraw(amount) {
        if (amount <= 0) throw new RangeError("Withdrawal must be positive");
        if (amount > this.#balance) throw new Error("Insufficient funds");
        this.#balance -= amount;
        return this.#balance;
    }

    get balance() {
        return this.#balance;
    }
}

class Shape {
    area() { throw new Error("Subclasses must implement area()"); }
}

class Circle extends Shape {
    constructor(radius) { super(); this.radius = radius; }
    area() { return Math.PI * this.radius ** 2; }
}

class Rectangle extends Shape {
    constructor(w, h) { super(); this.w = w; this.h = h; }
    area() { return this.w * this.h; }
}

if (typeof module !== "undefined") {
    module.exports = { BankAccount, Shape, Circle, Rectangle };
}
