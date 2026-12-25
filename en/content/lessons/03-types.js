LESSONS.push({
    id: "types",
    title: "Data types and numbers",
    atom: ["Data Types", "Number Types"],
    intro: "Kotlin is statically typed like C, but type names start with a capital letter: `Int`, `Long`, `Double`, `Char`, `String`, `Boolean`. Integers have a fixed size and can overflow, unlike `int` in Python.",
    c: `#include <stdio.h>
#include <limits.h>

int main(void) {
    int i = INT_MAX;
    long long big = 3000000000LL;
    double d = 7.0 / 2;
    char c = 'K';
    const char *s = "Kotlin";
    printf("%d\\n", i);
    printf("%lld\\n", big);
    printf("%d\\n", 7 / 2);
    printf("%d\\n", -7 / 2);
    printf("%d\\n", -7 % 2);
    printf("%.1f\\n", d);
    printf("%d\\n", c);
    printf("%s\\n", s);
    return 0;
}`,
    py: `i = 2_147_483_647
big = 3_000_000_000
d = 7.0 / 2
c = "K"
s = "Kotlin"
print(i + 1)      # Python: no overflow
print(big)
print(7 // 2)
print(-7 // 2)    # rounds down: -4
print(-7 % 2)     # 1
print(d)
print(ord(c))
print(len(s))`,
    kt: `// NumberTypes/Numbers.kt

fun main() {
    val i: Int = 2_147_483_647      // Int.MAX_VALUE
    val big: Long = 3_000_000_000L
    val d = 7.0 / 2                 // Double
    val c: Char = 'K'
    val s: String = "Kotlin"
    println(i + 1)                  // overflow!
    println(big)
    println(7 / 2)
    println(-7 / 2)                 // truncates toward zero, like C
    println(-7 % 2)
    println(d)
    println(c.code)
    println(s.length)
    println(i.toLong() + 1)
}
/* Output:
-2147483648
3000000000
3
-3
-1
3.5
75
6
2147483648
*/`,
    changes: [
        "Basic types: `Int` (32 bits), `Long` (64 bits, suffix `L`), `Double`, `Float` (suffix `f`), `Char`, `String`, `Boolean`.",
        "Underscores in literals (`1_000_000`) work as in Python.",
        "Conversions are always explicit: `toInt()`, `toLong()`, `toDouble()`, `toString()`. There is no `(double) x` cast.",
        "`Char` is not a number: `c.code` gives the character code, and `n.toChar()` gives the character for a code. `'A' + 1` does work, though, and gives `'B'`."
    ],
    traps: [
        { from: "py", text: "`Int` overflows without warning: `Int.MAX_VALUE + 1` gives `-2147483648`. Use `Long` for large values." },
        { from: "py", text: "Division and remainder for negative numbers work as in C: `-7 / 2` is `-3` and `-7 % 2` is `-1` (in Python `-4` and `1`). The equivalent of `//` is `floorDiv`, and Python's `%` is `mod`." },
        { from: "c", text: "There is no implicit widening of types: `val l: Long = i` (where `i` is an `Int`) does not compile. Write `i.toLong()`." },
        { from: "c", text: "`val x: Int = 'A'` is an error. A character is not a number; use `'A'.code`." }
    ],
    exercise: {
        task: "The program counts the seconds in 100 years (of 365 days), but it prints a negative number. Fix it so that the result is correct.",
        expected: "3153600000",
        starter: `fun main() {
    val years = 100
    val seconds = years * 365 * 24 * 60 * 60
    println(seconds)
}`,
        solution: `fun main() {
    val years = 100
    val seconds = years.toLong() * 365 * 24 * 60 * 60
    println(seconds)
}`
    },
    cheats: [
        { from: "c", src: "int x = 5;", kt: "val x: Int = 5", note: "or val x = 5" },
        { from: "c", src: "long long n = 3000000000LL;", kt: "val n = 3_000_000_000L", note: "" },
        { from: "c", src: "double d = 1.5;", kt: "val d = 1.5", note: "Double" },
        { from: "c", src: "float f = 1.5f;", kt: "val f = 1.5f", note: "Float" },
        { from: "c", src: "INT_MAX", kt: "Int.MAX_VALUE", note: "" },
        { from: "c", src: "(int) d", kt: "d.toInt()", note: "drops the fractional part" },
        { from: "py", src: "int(x)", kt: "x.toInt()", note: "for a String: toInt() or toIntOrNull()" },
        { from: "py", src: "float(x)", kt: "x.toDouble()", note: "" },
        { from: "py", src: "str(x)", kt: "x.toString()", note: "" },
        { from: "py", src: "a // b", kt: "a / b", note: "for Int; for negative numbers a.floorDiv(b)" },
        { from: "py", src: "a % b  (negative a)", kt: "a.mod(b)", note: "% in Kotlin works as in C" },
        { from: "py", src: "ord(c)", kt: "c.code", note: "" },
        { from: "py", src: "chr(n)", kt: "n.toChar()", note: "" },
        { from: "c", src: "(char)(c + 1)", kt: "c + 1", note: "Char + Int gives a Char" },
        { from: "py", src: "type(x)", kt: "x::class.simpleName", note: "rarely needed" }
    ],
    keywords: "type int long double float char string boolean number overflow conversion cast casting division remainder modulo ord chr"
});
