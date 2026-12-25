// Wygenerowane przez PO_W/przyklady_strona_en.py – nie edytować ręcznie.
WYKLADY.push({
    id: "IIIb",
    title: "Useful Kotlin language tools II",
    examples: [
        { n: 1, section: "Data classes (data class)", slide: "Data class – basics", mode: "run", lesson: "data-classes",
          code: `data class Simple(
    val arg1: String,
    var arg2: Int
)

fun main() {
    val s1 = Simple("Hi", 29)
    val s2 = Simple("Hi", 29)

    println(s1)      // Simple(arg1=Hi, arg2=29)
    println(s1 == s2)  // true
}` },
        { n: 2, section: "Data classes (data class)", slide: "`equals()` – comparing values", mode: "run", lesson: "data-classes",
          code: `data class Person(val name: String, val age: Int)

fun main() {
    val p1 = Person("Alice", 30)
    val p2 = Person("Alice", 30)
    val p3 = p1

    println(p1 == p2)   // true  - the same values
    println(p1 === p2)  // false - different objects
    println(p1 === p3)  // true  - the same reference
}` },
        { n: 3, section: "Data classes (data class)", slide: "`copy()` – copying with modifications", mode: "run", lesson: "data-classes",
          code: `data class Person(val name: String, val age: Int)

fun main() {
    val alice = Person("Alice", 30)

    val olderAlice = alice.copy(age = 31)

    println(alice)       // Person(name=Alice, age=30)
    println(olderAlice)  // Person(name=Alice, age=31)
}` },
        { n: 4, section: "Data classes (data class)", slide: "Comparison with Java – Kotlin", mode: "decl", lesson: "data-classes",
          code: `data class Person(val name: String, val age: Int)

fun main() {
    // try the code from the slide here
}` },
        { n: 5, section: "Data classes (data class)", slide: "Data classes in collections", mode: "run", lesson: "data-classes",
          code: `data class Point(val x: Int, val y: Int)

fun main() {
    val points = setOf(
        Point(1, 2),
        Point(1, 2),  // Duplicate!
        Point(3, 4)
    )
    println(points.size)  // 2

    val map = mapOf(
        Point(0, 0) to "origin",
        Point(1, 0) to "right"
    )
    println(map[Point(0, 0)])  // "origin"
}` },
        { n: 6, section: "Data classes (data class)", slide: "Limitations of data classes", mode: "decl", lesson: "data-classes",
          code: `// Error - no parameters
// data class Empty()

// Error - a parameter without val/var
// data class Wrong(name: String)

// OK
data class Correct(val name: String)

fun main() {
    // try the code from the slide here
}` },
        { n: 7, section: "Destructuring declarations", slide: "Pair – returning two values", mode: "run", lesson: "data-classes",
          code: `fun compute(input: Int): Pair<Int, String> =
    if (input > 5)
        Pair(input * 2, "High")
    else
        Pair(input * 2, "Low")

fun main() {
    val result = compute(7)
    println(result.first)   // 14
    println(result.second)  // "High"
}` },
        { n: 8, section: "Destructuring declarations", slide: "Destructuring – unpacking values", mode: "run", lesson: "data-classes",
          code: `fun compute(input: Int): Pair<Int, String> =
    if (input > 5)
        Pair(input * 2, "High")
    else
        Pair(input * 2, "Low")

fun main() {
    val (value, description) = compute(7)
    println(value)        // 14
    println(description)  // "High"
}` },
        { n: 9, section: "Destructuring declarations", slide: "Triple – three values", mode: "run", lesson: "data-classes",
          code: `fun getDate(): Triple<Int, Int, Int> =
    Triple(2024, 10, 24)  // year, month, day

fun main() {
    val (year, month, day) = getDate()
    println("$year-$month-$day")  // "2024-10-24"
}` },
        { n: 10, section: "Destructuring declarations", slide: "Destructuring data classes", mode: "run", lesson: "data-classes",
          code: `data class Computation(
    val data: Int,
    val info: String
)

fun evaluate(input: Int) =
    if (input > 5)
        Computation(input * 2, "High")
    else
        Computation(input * 2, "Low")

fun main() {
    val (value, description) = evaluate(7)
    println("$value: $description")  // "14: High"
}` },
        { n: 11, section: "Destructuring declarations", slide: "Advantages of data classes over Pair/Triple", mode: "frag", lesson: "data-classes",
          code: `// Pair - unclear meaning
val result: Pair<Int, String> = compute(7)

// Data class - clear meaning
val result: Computation = evaluate(7)` },
        { n: 12, section: "Destructuring declarations", slide: "Order matters!", mode: "run", lesson: "data-classes",
          code: `data class Tuple(
    val i: Int,
    val d: Double,
    val s: String
)

fun main() {
    val tuple = Tuple(1, 3.14, "Mouse")

    val (i, d, s) = tuple
    println("$i, $d, $s")  // "1, 3.14, Mouse"

    val (number, decimal, text) = tuple
    println("$number, $decimal, $text")  // "1, 3.14, Mouse"
}` },
        { n: 13, section: "Destructuring declarations", slide: "Skipping values – the `_` sign", mode: "run", lesson: "data-classes",
          code: `data class Tuple(
    val i: Int,
    val d: Double,
    val s: String,
    val b: Boolean
)

fun main() {
    val tuple = Tuple(1, 3.14, "Mouse", false)

    // We are only interested in s
    val (_, _, animal) = tuple
    println(animal)  // "Mouse"

    // Trailing elements can also be left out
    val (num, dec) = tuple
    println("$num, $dec")  // "1, 3.14"
}` },
        { n: 14, section: "Destructuring declarations", slide: "Destructuring in `for` loops", mode: "run", lesson: "data-classes",
          code: `fun main() {
    val map = mapOf(1 to "one", 2 to "two")

    for ((key, value) in map) {
        println("$key = $value")
    }
    // 1 = one
    // 2 = two
}` },
        { n: 15, section: "Destructuring declarations", slide: "Destructuring with `withIndex()`", mode: "run", lesson: "data-classes",
          code: `fun main() {
    val list = listOf('a', 'b', 'c')

    for ((index, value) in list.withIndex()) {
        println("$index: $value")
    }
    // 0: a
    // 1: b
    // 2: c
}` },
        { n: 16, section: "Destructuring declarations", slide: "Destructuring in lambdas", mode: "run", lesson: "data-classes",
          code: `data class Person(val name: String, val age: Int)

fun main() {
    val people = listOf(
        Person("Alice", 30),
        Person("Bob", 25)
    )

    people.forEach { (name, age) ->
        println("$name is $age years old")
    }
    // Alice is 30 years old
    // Bob is 25 years old
}` },
        { n: 17, section: "Destructuring declarations", slide: "Limitations of destructuring", mode: "decl", lesson: "data-classes",
          code: `class MyClass {
    // Error! Destructuring only for local variables
    // val (a, b) = Pair(1, 2)
}

fun main() {
    // try the code from the slide here
}` },
        { n: 18, section: "Nullable types", slide: "Type inference and nullable types", mode: "run", lesson: "null-safety",
          code: `fun main() {
    val s1: String = "abc"
    val s2: String? = s1     // OK - non-null → nullable

    // val s3: String = s2   // Error! nullable → non-null

    val s4 = s2  // Type inference: String?
}` },
        { n: 19, section: "Nullable types", slide: "Checking for `null` explicitly", mode: "run", lesson: "null-safety",
          code: `fun main() {
    val s: String? = "abc"

    if (s != null) {
        println(s.length)  // OK - the compiler knows it is not null
    }
}` },
        { n: 20, section: "Nullable types", slide: "Nullable values in a Map", mode: "run", lesson: "null-safety",
          code: `fun main() {
    val map = mapOf(0 to "yes", 1 to "no")

    val first: String? = map[0]
    val second: String? = map[2]  // The key does not exist

    println(first)   // "yes"
    println(second)  // null
}` },
        { n: 21, section: "Nullable types", slide: "Comparison with Java", mode: "split", lesson: "null-safety",
          code: `// s = null  // Compilation error!
fun getLength(s: String): Int = s.length  // Safe!

fun main() {
    var s: String = "abc"
}` },
        { n: 22, section: "Nullable types", slide: "Java's `Optional` vs nullable types", mode: "wrap", lesson: "null-safety",
          code: `fun main() {
//sampleStart
val s: String? = "abc"
val empty: String? = null

val result = s ?: "default"
//sampleEnd
}` },
        { n: 23, section: "Nullable types", slide: "Platform types: three choices", mode: "frag", lesson: "null-safety",
          code: `// getName() from Java returned null
val name = person.name          // 1. type String! -- goes through
println(name.length)            //    NPE only here

val sure: String = person.name  // 2. “definitely not null”
                                //    NPE right here: getName(...) must not be null

val safe: String? = person.name // 3. “may be null”
println(safe?.length)           //    compiler requires ?. -- prints null` },
        { n: 24, section: "Nullable types", slide: "Check question: platform types", mode: "wrap", lesson: "null-safety",
          code: `fun main() {
//sampleStart
val home = System.getenv("APP_HOME")   // a Java method
println(home.length)
//sampleEnd
}` },
        { n: 25, section: "Safe calls and the Elvis operator", slide: "Problem: calling a method on a nullable", mode: "wrap", lesson: "null-safety",
          code: `fun main() {
//sampleStart
val s: String? = null
// s.length  // Compilation error!
//sampleEnd
}` },
        { n: 26, section: "Safe calls and the Elvis operator", slide: "The safe call operator (`?.`)", mode: "run", lesson: "null-safety",
          code: `fun String.echo() {
    println(uppercase())
    println(this)
    println(lowercase())
}

fun main() {
    val s1: String? = "Howdy!"
    s1?.echo()  // Calls echo()

    val s2: String? = null
    s2?.echo()  // Nothing happens - no exception!
}` },
        { n: 27, section: "Safe calls and the Elvis operator", slide: "Safe call – returning a value", mode: "run", lesson: "null-safety",
          code: `fun checkLength(s: String?, expected: Int?) {
    val length1 = if (s != null) s.length else null
    val length2 = s?.length  // The same, but shorter!

    println(length1 == expected)  // true
    println(length2 == expected)  // true
}

fun main() {
    checkLength("abc", 3)
    checkLength(null, null)
}` },
        { n: 28, section: "Safe calls and the Elvis operator", slide: "The Elvis operator (`?:`)", mode: "run", lesson: "null-safety",
          code: `fun main() {
    val s1: String? = "abc"
    println(s1 ?: "---")  // "abc"

    val s2: String? = null
    println(s2 ?: "---")  // "---"
}` },
        { n: 29, section: "Safe calls and the Elvis operator", slide: "Safe call + Elvis", mode: "run", lesson: "null-safety",
          code: `fun checkLength(s: String?, expected: Int) {
    val length = s?.length ?: 0
    println(length == expected)
}

fun main() {
    checkLength("abc", 3)  // true
    checkLength(null, 0)   // true
}` },
        { n: 30, section: "Safe calls and the Elvis operator", slide: "Chains of safe calls", mode: "run", lesson: "null-safety",
          code: `class Person(
    val name: String,
    var friend: Person? = null
)

fun main() {
    val alice = Person("Alice")
    println(alice.friend?.friend?.name)  // null

    val bob = Person("Bob")
    val charlie = Person("Charlie", bob)
    bob.friend = charlie
    println(bob.friend?.friend?.name)  // "Bob"
}` },
        { n: 31, section: "Safe calls and the Elvis operator", slide: "Elvis with return/throw", mode: "frag", lesson: "null-safety",
          code: `fun processUser(user: User?) {
    val name = user?.name ?: return
    // If user or name is null, the function ends

    println("Processing $name")
}

fun validateUser(user: User?) {
    val id = user?.id ?: throw IllegalArgumentException(
        "User ID required"
    )
    // If null, throws an exception
}` },
        { n: 32, section: "Safe calls and the Elvis operator", slide: "`?.let { }` – a block only for a non-null value", mode: "run", lesson: "null-safety",
          code: `fun sendEmailTo(email: String) { println("Sending to $email") }

fun main() {
    var email: String? = "jan@example.com"
    email?.let { sendEmailTo(it) }    // will be called

    email = null
    email?.let { sendEmailTo(it) }    // nothing happens
}` },
        { n: 33, section: "Safe calls and the Elvis operator", slide: "Check question: `?.` and `?:`", mode: "wrap", lesson: "null-safety",
          code: `fun main() {
//sampleStart
val s: String? = null
println(s?.length ?: -1)
println(s!!.length)
//sampleEnd
}` },
        { n: 34, section: "Not-null assertions (!!)", slide: "The not-null assertion (`!!`)", mode: "run", lesson: "null-safety",
          code: `fun main() {
    var x: String? = "abc"
    println(x!!)  // "abc"

    x = null
    // println(x!!)  // NullPointerException!
}` },
        { n: 35, section: "Not-null assertions (!!)", slide: "When to use !!", mode: "frag", lesson: "null-safety",
          code: `val s: String? = getStringFromJava()
val length = s!!.length  // Only if you are sure!` },
        { n: 36, section: "Not-null assertions (!!)", slide: "A better alternative: getValue()", mode: "run", lesson: "null-safety",
          code: `fun main() {
    val map = mapOf(1 to "one")

    // Bad - uses !!
    println(map[1]!!.uppercase())  // "ONE"

    // Good - uses getValue()
    println(map.getValue(1).uppercase())  // "ONE"

    // getValue throws NoSuchElementException with a better message
    // map[2]!!  // NullPointerException
    // map.getValue(2)  // NoSuchElementException: Key 2 is missing
}` },
        { n: 37, section: "Not-null assertions (!!)", slide: "`lateinit` – initializing later", mode: "frag", lesson: "null-safety",
          code: `class DatabaseTest {
    lateinit var db: Database        // no initial value, no ?

    @BeforeEach
    fun setup() { db = Database.connect() }

    @Test
    fun test() { db.query("...") }   // no ?. and no !!
}` },
        { n: 38, section: "Extensions for nullable types", slide: "Extension functions for nullable types", mode: "run", lesson: null,
          code: `fun String?.isNullOrEmpty(): Boolean =
    this == null || isEmpty()

fun main() {
    val s1: String? = null
    println(s1.isNullOrEmpty())  // true - no safe call!

    val s2 = ""
    println(s2.isNullOrEmpty())  // true
}` },
        { n: 39, section: "Extensions for nullable types", slide: "The standard library", mode: "run", lesson: null,
          code: `fun main() {
    val s1: String? = null
    println(s1.isNullOrEmpty())   // true
    println(s1.isNullOrBlank())   // true

    val s2 = ""
    println(s2.isNullOrEmpty())   // true
    println(s2.isNullOrBlank())   // true

    val s3: String = " \\t\\n"
    println(s3.isNullOrEmpty())   // false
    println(s3.isNullOrBlank())   // true
}` },
        { n: 40, section: "Extensions for nullable types", slide: "How it works", mode: "decl", lesson: null,
          code: `fun String?.isNullOrEmpty(): Boolean =
    this == null || isEmpty()

fun main() {
    // try the code from the slide here
}` },
        { n: 41, section: "Introduction to generics", slide: "A generic class", mode: "run", lesson: "generics",
          code: `data class Automobile(val brand: String)

class GenericHolder<T>(private val value: T) {
    fun getValue(): T = value
}

fun main() {
    val h1 = GenericHolder(Automobile("Ford"))
    val a: Automobile = h1.getValue()

    val h2 = GenericHolder(1)
    val i: Int = h2.getValue()

    val h3 = GenericHolder("Chartreuse")
    val s: String = h3.getValue()
}` },
        { n: 42, section: "Introduction to generics", slide: "Generic functions", mode: "run", lesson: "generics",
          code: `class Dog { fun bark() = "Ruff!" }

//sampleStart
fun <T> identity(arg: T): T = arg

fun main() {
    println(identity("Yellow"))  // String
    println(identity(1))         // Int

    val d: Dog = identity(Dog())
}
//sampleEnd` },
        { n: 43, section: "Introduction to generics", slide: "Generic extension functions", mode: "run", lesson: "generics",
          code: `fun <T> List<T>.first(): T {
    if (isEmpty())
        throw NoSuchElementException("Empty list")
    return this[0]
}

fun <T> List<T>.firstOrNull(): T? =
    if (isEmpty()) null else this[0]

fun main() {
    println(listOf(1, 2, 3).first())       // 1
    println(emptyList<Int>().firstOrNull()) // null
}` },
        { n: 44, section: "Introduction to generics", slide: "`Any` – a universal type?", mode: "run", lesson: "generics",
          code: `class AnyHolder(private val value: Any) {
    fun getValue(): Any = value
}

class Dog { fun bark() = "Ruff!" }

fun main() {
    val holder = AnyHolder(Dog())
    val any = holder.getValue()
    // any.bark()  // Error - any has type Any!
}` },
        { n: 45, section: "Introduction to generics", slide: "Generics preserve the type (for the compiler)", mode: "run", lesson: "generics",
          code: `class Dog { fun bark() = "Ruff!" }

//sampleStart
class GenericHolder<T>(private val value: T) {
    fun getValue(): T = value
}

fun main() {
    val holder = GenericHolder(Dog())
    val dog = holder.getValue()
    println(dog.bark())  // "Ruff!" - it works!
}
//sampleEnd` },
        { n: 46, section: "Introduction to generics", slide: "Type constraints (upper bound)", mode: "split", lesson: "generics",
          code: `fun <T : Comparable<T>> maxOf3(a: T, b: T, c: T): T {
    var m = a
    if (b > m) m = b                 // > works because T is Comparable
    if (c > m) m = c
    return m
}

fun main() {
    println(maxOf3(3, 7, 5))             // 7
    println(maxOf3("cat", "mouse", "dog")) // mouse
    // maxOf3(Dog(), Dog(), Dog())       // error: Dog is not Comparable
}` },
        { n: 47, section: "Introduction to generics", slide: "Type erasure and `reified`", mode: "frag", lesson: "generics",
          code: `fun <T> isA(value: Any) = value is T        // error: T is erased

inline fun <reified T> isA2(value: Any) = value is T   // OK

println(isA2<String>("abc"))   // true
println(isA2<Int>("abc"))      // false` },
        { n: 48, section: "Extension properties", slide: "Extension properties – definition", mode: "run", lesson: null,
          code: `val String.indices: IntRange
    get() = 0 until length

fun main() {
    println("abc".indices)  // 0..2
}` },
        { n: 49, section: "Extension properties", slide: "A generic extension property", mode: "run", lesson: null,
          code: `val <T> List<T>.firstOrNull: T?
    get() = if (isEmpty()) null else this[0]

fun main() {
    println(listOf(1, 2, 3).firstOrNull)  // 1
    println(emptyList<String>().firstOrNull)  // null
}` },
        { n: 50, section: "Extension properties", slide: "Example – indices", mode: "run", lesson: null,
          code: `val String.indices: IntRange
    get() = 0 until length

// Alternatively, as a function:
fun String.indices() = 0 until length

fun main() {
    println("abc".indices)    // Property
    println("abc".indices())  // Function
}` },
        { n: 51, section: "break and continue", slide: "Labels", mode: "wrap", lesson: "while",
          code: `fun main() {
//sampleStart
outer@ for (c in 'a'..'e') {
    for (i in 1..9) {
        if (i == 5) continue@outer
        if ("$c$i" == "c3") break@outer
        println("$c$i")
    }
}
//sampleEnd
}` },
        { n: 52, section: "break and continue", slide: "Better alternatives", mode: "wrap", lesson: "while",
          code: `fun main() {
//sampleStart
// Instead of break and continue:
for (c in 'a'..'c') {
    for (i in 1..4) {
        val value = "$c$i"
        if (value < "c3") {
            println(value)
        }
    }
}
//sampleEnd
}` },
        { n: 53, section: "Going further", slide: "`break` – leaving a loop", mode: "run", lesson: null,
          code: `fun main() {
    val nums = mutableListOf(0)
    for (i in 4 until 100 step 4) {
        if (i == 8) continue  // Skip 8
        if (i == 40) break    // Stop at 40
        nums.add(i)
    }
    println(nums)  // [0, 4, 12, 16, 20, 24, 28, 32, 36]
}` },
        { n: 54, section: "Going further", slide: "`continue` – skipping an iteration", mode: "run", lesson: null,
          code: `fun main() {
    for (i in 1..10) {
        if (i % 2 == 0) continue  // Skip even numbers
        println(i)
    }
}
// Output: 1, 3, 5, 7, 9` },
        { n: 55, section: "Going further", slide: "`break` and `continue`: comparison with Java", mode: "frag", lesson: null,
          code: `readData@ while (...) {
    for (...) {
        if (n < 0)
            break@readData
    }
}` }
    ]
});
