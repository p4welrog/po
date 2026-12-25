LESSONS.push({
    id: "strings",
    title: "Strings and templates",
    atom: ["String Templates"],
    intro: "A Kotlin `String` is immutable, as in Python, and has a similar set of methods. Instead of `printf` or f-strings you use templates: `\"$x\"` and `\"${a + b}\"`.",
    c: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    const char *name = "Ada";
    int year = 1815;
    printf("%s was born in %d\\n", name, year);
    printf("10 years later: %d\\n", year + 10);
    printf("Length: %zu\\n", strlen(name));
    const char *s = "Kotlin";
    printf("%c\\n", s[0]);
    printf("%.2s\\n", s + 1);
    for (const char *p = s; *p; p++) putchar(toupper((unsigned char) *p));
    putchar('\\n');
    printf("%d\\n", strcmp(s, "Kotlin") == 0);
    return 0;
}`,
    py: `name = "Ada"
year = 1815
print(f"{name} was born in {year}")
print(f"10 years later: {year + 10}")
print(f"Length: {len(name)}")
s = "Kotlin"
print(s[0])
print(s[1:3])
print(s.upper())
print(s == "Kotlin")
print(s + "!" + str(2))
print("a,b,c".split(","))
multi = """Line 1
Line 2"""
print(multi)`,
    kt: `// StringTemplates/Strings.kt

fun main() {
    val name = "Ada"
    val year = 1815
    println("$name was born in $year")
    println("10 years later: \${year + 10}")
    println("Length: \${name.length}")
    val s = "Kotlin"
    println(s[0])
    println(s.substring(1, 3))
    println(s.uppercase())
    println(s == "Kotlin")
    println(s + "!" + 2)
    println("a,b,c".split(","))
    val multi = """
        Line 1
        Line 2
    """.trimIndent()
    println(multi)
}
/* Output:
Ada was born in 1815
10 years later: 1825
Length: 3
K
ot
KOTLIN
true
Kotlin!2
[a, b, c]
Line 1
Line 2
*/`,
    changes: [
        "`$name` inserts the value of a variable, `${expression}` inserts the result of an expression, e.g. `${x.length}`.",
        "`s[i]` returns a `Char`, and `s.substring(from, to)` works like the slice `s[from:to]` in Python.",
        "`==` compares the contents of strings, with no `strcmp`. The operators `<` and `>` compare lexicographically.",
        "`+` concatenates strings and converts the right operand to text if the left one is a `String`: `\"a\" + 2` gives `\"a2\"`.",
        "Triple quotes `\"\"\"...\"\"\"` give a multi-line string. `trimIndent()` removes the common indentation."
    ],
    traps: [
        { from: "py", text: "There are no negative indices or slices: `s[-1]` throws an exception. Use `s.last()`, `s.takeLast(3)` or `s.substring(1, 3)`." },
        { from: "c", text: "`s[0]` is a `Char`, while `\"K\"` is a `String`. `s[0] == \"K\"` does not compile; write `s[0] == 'K'`." },
        { from: "py", text: "`\"ab\" * 3` does not work. Use `\"ab\".repeat(3)`." },
        { from: "py", text: "A list prints as `[a, b, c]`, without quotes, which is easy to confuse with Python's `['a', 'b', 'c']`." }
    ],
    exercise: {
        task: "Using a single string template, print the last name, the initial of the first name and the length of the last name in the format shown below.",
        expected: "Lovelace, A. (8 letters)",
        starter: `fun main() {
    val first = "Ada"
    val last = "Lovelace"
    println("")
}`,
        solution: `fun main() {
    val first = "Ada"
    val last = "Lovelace"
    println("$last, \${first[0]}. (\${last.length} letters)")
}`
    },
    cheats: [
        { from: "py", src: "f\"{x}\"", kt: "\"$x\"", note: "" },
        { from: "py", src: "f\"{a + b}\"", kt: "\"${a + b}\"", note: "" },
        { from: "c", src: "printf(\"%s: %d\\n\", s, n);", kt: "println(\"$s: $n\")", note: "" },
        { from: "c", src: "printf(\"%.2f\", x);", kt: "println(\"%.2f\".format(x))", note: "formatting as in printf" },
        { from: "py", src: "f\"{x:.2f}\"", kt: "\"%.2f\".format(x)", note: "" },
        { from: "py", src: "len(s)", kt: "s.length", note: "" },
        { from: "c", src: "strlen(s)", kt: "s.length", note: "" },
        { from: "py", src: "s[1:3]", kt: "s.substring(1, 3)", note: "" },
        { from: "py", src: "s[-1]", kt: "s.last()", note: "" },
        { from: "c", src: "strcmp(a, b) == 0", kt: "a == b", note: "" },
        { from: "py", src: "s.upper() / s.lower()", kt: "s.uppercase() / s.lowercase()", note: "" },
        { from: "py", src: "s.strip()", kt: "s.trim()", note: "" },
        { from: "py", src: "s.split(\",\")", kt: "s.split(\",\")", note: "returns List<String>" },
        { from: "py", src: "\", \".join(lst)", kt: "lst.joinToString(\", \")", note: "" },
        { from: "py", src: "\"ab\" * 3", kt: "\"ab\".repeat(3)", note: "" },
        { from: "py", src: "s.startswith(\"x\")", kt: "s.startsWith(\"x\")", note: "" },
        { from: "c", src: "strcat / strcpy", kt: "a + b", note: "strings are immutable" },
        { from: "py", src: "s[::-1]", kt: "s.reversed()", note: "" }
    ],
    keywords: "string text template f-string printf format strlen length substring slice upper lower split join strcmp character char concatenation"
});
