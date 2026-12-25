LESSONS.push({
    id: "if-expression",
    title: "if as an expression",
    atom: ["if Expressions"],
    intro: "In Kotlin, `if` returns a value. It therefore replaces the conditional statement as well as the ternary operator from C and the conditional expression from Python.",
    c: `#include <stdio.h>

int main(void) {
    int temp = 28;
    const char *label = (temp > 25) ? "hot" : "ok";
    printf("%s\\n", label);

    const char *grade;
    if (temp < 0) {
        printf("freezing!\\n");
        grade = "cold";
    } else {
        grade = "warm";
    }
    printf("%s\\n", grade);
    return 0;
}`,
    py: `temp = 28
label = "hot" if temp > 25 else "ok"
print(label)

if temp < 0:
    print("freezing!")
    grade = "cold"
else:
    grade = "warm"
print(grade)`,
    kt: `// IfExpressions/Label.kt

fun main() {
    val temp = 28
    val label = if (temp > 25) "hot" else "ok"
    println(label)

    val grade = if (temp < 0) {
        println("freezing!")
        "cold"           // the last expression of the block is the result
    } else {
        "warm"
    }
    println(grade)
}
/* Output:
hot
warm
*/`,
    changes: [
      "The condition goes in parentheses as in C, blocks go in braces. Indentation has no syntactic meaning.",
      "The result of a `{ ... }` block in an `if` is its last expression. That is why `grade` can be a `val` rather than a variable assigned in the branches.",
      "Logical operators are as in C: `&&`, `||`, `!` (not `and`, `or`, `not`)."
    ],
    traps: [
      { from: "c", text: "There is no `condition ? a : b` operator. Kotlin does have `?:`, but it is the Elvis operator for handling `null`, not a conditional." },
      { from: "py", text: "When you use `if` as an expression, the `else` branch is mandatory: `val x = if (a > b) a` does not compile." },
      { from: "c", text: "The condition must be a `Boolean`. `if (n)` for a number `n` is an error; write `if (n != 0)`." }
    ],
    exercise: {
      task: "Using `if` as an expression, assign the larger of the numbers `a` and `b` to `bigger`.",
      expected: "larger: 12",
      starter: `fun main() {
    val a = 7
    val b = 12
    // use if as an expression
    val bigger = 0
    println("larger: $bigger")
}`,
      solution: `fun main() {
    val a = 7
    val b = 12
    val bigger = if (a > b) a else b
    println("larger: $bigger")
}`
    },
    cheats: [
      { from: "c", src: "x = c ? a : b;", kt: "val x = if (c) a else b", note: "?: in Kotlin is Elvis, not a conditional" },
      { from: "py", src: "x = a if c else b", kt: "val x = if (c) a else b", note: "" },
      { from: "py", src: "and / or / not", kt: "&& / || / !", note: "" },
      { from: "c", src: "if (n) { ... }", kt: "if (n != 0) { ... }", note: "the condition must be a Boolean" },
      { from: "py", src: "elif", kt: "else if", note: "" }
    ],
    keywords: "condition if else elif ternary conditional logical operator and or not boolean"
});
