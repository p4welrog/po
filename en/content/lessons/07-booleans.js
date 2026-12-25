LESSONS.push({
    id: "booleans",
    title: "Logic and comparisons",
    atom: ["Booleans"],
    intro: "The logical type is `Boolean`, with the values `true` and `false`. Logical operators are as in C, and `==` compares contents as in Python.",
    c: `#include <stdio.h>
#include <stdbool.h>
#include <string.h>

int main(void) {
    int hour = 14;
    bool isOpen = hour >= 9 && hour < 17;
    printf("%d\\n", isOpen);
    printf("%d\\n", !isOpen || hour == 14);
    const char *a = "cat";
    const char *b = "cat";
    printf("%d\\n", strcmp(a, b) == 0);   /* contents */
    printf("%d\\n", strcmp("abc", "abd") < 0);
    return 0;
}`,
    py: `hour = 14
is_open = 9 <= hour < 17
print(is_open)
print(not is_open or hour == 14)
a = "cat"
b = "CAT".lower()
print(a == b)      # contents
print(a is b)      # object identity
print(a != b)
print("abc" < "abd")`,
    kt: `// Booleans/Booleans.kt

fun main() {
    val hour = 14
    val isOpen = hour >= 9 && hour < 17
    println(isOpen)
    println(!isOpen || hour == 14)
    val a = "cat"
    val b = "CAT".lowercase()
    println(a == b)      // contents
    println(a === b)     // object identity
    println(a != b)
    println("abc" < "abd")
}
/* Output:
true
true
true
false
false
true
*/`,
    changes: [
        "Logical values are written in lowercase: `true`, `false`.",
        "Operators are as in C: `&&`, `||`, `!` (with short-circuit evaluation).",
        "`==` compares values (it calls `equals`), `===` checks whether it is the same object, like `is` in Python.",
        "You compare strings directly: `a == b`, `a < b`."
    ],
    traps: [
        { from: "py", text: "There are no chained comparisons: `9 <= hour < 17` does not compile. Write `hour >= 9 && hour < 17` or `hour in 9 until 17`." },
        { from: "c", text: "A number is not a logical value: `if (x)` and `while (1)` are errors. Write `if (x != 0)` and `while (true)`." },
        { from: "c", text: "`==` on strings compares their contents, not pointers, unlike in C." },
        { from: "py", text: "An empty list, `0` or `\"\"` are not “falsy”: `if (list)` does not work, write `if (list.isNotEmpty())`." }
    ],
    exercise: {
        task: "Determine whether a year is a leap year: divisible by 4 and not divisible by 100, or divisible by 400.",
        expected: "true",
        starter: `fun main() {
    val year = 2024
    val isLeap = false   // fix the condition
    println(isLeap)
}`,
        solution: `fun main() {
    val year = 2024
    val isLeap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0
    println(isLeap)
}`
    },
    cheats: [
        { from: "py", src: "True / False", kt: "true / false", note: "" },
        { from: "c", src: "bool (stdbool.h)", kt: "Boolean", note: "" },
        { from: "py", src: "and / or / not", kt: "&& / || / !", note: "" },
        { from: "py", src: "a is b", kt: "a === b", note: "identity" },
        { from: "py", src: "a is not b", kt: "a !== b", note: "" },
        { from: "c", src: "strcmp(a, b) == 0", kt: "a == b", note: "" },
        { from: "c", src: "strcmp(a, b) < 0", kt: "a < b", note: "" },
        { from: "py", src: "0 <= x < 10", kt: "x in 0 until 10", note: "or x >= 0 && x < 10" },
        { from: "c", src: "while (1)", kt: "while (true)", note: "" },
        { from: "py", src: "if lst:", kt: "if (lst.isNotEmpty())", note: "" },
        { from: "py", src: "if s:", kt: "if (s.isNotEmpty())", note: "" }
    ],
    keywords: "boolean bool logical logic true false and or not comparison equality is identity equals strcmp"
});
