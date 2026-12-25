LESSONS.push({
    id: "lists",
    title: "Lists and arrays",
    labs: "lab 3, lab 4",
    atom: ["Lists"],
    intro: "Kotlin distinguishes a read-only list (`listOf`) from a mutable list (`mutableListOf`). A mutable list corresponds to a Python list, and fixed-size arrays (`IntArray`, `Array`) correspond to C arrays, but with bounds checking.",
    c: `#include <stdio.h>

int main(void) {
    int primes[] = {2, 3, 5, 7};
    int n = sizeof(primes) / sizeof(primes[0]);
    printf("%d %d %d\\n", primes[0], n, primes[n - 1]);

    int squares[5];
    for (int i = 0; i < 5; i++) squares[i] = i * i;
    for (int i = 0; i < 5; i++) printf("%d ", squares[i]);
    printf("\\n");

    int sum = 0;
    for (int i = 0; i < n; i++) sum += primes[i];
    printf("%d\\n", sum);
    /* primes[10]: undefined behavior, no error */
    return 0;
}`,
    py: `primes = [2, 3, 5, 7]
print(primes)
print(primes[0], len(primes), primes[-1])

names = ["Ada", "Linus"]
names.append("Grace")
names[0] = "Alan"
del names[1]
print(names)
for i, p in enumerate(primes):
    print(f"{i}:{p}", end=" ")
print()
squares = [i * i for i in range(5)]
print(squares)
print(sum(primes))
print(primes[1:3])`,
    kt: `// Lists/Lists.kt

fun main() {
    val primes = listOf(2, 3, 5, 7)
    println(primes)
    println("\${primes[0]} \${primes.size} \${primes.last()}")
    // primes.add(11)   // error: List is read-only

    val names = mutableListOf("Ada", "Linus")
    names.add("Grace")
    names[0] = "Alan"
    names.removeAt(1)
    println(names)
    for ((i, p) in primes.withIndex()) print("$i:$p ")
    println()
    val squares = IntArray(5) { it * it }   // it = index
    println(squares.joinToString())
    println(primes.sum())
    println(primes.subList(1, 3))
}
/* Output:
[2, 3, 5, 7]
2 4 7
[Alan, Grace]
0:2 1:3 2:5 3:7
0, 1, 4, 9, 16
17
[3, 5]
*/`,
    changes: [
        "`listOf(...)` creates a read-only list, `mutableListOf(...)` a list you can add to and remove from.",
        "The size is `size`, the last element is `last()`, the range of indices is `indices`.",
        "`withIndex()` gives the index together with the element, like `enumerate` in Python.",
        "`IntArray(n)`, `DoubleArray(n)`, `Array<String>(n) { ... }` are fixed-size arrays. Going out of bounds throws an exception instead of corrupting memory.",
        "Lists have many ready-made methods: `sum()`, `max()`, `sorted()`, `contains()`, `indexOf()`, `reversed()`."
    ],
    traps: [
        { from: "py", text: "A list from `listOf` is read-only: it has no `add`. If you want to change it, use `mutableListOf`." },
        { from: "py", text: "There are no negative indices or slices: instead of `lst[-1]` write `lst.last()`, instead of `lst[1:3]` write `lst.subList(1, 3)`." },
        { from: "c", text: "`println(array)` prints something like `[I@1b6d3586`, not the contents. Use `array.joinToString()` or `array.contentToString()`. Lists print correctly." },
        { from: "c", text: "`val` on a list means that you cannot change the reference, but you can still modify the contents of a `mutableListOf`." }
    ],
    exercise: {
        task: "For a list of temperatures, print the highest temperature and, on the second line, the average.",
        expected: "21\n14.6",
        starter: `fun main() {
    val temps = listOf(12, 18, 7, 21, 15)
    // print the maximum and the average
}`,
        solution: `fun main() {
    val temps = listOf(12, 18, 7, 21, 15)
    println(temps.max())
    println(temps.average())
}`
    },
    cheats: [
        { from: "py", src: "lst = [1, 2, 3]", kt: "val lst = mutableListOf(1, 2, 3)", note: "listOf if it does not change" },
        { from: "py", src: "lst = []", kt: "val lst = mutableListOf<Int>()", note: "the element type must be given" },
        { from: "c", src: "int a[] = {1, 2, 3};", kt: "val a = intArrayOf(1, 2, 3)", note: "" },
        { from: "c", src: "int a[n];  /* zeros */", kt: "val a = IntArray(n)", note: "" },
        { from: "c", src: "sizeof(a) / sizeof(a[0])", kt: "a.size", note: "" },
        { from: "py", src: "len(lst)", kt: "lst.size", note: "" },
        { from: "py", src: "lst.append(x)", kt: "lst.add(x)", note: "" },
        { from: "py", src: "lst.insert(i, x)", kt: "lst.add(i, x)", note: "" },
        { from: "py", src: "del lst[i]", kt: "lst.removeAt(i)", note: "" },
        { from: "py", src: "lst.remove(x)", kt: "lst.remove(x)", note: "" },
        { from: "py", src: "lst[-1]", kt: "lst.last()", note: "" },
        { from: "py", src: "lst[1:3]", kt: "lst.subList(1, 3)", note: "" },
        { from: "py", src: "for i, x in enumerate(lst):", kt: "for ((i, x) in lst.withIndex())", note: "" },
        { from: "py", src: "range(len(lst))", kt: "lst.indices", note: "" },
        { from: "py", src: "sum(lst) / max(lst)", kt: "lst.sum() / lst.max()", note: "" },
        { from: "py", src: "[i * i for i in range(5)]", kt: "List(5) { it * it }", note: "" },
        { from: "c", src: "printf in a loop over an array", kt: "println(a.joinToString())", note: "" }
    ],
    keywords: "list array listOf mutableListOf append add size len index indices enumerate withIndex slice sum max"
});
