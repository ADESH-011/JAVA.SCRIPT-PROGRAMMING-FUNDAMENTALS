//^                                                    CHAPTER 11: CLASSES & OOP IN JAVASCRIPT                                                                //

class Person {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    describe() {
        return `${this.name} <${this.email}>`;
    }
}

class Student extends Person {
    #gpa = 0;

    constructor(name, email, major, gpa = 0) {
        super(name, email);
        this.major = major;
        this.gpa = gpa;
    }

    get gpa() {
        return this.#gpa;
    }

    set gpa(val) {
        if (val < 0 || val > 4.0) throw new RangeError("GPA must be between 0.0 and 4.0");
        this.#gpa = val;
    }

    describe() {
        return `${super.describe()} — ${this.major} (GPA: ${this.#gpa.toFixed(2)})`;
    }

    static compareByGpa(a, b) {
        return b.gpa - a.gpa;
    }
}

if (typeof module !== "undefined") {
    module.exports = { Person, Student };
}
