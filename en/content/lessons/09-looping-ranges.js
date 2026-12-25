LESSONS.push({
    id: "looping-ranges",
    title: "Loops and ranges",
    atom: ["Looping & Ranges"],
    intro: "The `for` loop in Kotlin iterates over a range, a string or a collection, much like `for` in Python. There is no classic `for (init; condition; step)` loop from C.",
    c: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) printf("%d ", i);
    printf("\\n");
    for (int i = 0; i < 5; i++) printf("%d ", i);
    printf("\\n");
    for (int i = 10; i >= 0; i -= 3) printf("%d ", i);
    printf("\\n");
    for (const char *p = "Cat"; *p; p++) printf("%c-", *p);
    printf("\\n");
    return 0;
}`,
    py: `for i in range(1, 6):
    print(i, end=" ")
print()
for i in range(5):
    print(i, end=" ")
print()
for i in range(10, -1, -3):
    print(i, end=" ")
print()
for c in "Cat":
    print(c, end="-")
print()`,
    kt: `// LoopingAndRanges/Ranges.kt

fun main() {
    for (i in 1..5) print("$i ")        // 1..5 includes 5
    println()
    for (i in 0 until 5) print("$i ")   // like range(5)
    println()
    for (i in 10 downTo 0 step 3) print("$i ")
    println()
    for (c in "Cat") print("$c-")
    println()
}
/* Output:
1 2 3 4 5 
0 1 2 3 4 
10 7 4 1 
C-a-t-
*/`,
    changes: [
      "`a..b` is a closed range (it includes `b`). `a until b` and `a..<b` are half-open ranges, like `range(a, b)`.",
      "Counting down: `downTo`, step: `step`. The step is always positive, and the direction comes from `..` or `downTo`.",
      "The loop variable (`i`, `c`) is a `val`, and you don't declare its type.",
      "`while` and `do { } while` work as in C. `repeat(n) { ... }` runs a block `n` times."
    ],
    traps: [
      { from: "py", text: "`1..10` includes 10, while `range(1, 10)` does not. The equivalent of `range(1, 10)` is `1 until 10` or `1..<10`." },
      { from: "c", text: "`for (i in 5..1)` does not run even once, because the range is empty. To count down, use `5 downTo 1`." },
      { from: "py", text: "A negative step does not work as in `range(10, 0, -2)`: `step` must be positive. Write `10 downTo 1 step 2`." }
    ],
    exercise: {
      task: "Compute the sum of all even numbers from 2 to 100 inclusive.",
      expected: "2550",
      starter: `fun main() {
    var sum = 0
    // loop over the even numbers 2..100
    println(sum)
}`,
      solution: `fun main() {
    var sum = 0
    for (i in 2..100 step 2) {
        sum += i
    }
    println(sum)
}`
    },
    cheats: [
      { from: "c", src: "for (int i = 0; i < n; i++)", kt: "for (i in 0 until n)   // or 0..<n", note: "" },
      { from: "c", src: "for (int i = 1; i <= n; i++)", kt: "for (i in 1..n)", note: "" },
      { from: "py", src: "for i in range(n):", kt: "for (i in 0 until n)", note: "or repeat(n) { }" },
      { from: "py", src: "range(1, 11)", kt: "1..10", note: ".. includes the end" },
      { from: "py", src: "range(10, 0, -2)", kt: "10 downTo 1 step 2", note: "step is always positive" },
      { from: "c", src: "for (int i = 10; i >= 0; i--)", kt: "for (i in 10 downTo 0)", note: "" },
      { from: "py", src: "for ch in s:", kt: "for (ch in s)", note: "" },
      { from: "py", src: "if 1 <= x < 10:", kt: "if (x in 1..9)", note: "the in operator on a range" },
      { from: "c", src: "while (x > 0) { ... }", kt: "while (x > 0) { ... }", note: "unchanged" }
    ],
    keywords: "loop for while range until downTo step repeat iteration in"
});
