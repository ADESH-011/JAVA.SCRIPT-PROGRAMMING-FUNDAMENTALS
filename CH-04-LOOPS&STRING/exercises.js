// Chapter 04 Practice Exercises: Loops & String Algorithms

function isPalindrome(str) {
    const clean = String(str).toLowerCase().replace(/[^a-z0-9]/g, "");
    let left = 0;
    let right = clean.length - 1;
    while (left < right) {
        if (clean[left] !== clean[right]) return false;
        left++;
        right--;
    }
    return true;
}

function countVowels(str) {
    let count = 0;
    const vowels = new Set(["a", "e", "i", "o", "u"]);
    for (const ch of String(str).toLowerCase()) {
        if (vowels.has(ch)) count++;
    }
    return count;
}

function fizzBuzz(n) {
    const out = [];
    for (let i = 1; i <= n; i++) {
        if (i % 15 === 0) out.push("FizzBuzz");
        else if (i % 3 === 0) out.push("Fizz");
        else if (i % 5 === 0) out.push("Buzz");
        else out.push(String(i));
    }
    return out;
}

if (typeof module !== "undefined") {
    module.exports = { isPalindrome, countVowels, fizzBuzz };
}
