LESSONS.push({
    id: "maps-sets",
    title: "Maps and sets",
    labs: "lab 4, lab 6",
    atom: ["Maps", "Sets"],
    intro: "A map is the equivalent of a Python dictionary (`dict`), and a set is the equivalent of `set`. C has neither in its standard library. As with lists, there are read-only versions (`mapOf`, `setOf`) and mutable ones (`mutableMapOf`, `mutableSetOf`).",
    c: `#include <stdio.h>

/* C has no maps; for characters an array of counters is enough */
int main(void) {
    const char *word = "banana";
    int counts[256] = {0};
    for (const char *p = word; *p; p++) counts[(unsigned char) *p]++;
    for (int c = 0; c < 256; c++)
        if (counts[c] > 0) printf("%c=%d ", c, counts[c]);
    printf("\\n");
    return 0;
}`,
    py: `ages = {"Ada": 36, "Alan": 41}
ages["Grace"] = 85
print(ages["Ada"])
print(ages.get("Linus"))
print(ages.get("Linus", 0))
print("Alan" in ages)
for name, age in ages.items():
    print(f"{name}: {age}")
counts = {}
for c in "banana":
    counts[c] = counts.get(c, 0) + 1
print(counts)
print(set("mississippi"))
print({1, 2, 3} & {2, 3, 4})`,
    kt: `// Maps/Maps.kt

fun main() {
    val ages = mutableMapOf("Ada" to 36, "Alan" to 41)
    ages["Grace"] = 85
    println(ages["Ada"])
    println(ages["Linus"])                 // no such key: null
    println(ages.getOrDefault("Linus", 0))
    println("Alan" in ages)
    for ((name, age) in ages) println("$name: $age")

    val counts = mutableMapOf<Char, Int>()
    for (c in "banana") counts[c] = (counts[c] ?: 0) + 1
    println(counts)

    println("mississippi".toSet())
    println(setOf(1, 2, 3) intersect setOf(2, 3, 4))
}
/* Output:
36
null
0
true
Ada: 36
Alan: 41
Grace: 85
{b=1, a=3, n=2}
[m, i, s, p]
[2, 3]
*/`,
    changes: [
        "You create a map from `key to value` pairs: `mapOf(\"a\" to 1, \"b\" to 2)`.",
        "`m[k]` returns the value, or `null` when the key is missing. That is why its type is `Int?` and why it is often combined with `?:`.",
        "The loop `for ((k, v) in m)` unpacks pairs like `items()` in Python.",
        "Sets: `setOf`, `mutableSetOf`, `toSet()`. Operations: `union`, `intersect`, `subtract` and `in`.",
        "The default maps and sets preserve insertion order."
    ],
    traps: [
        { from: "py", text: "A missing key does not throw a `KeyError`; `m[k]` returns `null`. The result has a type with `?`, so `m[k] + 1` does not compile: write `(m[k] ?: 0) + 1`." },
        { from: "py", text: "There are no `{}` literals for maps and sets. An empty map needs types: `mutableMapOf<String, Int>()`." },
        { from: "py", text: "A map prints as `{a=1, b=2}`, not `{'a': 1, 'b': 2}`." }
    ],
    exercise: {
        task: "Count how many times each word occurs in the text and print the map.",
        expected: "{cat=3, dog=2, mouse=1}",
        starter: `fun main() {
    val text = "cat dog cat mouse cat dog"
    // count the occurrences of words
}`,
        solution: `fun main() {
    val text = "cat dog cat mouse cat dog"
    val counts = mutableMapOf<String, Int>()
    for (w in text.split(" ")) {
        counts[w] = (counts[w] ?: 0) + 1
    }
    println(counts)
}`
    },
    cheats: [
        { from: "py", src: "d = {\"a\": 1, \"b\": 2}", kt: "val m = mutableMapOf(\"a\" to 1, \"b\" to 2)", note: "mapOf if it does not change" },
        { from: "py", src: "d = {}", kt: "val m = mutableMapOf<String, Int>()", note: "" },
        { from: "py", src: "d[k] = v", kt: "m[k] = v", note: "" },
        { from: "py", src: "d[k]", kt: "m[k]  // Int?", note: "null instead of KeyError" },
        { from: "py", src: "d.get(k, 0)", kt: "m.getOrDefault(k, 0)", note: "or m[k] ?: 0" },
        { from: "py", src: "k in d", kt: "k in m", note: "" },
        { from: "py", src: "for k, v in d.items():", kt: "for ((k, v) in m)", note: "" },
        { from: "py", src: "d.keys() / d.values()", kt: "m.keys / m.values", note: "" },
        { from: "py", src: "del d[k]", kt: "m.remove(k)", note: "" },
        { from: "py", src: "len(d)", kt: "m.size", note: "" },
        { from: "py", src: "s = {1, 2}", kt: "val s = mutableSetOf(1, 2)", note: "" },
        { from: "py", src: "set(lst)", kt: "lst.toSet()", note: "" },
        { from: "py", src: "a & b / a | b / a - b", kt: "a intersect b / a union b / a subtract b", note: "" },
        { from: "py", src: "Counter(lst)", kt: "lst.groupingBy { it }.eachCount()", note: "" }
    ],
    keywords: "map dictionary dict key value set to getOrDefault get items keys values counter counting"
});
