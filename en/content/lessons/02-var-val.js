LESSONS.push({
    id: "var-val",
    title: "Variables: val and var",
    atom: ["var & val"],
    intro: "In Kotlin you declare a variable with `val` (it cannot be reassigned) or `var` (it can). The compiler usually infers the type, but the type is fixed for good, as in C.",
    c: `#include <stdio.h>

int main(void) {
    const int maxScore = 100;
    int score = 42;
    score = score + 8;
    double ratio = (double) score / maxScore;
    printf("%d/%d = %.1f\\n", score, maxScore, ratio);
    return 0;
}`,
    py: `MAX_SCORE = 100   # a "constant" by convention only
score = 42
score = score + 8
ratio = score / MAX_SCORE
print(f"{score}/{MAX_SCORE} = {ratio}")`,
    kt: `// VarAndVal/Score.kt

fun main() {
    val maxScore = 100      // val: cannot be reassigned
    var score = 42          // var: type Int is inferred
    score = score + 8
    val ratio = score.toDouble() / maxScore
    println("$score/$maxScore = $ratio")
}
/* Output:
50/100 = 0.5
*/`,
    changes: [
      "No semicolons and no type before the name. To give the type explicitly, write it after a colon: `val maxScore: Int = 100`.",
      "Coming from Python: the type of a variable is set once. After `var score = 42`, assigning `score = \"text\"` is a compilation error.",
      "Coming from C: `val` works like `const`, but it is the default choice. The rule from Atomic Kotlin: use `val`, and `var` only when you really have to.",
      "String templates: `\"$score\"` and `\"${a + b}\"` replace `printf` from C and f-strings from Python."
    ],
    traps: [
      { from: "py", text: "`/` on two `Int` numbers is integer division, as in C: `50 / 100` gives `0`. Python's `/` is `x.toDouble() / y` in Kotlin." },
      { from: "c", text: "There is no implicit `Int` → `Double` conversion on assignment: `val d: Double = score` does not compile. Use `score.toDouble()`." }
    ],
    exercise: {
      task: "You have three grades: 4, 5 and 3. Print their average as a floating-point number.",
      expected: "4.0",
      starter: `fun main() {
    val a = 4
    val b = 5
    val c = 3
    // compute the average as a Double
    println()
}`,
      solution: `fun main() {
    val a = 4
    val b = 5
    val c = 3
    val average = (a + b + c) / 3.0
    println(average)
}`
    },
    cheats: [
      { from: "py", src: "x = 5", kt: "val x = 5   // or var x = 5", note: "val when the value does not change" },
      { from: "c", src: "const int N = 10;", kt: "val n = 10", note: "" },
      { from: "c", src: "int x = 5;", kt: "var x: Int = 5   // or var x = 5", note: "type after the colon" },
      { from: "c", src: "double d = (double) i;", kt: "val d = i.toDouble()", note: "no C-style casts" },
      { from: "py", src: "x / y  # float result", kt: "x.toDouble() / y", note: "Int / Int is integer division" },
      { from: "py", src: "f\"{a} + {b} = {a + b}\"", kt: "\"$a + $b = ${a + b}\"", note: "string templates" },
      { from: "c", src: "printf(\"%d\\n\", x);", kt: "println(x)", note: "" }
    ],
    keywords: "variable constant const type int double float cast casting conversion print printf f-string template string"
});
