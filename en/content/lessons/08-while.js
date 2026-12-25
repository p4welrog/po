LESSONS.push({
    id: "while",
    title: "while loops",
    atom: ["Repetition with while"],
    intro: "`while` and `do { } while` work the same way as in C. Kotlin also has the operators `++`, `--` and `+=`, and `break` and `continue` behave as you would expect.",
    c: `#include <stdio.h>

int main(void) {
    int n = 27, steps = 0;
    while (n != 1) {
        n = (n % 2 == 0) ? n / 2 : 3 * n + 1;
        steps++;
    }
    printf("steps: %d\\n", steps);

    int i = 0;
    do {
        printf("%d ", i);
        i += 2;
    } while (i < 10);
    printf("\\n");

    int k = 0;
    while (1) {
        k++;
        if (k % 3 == 0) continue;
        if (k > 7) break;
        printf("%d ", k);
    }
    printf("\\n");
    return 0;
}`,
    py: `n, steps = 27, 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps += 1
print(f"steps: {steps}")

i = 0
while True:              # no do-while in Python
    print(i, end=" ")
    i += 2
    if not i < 10:
        break
print()

k = 0
while True:
    k += 1
    if k % 3 == 0:
        continue
    if k > 7:
        break
    print(k, end=" ")
print()`,
    kt: `// RepetitionWithWhile/While.kt

fun main() {
    var n = 27
    var steps = 0
    while (n != 1) {
        n = if (n % 2 == 0) n / 2 else 3 * n + 1
        steps++
    }
    println("steps: $steps")

    var i = 0
    do {
        print("$i ")
        i += 2
    } while (i < 10)
    println()

    var k = 0
    while (true) {
        k++
        if (k % 3 == 0) continue
        if (k > 7) break
        print("$k ")
    }
    println()
}
/* Output:
steps: 111
0 2 4 6 8
1 2 4 5 7
*/`,
    changes: [
        "`while (condition) { ... }` and `do { ... } while (condition)` are as in C. The condition must be a `Boolean`.",
        "There are the operators `++`, `--`, `+=`, `-=`, `*=`, `/=`, `%=` (Python has only the compound assignments).",
        "`break` and `continue` are as in C. To leave a nested loop, use labels: `outer@ while (...)` and `break@outer`.",
        "The loop control variable must be a `var`, because its value changes."
    ],
    traps: [
        { from: "c", text: "Assignment is not an expression: `while ((c = getchar()) != EOF)` does not compile. Read the value before the loop and at the end of its body." },
        { from: "py", text: "`while (n)` or `while (list)` does not work, because the condition must be a `Boolean`: `while (n != 0)`, `while (list.isNotEmpty())`." },
        { from: "py", text: "There is no `while ... else`. If you need to know whether the loop ended through `break`, use a Boolean variable." }
    ],
    exercise: {
        task: "Use a `while` loop to compute the sum of the digits of the number 98765.",
        expected: "35",
        starter: `fun main() {
    var n = 98765
    var sum = 0
    // while loop
    println(sum)
}`,
        solution: `fun main() {
    var n = 98765
    var sum = 0
    while (n > 0) {
        sum += n % 10
        n /= 10
    }
    println(sum)
}`
    },
    cheats: [
        { from: "c", src: "while (x) { ... }", kt: "while (x != 0) { ... }", note: "" },
        { from: "py", src: "while True:", kt: "while (true)", note: "" },
        { from: "c", src: "do { ... } while (c);", kt: "do { ... } while (c)", note: "" },
        { from: "py", src: "i += 1", kt: "i++  // or i += 1", note: "" },
        { from: "c", src: "while ((c = getchar()) != EOF)", kt: "while (true) { val line = readlnOrNull() ?: break ... }", note: "assignment is not an expression" },
        { from: "c", src: "goto / a flag to leave two loops", kt: "outer@ for (...) { ... break@outer }", note: "labels" },
        { from: "py", src: "for ... else / while ... else", kt: "(none: use a Boolean variable)", note: "" }
    ],
    keywords: "loop while do break continue label increment ++ += repetition"
});
