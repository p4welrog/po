LESSONS.push({
    id: "lambdas",
    title: "Lambdas and collection operations",
    labs: "lab 6",
    atom: ["Lambdas", "Operations on Collections"],
    intro: "A lambda is a function without a name, written in braces: `{ x: Int -> x * x }`. Collections have methods that take lambdas (`map`, `filter`, `sortedBy`…), which in Kotlin replace Python's list comprehensions.",
    c: `#include <stdio.h>
#include <stdlib.h>

int square(int x) { return x * x; }

int cmp(const void *a, const void *b) {
    return *(const int *) a - *(const int *) b;
}

int main(void) {
    int (*f)(int) = square;          /* pointer to a function */
    printf("%d\\n", f(4));
    int nums[] = {3, 8, 1, 6, 5};
    int n = 5;
    for (int i = 0; i < n; i++) printf("%d ", square(nums[i]));
    printf("\\n");
    for (int i = 0; i < n; i++) if (nums[i] % 2 == 0) printf("%d ", nums[i]);
    printf("\\n");
    qsort(nums, n, sizeof(int), cmp);
    for (int i = 0; i < n; i++) printf("%d ", nums[i]);
    printf("\\n");
    return 0;
}`,
    py: `nums = [3, 8, 1, 6, 5]
square = lambda x: x * x
print(square(4))
print([x * x for x in nums])
print([x for x in nums if x % 2 == 0])
print(sorted(nums))
print(sorted(nums, reverse=True))
print(any(x > 7 for x in nums))
print(sum(1 for x in nums if x > 3))
print(sum(x * 2 for x in nums))
words = ["cat", "hippopotamus", "lion"]
print(max(words, key=len))
print(sorted(words, key=len))
print(" | ".join(w.upper() for w in words))`,
    kt: `// Lambdas/Lambdas.kt

fun main() {
    val nums = listOf(3, 8, 1, 6, 5)
    val square = { x: Int -> x * x }
    println(square(4))
    println(nums.map { it * it })
    println(nums.filter { it % 2 == 0 })
    println(nums.sorted())
    println(nums.sortedDescending())
    println(nums.any { it > 7 })
    println(nums.count { it > 3 })
    println(nums.sumOf { it * 2 })
    val words = listOf("cat", "hippopotamus", "lion")
    println(words.maxBy { it.length })
    println(words.sortedBy { it.length })
    println(words.joinToString(" | ") { it.uppercase() })
}
/* Output:
16
[9, 64, 1, 36, 25]
[8, 6]
[1, 3, 5, 6, 8]
[8, 6, 5, 3, 1]
true
3
46
hippopotamus
[cat, lion, hippopotamus]
CAT | HIPPOPOTAMUS | LION
*/`,
    changes: [
        "Lambda: `{ parameters -> body }`. The result is the last expression of the body, without `return`.",
        "When a lambda has one parameter, you can leave it out and use the name `it`: `nums.map { it * it }`.",
        "If a lambda is the last argument, you write it after the parentheses and drop empty parentheses: `nums.filter { it > 0 }`.",
        "`map`, `filter`, `sorted`, `sortedBy` return a new list and do not change the original. You can chain the operations.",
        "Useful ones: `any`, `all`, `none`, `count`, `sumOf`, `maxBy`, `minBy`, `first { }`, `groupBy`, `joinToString`."
    ],
    traps: [
        { from: "py", text: "A lambda is a pair of braces, not the word `lambda`: `lambda x: x * x` is `{ x: Int -> x * x }`." },
        { from: "py", text: "There are no list comprehensions. `[x * x for x in nums if x > 2]` is `nums.filter { it > 2 }.map { it * it }`." },
        { from: "py", text: "`nums.sorted()` returns a new list, like `sorted(nums)`. Sorting in place (`nums.sort()`) works only on a `MutableList`." },
        { from: "c", text: "A bare `return` inside a lambda passed to `map` or `forEach` ends the whole enclosing function. To leave only the lambda, write `return@forEach`." }
    ],
    exercise: {
        task: "From a list of language names, select those longer than 2 characters, convert them to uppercase and join them with commas, in a single chain of calls.",
        expected: "KOTLIN, PYTHON, RUST",
        starter: `fun main() {
    val langs = listOf("Kotlin", "C", "Python", "Go", "Rust")
    println(langs)   // fix this
}`,
        solution: `fun main() {
    val langs = listOf("Kotlin", "C", "Python", "Go", "Rust")
    println(langs.filter { it.length > 2 }.map { it.uppercase() }.joinToString(", "))
}`
    },
    cheats: [
        { from: "py", src: "lambda x: x * x", kt: "{ x: Int -> x * x }", note: "" },
        { from: "c", src: "int (*f)(int) = square;", kt: "val f = ::square", note: "function reference" },
        { from: "py", src: "[f(x) for x in lst]", kt: "lst.map { f(it) }", note: "" },
        { from: "py", src: "[x for x in lst if c(x)]", kt: "lst.filter { c(it) }", note: "" },
        { from: "py", src: "list(map(int, lst))", kt: "lst.map { it.toInt() }", note: "" },
        { from: "py", src: "sorted(lst)", kt: "lst.sorted()", note: "" },
        { from: "py", src: "sorted(lst, reverse=True)", kt: "lst.sortedDescending()", note: "" },
        { from: "py", src: "sorted(lst, key=len)", kt: "lst.sortedBy { it.length }", note: "" },
        { from: "c", src: "qsort(a, n, sizeof(int), cmp)", kt: "a.sort()", note: "for an array or a MutableList" },
        { from: "py", src: "max(lst, key=len)", kt: "lst.maxBy { it.length }", note: "" },
        { from: "py", src: "any(c for x in lst)", kt: "lst.any { c }", note: "also all, none" },
        { from: "py", src: "sum(f(x) for x in lst)", kt: "lst.sumOf { f(it) }", note: "" },
        { from: "py", src: "\" \".join(f(x) for x in lst)", kt: "lst.joinToString(\" \") { f(it) }", note: "" },
        { from: "py", src: "next(x for x in lst if c)", kt: "lst.first { c }", note: "firstOrNull if there may be none" },
        { from: "py", src: "for x in lst: f(x)", kt: "lst.forEach { f(it) }", note: "a plain for loop is fine too" }
    ],
    keywords: "lambda anonymous function map filter sorted sortedBy key list comprehension any all sum max joinToString forEach it qsort pointer"
});
