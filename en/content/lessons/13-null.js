LESSONS.push({
    id: "null-safety",
    title: "Null safety",
    labs: "lab 7",
    atom: ["Nullable Types", "Safe Calls & the Elvis Operator", "Non-Null Assertions"],
    intro: "Neither C nor Python has this mechanism. An ordinary variable of type `Int` or `String` cannot hold `null`. When a value may be missing, the type has a question mark (`Int?`), and the compiler won't let you use it without a check.",
    c: `#include <stdio.h>
#include <string.h>

/* we signal the lack of a result with -1 */
int findIndex(const char *words[], int n, const char *target) {
    for (int i = 0; i < n; i++)
        if (strcmp(words[i], target) == 0) return i;
    return -1;
}

int main(void) {
    const char *words[] = {"cat", "dog", "mouse"};
    int a = findIndex(words, 3, "dog");
    int b = findIndex(words, 3, "fox");
    printf("%d %d\\n", a, b);
    printf("%d\\n", b + 1);   /* compiles: 0, a silent bug */
    const char *s = NULL;
    /* strlen(s): the program crashes */
    printf("%zu\\n", s ? strlen(s) : 0);
    return 0;
}`,
    py: `def find_index(words, target):
    for i, w in enumerate(words):
        if w == target:
            return i
    return None

words = ["cat", "dog", "mouse"]
a = find_index(words, "dog")
b = find_index(words, "fox")
print(a, b)
# print(b + 1)  -> TypeError, but only at runtime
print(b + 1 if b is not None else None)
print(b if b is not None else -1)
s = None
print(len(s) if s is not None else 0)
try:
    print(int("abc"))
except ValueError:
    print(None)`,
    kt: `// NullableTypes/Nullable.kt

fun findIndex(words: List<String>, target: String): Int? {
    for (i in words.indices) {
        if (words[i] == target) return i
    }
    return null
}

fun main() {
    val words = listOf("cat", "dog", "mouse")
    val a: Int? = findIndex(words, "dog")
    val b: Int? = findIndex(words, "fox")
    println("$a $b")
    // println(b + 1)            // compilation error: b may be null
    if (b != null) println(b + 1)   // here b is already an Int
    println(b?.plus(1))         // safe call: null instead of an error
    println(b ?: -1)            // Elvis: fallback value
    val s: String? = null
    println(s?.length ?: 0)
    println("42".toIntOrNull())
    println("abc".toIntOrNull())
}
/* Output:
1 null
null
-1
0
42
null
*/`,
    changes: [
        "`String` is never `null`, `String?` may be. Assigning `null` to a `String` is a compilation error.",
        "After an `if (x != null)` check, the compiler treats `x` in that block as the type without `?` (a smart cast).",
        "`x?.method()` (a safe call) calls the method only if `x` is not `null`; otherwise the whole expression gives `null`.",
        "`x ?: default` (the Elvis operator) returns `x`, or the default value when `x` is `null`.",
        "Many functions have an `...OrNull` version: `toIntOrNull()`, `firstOrNull()`, `getOrNull(i)`. They return `null` instead of throwing an exception."
    ],
    traps: [
        { from: "c", text: "`?:` is not the ternary operator but Elvis: `b ?: -1` means “`b`, or `-1` if `b` is null”." },
        { from: "py", text: "`x ?: d` replaces only `null`. Unlike Python's `x or d`, it does not react to `0`, `\"\"` or an empty list." },
        { from: "c", text: "`x!!` insists that “this is definitely not null” and throws an exception when you are wrong. It switches off all the protection, so use it only in exceptional cases." },
        { from: "py", text: "Older materials use `readLine()!!`. Today you write `readln()` (see the lesson on reading input)." }
    ],
    exercise: {
        task: "For each text in the list, print the number multiplied by 2, or `error` if the text is not a number. Use `toIntOrNull()`, `?.` and `?:`.",
        expected: "42\nerror\n10",
        starter: `fun main() {
    for (t in listOf("21", "x", "5")) {
        println(t)   // fix this
    }
}`,
        solution: `fun main() {
    for (t in listOf("21", "x", "5")) {
        println(t.toIntOrNull()?.times(2) ?: "error")
    }
}`
    },
    cheats: [
        { from: "java", src: "Optional<String>", kt: "String?", note: "a nullable type instead of a wrapper" },
        { from: "py", src: "None", kt: "null", note: "" },
        { from: "c", src: "NULL", kt: "null", note: "" },
        { from: "c", src: "int *p  (may be NULL)", kt: "val p: Int?", note: "" },
        { from: "c", src: "return -1;  /* no result */", kt: "return null  // return type Int?", note: "" },
        { from: "py", src: "if x is not None:", kt: "if (x != null)", note: "" },
        { from: "py", src: "x if x is not None else d", kt: "x ?: d", note: "Elvis operator" },
        { from: "c", src: "p ? p->len : 0", kt: "s?.length ?: 0", note: "" },
        { from: "py", src: "x.y if x is not None else None", kt: "x?.y", note: "safe call" },
        { from: "py", src: "int(s)  in try/except", kt: "s.toIntOrNull()", note: "" },
        { from: "py", src: "lst[0] if lst else None", kt: "lst.firstOrNull()", note: "" },
        { from: "py", src: "assert x is not None", kt: "x!!", note: "avoid" }
    ],
    keywords: "null none nullable empty missing optional elvis ?: ?. !! smart cast toIntOrNull safe call null safety not-null assertion NPE"
});
