LESSONS.push({
    id: "when",
    title: "when instead of switch",
    labs: "lab 5",
    atom: ["when Expressions"],
    intro: "`when` replaces `switch` from C and `match` from Python, and without an argument it replaces an `if / else if` chain. Like `if`, it is an expression, so it returns a value.",
    c: `#include <stdio.h>

const char *describe(int n) {
    if (n < 0) return "negative";
    else if (n == 0) return "zero";
    else if (n % 2 == 0) return "even";
    else return "odd";
}

const char *dayName(int d) {
    switch (d) {
        case 1: return "Mon";
        case 2: return "Tue";
        case 3:
        case 4: return "midweek";
        case 5: case 6: case 7: return "end of the week";
        default: return "?";
    }
}

int main(void) {
    printf("%s\\n", describe(-3));
    printf("%s\\n", describe(8));
    printf("%s\\n", dayName(4));
    printf("%s\\n", dayName(6));
    return 0;
}`,
    py: `def describe(n):
    if n < 0:
        return "negative"
    elif n == 0:
        return "zero"
    elif n % 2 == 0:
        return "even"
    return "odd"

def day_name(d):
    match d:
        case 1: return "Mon"
        case 2: return "Tue"
        case 3 | 4: return "midweek"
        case 5 | 6 | 7: return "end of the week"
        case _: return "?"

print(describe(-3))
print(describe(8))
print(day_name(4))
print(day_name(6))
x = "hello"
match x:
    case int(): print("a number")
    case str(): print(f"a string of length {len(x)}")`,
    kt: `// WhenExpressions/When.kt

fun describe(n: Int): String = when {
    n < 0 -> "negative"
    n == 0 -> "zero"
    n % 2 == 0 -> "even"
    else -> "odd"
}

fun dayName(d: Int) = when (d) {
    1 -> "Mon"
    2 -> "Tue"
    3, 4 -> "midweek"
    in 5..7 -> "end of the week"
    else -> "?"
}

fun main() {
    println(describe(-3))
    println(describe(8))
    println(dayName(4))
    println(dayName(6))
    val x: Any = "hello"
    println(when (x) {
        is Int -> "a number"
        is String -> "a string of length \${x.length}"
        else -> "something else"
    })
}
/* Output:
negative
even
midweek
end of the week
a string of length 5
*/`,
    changes: [
        "`when (x) { value -> result }` compares `x` with each branch in turn. Only the first matching branch runs.",
        "Separate several values with a comma (`3, 4 ->`), check a range with `in 5..7` and a type with `is String`.",
        "`when` without an argument is a readable replacement for a long `if / else if`: each branch is a logical condition.",
        "When `when` returns a value, the `else` branch is mandatory (unless the compiler can see that all cases are covered).",
        "After `is String`, the variable is treated as a `String` in that branch (a smart cast), so `x.length` works without casting."
    ],
    traps: [
        { from: "c", text: "There is no fall-through to the next case, and you don't write `break`. Combine shared cases with a comma." },
        { from: "c", text: "Branches don't have to be constants: they can be any expressions, ranges and type checks." },
        { from: "py", text: "`case 3 | 4` is `3, 4 ->`, and `case _` is `else ->`. There is no structural matching (unpacking) as in `match`." }
    ],
    exercise: {
        task: "Convert points to a grade: below 50 → 2, below 70 → 3, below 90 → 4, otherwise 5. Use `when`.",
        expected: "4",
        starter: `fun main() {
    val points = 78
    val grade = 0   // use when
    println(grade)
}`,
        solution: `fun main() {
    val points = 78
    val grade = when {
        points < 50 -> 2
        points < 70 -> 3
        points < 90 -> 4
        else -> 5
    }
    println(grade)
}`
    },
    cheats: [
        { from: "c", src: "switch (x) { case 1: ...; break; }", kt: "when (x) { 1 -> ... }", note: "no break" },
        { from: "c", src: "case 3: case 4:", kt: "3, 4 ->", note: "" },
        { from: "c", src: "default:", kt: "else ->", note: "" },
        { from: "py", src: "match x: case 1: ...", kt: "when (x) { 1 -> ... }", note: "" },
        { from: "py", src: "case 3 | 4:", kt: "3, 4 ->", note: "" },
        { from: "py", src: "case _:", kt: "else ->", note: "" },
        { from: "py", src: "if ... elif ... else", kt: "when { condition -> ...; else -> ... }", note: "" },
        { from: "py", src: "isinstance(x, str)", kt: "x is String", note: "" },
        { from: "c", src: "if (x >= 5 && x <= 7) in a switch", kt: "in 5..7 ->", note: "" }
    ],
    keywords: "when switch case match default break fall-through elif choice branch isinstance is type"
});
