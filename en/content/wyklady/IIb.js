// Wygenerowane przez PO_W/przyklady_strona_en.py – nie edytować ręcznie.
WYKLADY.push({
    id: "IIb",
    title: "Introduction to objects II",
    examples: [
        { n: 1, section: "Property accessors", slide: "Automatic accessors", mode: "run", lesson: "visibility",
          code: `class Person {
    var name: String = ""  // Automatic getter and setter
    val age: Int = 0       // Automatic getter
}

fun main() {
    val person = Person()
    person.name = "Anna"  // Calls the setter
    println(person.name)  // Calls the getter
}` },
        { n: 2, section: "Property accessors", slide: "Custom accessors", mode: "decl", lesson: "visibility",
          code: `class Rectangle {
    var width: Int = 0
    var height: Int = 0

    val area: Int
        get() = width * height

    var perimeter: Int
        get() = 2 * (width + height)
        set(value) {
            // Logic can be added here
            val avg = value / 4
            width = avg
            height = avg
        }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 3, section: "Property accessors", slide: "Computed properties", mode: "frag", lesson: "visibility",
          code: `class Cage(private val maxCapacity: Int) {
    private val hamsters = mutableListOf<Hamster>()

    val capacity: Int
        get() = maxCapacity - hamsters.size

    val isFull: Boolean
        get() = hamsters.size == maxCapacity

    fun put(hamster: Hamster) {
        if (!isFull) {
            hamsters += hamster
        }
    }
}

fun main() {
    val cage = Cage(2)
    println(cage.capacity)  // 2
    println(cage.isFull)    // false
}` },
        { n: 4, section: "Property accessors", slide: "The backing field", mode: "run", lesson: "visibility",
          code: `class Person {
    var name: String = ""
        get() = field.uppercase()
        set(value) {
            field = value.trim()
        }
}

fun main() {
    val p = Person()
    p.name = "  anna  "
    println(p.name)  // ANNA
}` },
        { n: 5, section: "Property accessors", slide: "Accessor visibility: `private set`", mode: "run", lesson: "visibility",
          code: `class Counter {
    var count = 0
        private set           // written only inside the class

    fun increment() { count++ }
}

fun main() {
    val c = Counter()
    c.increment()
    println(c.count)          // 1
    // c.count = 10           // compilation error
}` },
        { n: 6, section: "Testing", slide: "Testing without a framework", mode: "frag", lesson: "testing",
          code: `fun test(name: String, expected: Any?, actual: Any?) {
    val status = if (expected == actual) "OK   " else "ERROR"
    println("$status $name: expected $expected, got $actual")
}

fun main() {
    test("2 + 3", 5, Calculator().add(2, 3))
    test("3 - 2", 1, Calculator().subtract(3, 2))
}
/* Output:
OK    2 + 3: expected 5, got 5
OK    3 - 2: expected 1, got 1
*/` },
        { n: 7, section: "Exceptions", slide: "An example of an exception", mode: "run", lesson: "exceptions",
          code: `fun main() {
    val i = "$1.9".toDouble()  // ERROR!
}` },
        { n: 8, section: "Exceptions", slide: "Throwing exceptions", mode: "frag", lesson: "exceptions",
          code: `fun quadraticZeroes(
    a: Double,
    b: Double,
    c: Double
): Roots {
    if (a == 0.0)
        throw IllegalArgumentException("a is zero")

    val underRadical = b * b - 4 * a * c
    if (underRadical < 0)
        throw IllegalArgumentException(
            "Negative underRadical: $underRadical")

    // ... calculations ...
}` },
        { n: 9, section: "Exceptions", slide: "Handling exceptions – try/catch", mode: "run", lesson: "exceptions",
          code: `fun main() {
    try {
        val result = "$1.9".toDouble()
        println(result)
    } catch (e: NumberFormatException) {
        println("Conversion error: \${e.message}")
    }
}
// Output: Conversion error: For input string: "$1.9"` },
        { n: 10, section: "Exceptions", slide: "Multiple catch blocks", mode: "run", lesson: "exceptions",
          code: `fun main() {
    try {
        // Risky code
        val number = readLine()!!.toInt()
        val result = 100 / number
        println("Result: $result")
    } catch (e: NumberFormatException) {
        println("That is not a number")
    } catch (e: ArithmeticException) {
        println("Division by zero!")
    } catch (e: Exception) {
        println("Other error: \${e.message}")
    }
}` },
        { n: 11, section: "Exceptions", slide: "The finally block", mode: "run", lesson: "exceptions",
          code: `fun main() {
    try {
        // Risky code
        val result = 10 / 0
    } catch (e: ArithmeticException) {
        println("Error: \${e.message}")
    } finally {
        println("Cleaning up resources")
    }
}
/* Output:
Error: / by zero
Cleaning up resources
*/` },
        { n: 12, section: "Exceptions", slide: "A custom exception class", mode: "run", lesson: "exceptions",
          code: `class ZeroDenominatorException(message: String) : ArithmeticException(message)

class Fraction(num: Long, den: Long) {
    init {
        if (den == 0L) throw ZeroDenominatorException("The denominator cannot be zero")
    }
}

fun main() {
    try {
        Fraction(1, 0)
    } catch (e: ZeroDenominatorException) {
        println("Error: \${e.message}")
    }
}` },
        { n: 13, section: "Exceptions", slide: "Documenting exceptions: KDoc", mode: "frag", lesson: "exceptions",
          code: `/**
 * Divides this fraction by [other].
 *
 * @param other the divisor
 * @return a new fraction -- the result of the division
 * @throws ZeroDenominatorException if [other] is zero
 */
fun div(other: Fraction): Fraction { /* ... */ }` },
        { n: 14, section: "Lists", slide: "Creating lists", mode: "run", lesson: "lists",
          code: `fun main() {
    val ints = listOf(99, 3, 5, 7, 11, 13)
    println(ints)  // [99, 3, 5, 7, 11, 13]

    val strings = listOf("a", "b", "c")
    println(strings)  // [a, b, c]

    val mixed = listOf(1, "two", 3.0)
    println(mixed)  // [1, two, 3.0]
}` },
        { n: 15, section: "Lists", slide: "Indexing lists", mode: "run", lesson: "lists",
          code: `fun main() {
    val ints = listOf(99, 3, 5, 7, 11, 13)

    println(ints[0])   // 99
    println(ints[4])   // 11
    println(ints[5])   // 13
    // println(ints[6])  // IndexOutOfBoundsException
}` },
        { n: 16, section: "Lists", slide: "Iterating over a list", mode: "run", lesson: "lists",
          code: `fun main() {
    val ints = listOf(99, 3, 5, 7, 11, 13)

    var result = ""
    for (i in ints) {
        result += "$i "
    }
    println(result)  // 99 3 5 7 11 13
}` },
        { n: 17, section: "Lists", slide: "Operations on lists", mode: "run", lesson: "lists",
          code: `fun main() {
    val lst = listOf(19.2, 88.3, 22.1)

    println(lst.reversed())  // [22.1, 88.3, 19.2]
    println(lst.sorted())    // [19.2, 22.1, 88.3]
    println(lst.sum())       // 129.6
    println(lst.size)        // 3
    println(lst.first())     // 19.2
    println(lst.last())      // 22.1
}` },
        { n: 18, section: "Lists", slide: "MutableList – mutable lists", mode: "run", lesson: "lists",
          code: `fun main() {
    val mutable = mutableListOf(1, 2, 3)
    println(mutable)  // [1, 2, 3]

    mutable.add(4)
    mutable += 5
    println(mutable)  // [1, 2, 3, 4, 5]

    mutable.remove(2)
    mutable -= 3
    println(mutable)  // [1, 4, 5]
}` },
        { n: 19, section: "Lists", slide: "Read-only ≠ immutable", mode: "wrap", lesson: "lists",
          code: `fun main() {
//sampleStart
val mutable = mutableListOf(1, 2, 3)
val readOnly: List<Int> = mutable   // the same object!

mutable.add(4)
println(readOnly)                   // [1, 2, 3, 4]
//sampleEnd
}` },
        { n: 20, section: "Lists", slide: "Kotlin collections vs Java collections", mode: "wrap", lesson: "lists",
          code: `fun main() {
//sampleStart
println(mutableListOf(1, 2).javaClass)  // class java.util.ArrayList
//sampleEnd
}` },
        { n: 21, section: "Lists", slide: "Check question: lists", mode: "wrap", lesson: "lists",
          code: `fun main() {
//sampleStart
val a = mutableListOf(1, 2)
val b: List<Int> = a
a.add(3)
println(b.size)
//sampleEnd
}` },
        { n: 22, section: "Variable argument lists", slide: "Defining a function with vararg", mode: "run", lesson: null,
          code: `fun sum(vararg numbers: Int): Int {
    var total = 0
    for (n in numbers) {
        total += n
    }
    return total
}

fun main() {
    println(sum(1, 2, 3))        // 6
    println(sum(1, 2, 3, 4, 5))  // 15
    println(sum())               // 0
}` },
        { n: 23, section: "Variable argument lists", slide: "vararg with other parameters", mode: "run", lesson: null,
          code: `fun varargs(s: String, vararg ints: Int) {
    for (i in ints) {
        print("$i ")
    }
    println(s)
}

fun main() {
    varargs("primes", 5, 7, 11, 13, 17, 19, 23)
    // 5 7 11 13 17 19 23 primes
}` },
        { n: 24, section: "Variable argument lists", slide: "The spread operator `*`", mode: "run", lesson: null,
          code: `fun varargs(s: String, vararg ints: Int) {
    for (i in ints) {
        print("$i ")
    }
    println(s)
}

//sampleStart
fun main() {
    val array = intArrayOf(4, 5, 6)

    varargs("x", 1, 2, 3, *array, 7)
    // 1 2 3 4 5 6 7 x

    val list = listOf(9, 10, 11)
    varargs("y", *list.toIntArray())
    // 9 10 11 y
}
//sampleEnd` },
        { n: 25, section: "Sets", slide: "Creating sets", mode: "run", lesson: "maps-sets",
          code: `fun main() {
    val set = setOf(1, 2, 3, 2, 1)
    println(set)  // [1, 2, 3]

    val colors = setOf("Red", "Green", "Blue")
    println(colors)  // [Red, Green, Blue]

    println(set.size)  // 3
}` },
        { n: 26, section: "Sets", slide: "Checking membership", mode: "run", lesson: "maps-sets",
          code: `fun main() {
    val set = setOf(1, 2, 3)

    println(1 in set)         // true
    println(4 in set)         // false
    println(set.contains(2))  // true
}` },
        { n: 27, section: "Sets", slide: "Operations on sets", mode: "run", lesson: "maps-sets",
          code: `fun main() {
    val set1 = setOf(1, 2, 3, 4)
    val set2 = setOf(3, 4, 5, 6)

    println(set1 union set2)      // [1, 2, 3, 4, 5, 6]
    println(set1 intersect set2)  // [3, 4]
    println(set1 subtract set2)   // [1, 2]
    println(set1 - set2)          // [1, 2] (difference)
}` },
        { n: 28, section: "Sets", slide: "Converting List → Set", mode: "run", lesson: "maps-sets",
          code: `fun main() {
    val list = listOf(3, 3, 2, 1, 2)

    val set = list.toSet()
    println(set)  // [3, 2, 1]

    val distinct = list.distinct()
    println(distinct)  // [3, 2, 1]

    val charSet = "abbcc".toSet()
    println(charSet)  // [a, b, c]
}` },
        { n: 29, section: "Sets", slide: "MutableSet", mode: "run", lesson: "maps-sets",
          code: `fun main() {
    val mutableSet = mutableSetOf<Int>()

    mutableSet += 42
    mutableSet += 42  // Duplicate - will not be added
    println(mutableSet)  // [42]

    mutableSet -= 42
    println(mutableSet)  // []
}` },
        { n: 30, section: "Maps", slide: "Creating maps", mode: "run", lesson: "maps-sets",
          code: `fun main() {
    val ascii = mapOf(
        "A" to 65,
        "B" to 66,
        "C" to 67,
        "I" to 73,
        "J" to 74
    )

    println(ascii)
    // {A=65, B=66, C=67, I=73, J=74}
}` },
        { n: 31, section: "Maps", slide: "Accessing values", mode: "run", lesson: "maps-sets",
          code: `fun main() {
    val ascii = mapOf(
        "A" to 65,
        "B" to 66,
        "C" to 67
    )

    println(ascii["A"])  // 65
    println(ascii["B"])  // 66
    println(ascii["Z"])  // null

    println(ascii.get("A"))  // 65
}` },
        { n: 32, section: "Maps", slide: "getValue and getOrDefault", mode: "run", lesson: "maps-sets",
          code: `fun main() {
    val map = mapOf("a" to "attempt")

    println(map["b"])  // null

    // map.getValue("b")  // NoSuchElementException

    println(map.getOrDefault("a", "??"))  // attempt
    println(map.getOrDefault("b", "??"))  // ??
}` },
        { n: 33, section: "Maps", slide: "Objects as values", mode: "run", lesson: "maps-sets",
          code: `class Contact(
    val name: String,
    val phone: String
) {
    override fun toString() =
        "Contact('$name', '$phone')"
}

fun main() {
    val miffy = Contact("Miffy", "1-234-567890")
    val cleo = Contact("Cleo", "098-765-4321")

    val contacts = mapOf(
        miffy.phone to miffy,
        cleo.phone to cleo
    )

    println(contacts["1-234-567890"])  // Contact('Miffy', ...)
    println(contacts["1-111-111111"])  // null
}` },
        { n: 34, section: "Maps", slide: "MutableMap", mode: "run", lesson: "maps-sets",
          code: `fun main() {
    val mutableMap = mutableMapOf<String, Int>()

    mutableMap["one"] = 1
    mutableMap["two"] = 2
    mutableMap += "three" to 3
    println(mutableMap)
    // {one=1, two=2, three=3}

    mutableMap -= "two"
    println(mutableMap)  // {one=1, three=3}
}` },
        { n: 35, section: "Maps", slide: "Iterating over a map", mode: "run", lesson: "maps-sets",
          code: `fun main() {
    val map = mapOf(
        "A" to 65,
        "B" to 66,
        "C" to 67
    )

    for ((key, value) in map) {
        println("$key -> $value")
    }
    // A -> 65
    // B -> 66
    // C -> 67
}` },
        { n: 36, section: "Nullable types – basics", slide: "Non-null types", mode: "run", lesson: "null-safety",
          code: `fun main() {
    val s1: String = "abc"
    // val s2: String = null  // Compilation error!

    println(s1.length)  // OK - s1 is definitely not null
}` },
        { n: 37, section: "Nullable types – basics", slide: "Nullable types: the `?` sign", mode: "run", lesson: "null-safety",
          code: `fun main() {
    val s1: String? = null     // OK
    val s2: String? = "abc"    // OK - a nullable can hold a value

    // We can't call a method on a nullable!
    // s1.length  // Compilation error
}` },
        { n: 38, section: "Nullable types – basics", slide: "Where do `null` values come from?", mode: "split", lesson: "null-safety",
          code: `class Group(private val grades: List<Int>) {
    val average: Double?               // no grades → null
        get() = if (grades.isEmpty()) null else grades.average()
}

fun main() {
    val ascii = mapOf("A" to 65, "B" to 66)
    val code: Int? = ascii["Z"]           // no such key → null
}` },
        { n: 39, section: "Nullable types – basics", slide: "Check question: nullable types", mode: "wrap", lesson: "null-safety",
          code: `fun main() {
//sampleStart
val m = mapOf("a" to 1)
val v = m["b"]
//sampleEnd
}` }
    ]
});
