LESSONS.push({
    id: "in-keyword",
    title: "The in keyword",
    atom: ["The in Keyword"],
    intro: "Outside a `for` loop, `in` checks membership: whether a number lies in a range, whether a character or fragment occurs in a string, whether an element is in a collection. It works like `in` in Python.",
    c: `#include <stdio.h>
#include <string.h>

int isDigit(char c) { return c >= '0' && c <= '9'; }

int main(void) {
    int x = 42;
    printf("%d\\n", x >= 1 && x <= 100);
    printf("%d\\n", !(x >= 1 && x <= 10));
    printf("%d\\n", isDigit('7'));
    printf("%d\\n", strchr("Kotlin", 'k') != NULL);
    printf("%d\\n", strstr("Kotlin", "lin") != NULL);
    int primes[] = {2, 3, 5, 7};
    int found = 0;
    for (int i = 0; i < 4; i++) if (primes[i] == 5) found = 1;
    printf("%d\\n", found);
    return 0;
}`,
    py: `def is_digit(c):
    return "0" <= c <= "9"

x = 42
print(1 <= x <= 100)
print(x not in range(1, 11))
print(is_digit("7"))
print("k" in "Kotlin")
print("lin" in "Kotlin")
primes = [2, 3, 5, 7]
print(5 in primes)
print(1.0 <= 1.5 <= 2.0)`,
    kt: `// TheInKeyword/In.kt

fun isDigit(c: Char) = c in '0'..'9'

fun main() {
    val x = 42
    println(x in 1..100)
    println(x !in 1..10)
    println(isDigit('7'))
    println('k' in "Kotlin")
    println("lin" in "Kotlin")
    val primes = listOf(2, 3, 5, 7)
    println(5 in primes)
    println(1.5 in 1.0..2.0)
}
/* Output:
true
true
true
false
true
true
true
*/`,
    changes: [
        "`x in a..b` checks whether `a <= x <= b`. It works for integers, characters (`'a'..'z'`) and floating-point numbers.",
        "`!in` is the negation, the equivalent of `not in`.",
        "On a string, `in` checks for a character (`'k' in s`) or a fragment (`\"lin\" in s`).",
        "On a collection, `in` checks whether the element is there."
    ],
    traps: [
        { from: "py", text: "`x in 1..10` includes 10, while `x in range(1, 10)` does not. The equivalent is `x in 1 until 10`." },
        { from: "py", text: "`not in` is written `!in`, with no space." },
        { from: "c", text: "The range `1.0..2.0` is only for checking membership; you cannot iterate over a range of floating-point numbers with a `for` loop." }
    ],
    exercise: {
        task: "Check with a single expression using `in` whether the character `c` is a vowel (a, e, i, o, u).",
        expected: "true",
        starter: `fun main() {
    val c = 'e'
    println(false)   // fix this
}`,
        solution: `fun main() {
    val c = 'e'
    println(c in "aeiou")
}`
    },
    cheats: [
        { from: "py", src: "x in lst", kt: "x in lst", note: "" },
        { from: "py", src: "x not in lst", kt: "x !in lst", note: "" },
        { from: "py", src: "1 <= x <= 10", kt: "x in 1..10", note: "" },
        { from: "c", src: "x >= 1 && x <= 10", kt: "x in 1..10", note: "" },
        { from: "c", src: "c >= 'a' && c <= 'z'", kt: "c in 'a'..'z'", note: "or c.isLowerCase()" },
        { from: "c", src: "strchr(s, c) != NULL", kt: "c in s", note: "" },
        { from: "c", src: "strstr(s, t) != NULL", kt: "t in s", note: "" },
        { from: "py", src: "sub in s", kt: "sub in s", note: "" },
        { from: "c", src: "isdigit(c)", kt: "c.isDigit()", note: "or c in '0'..'9'" },
        { from: "py", src: "c.isalpha()", kt: "c.isLetter()", note: "" }
    ],
    keywords: "in not in membership contains range strchr strstr character digit"
});
