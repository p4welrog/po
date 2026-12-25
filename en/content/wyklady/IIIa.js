// Wygenerowane przez PO_W/przyklady_strona_en.py – nie edytować ręcznie.
WYKLADY.push({
    id: "IIIa",
    title: "Useful Kotlin language tools I",
    examples: [
        { n: 1, section: "Extension functions", slide: "Extension functions – definition", mode: "frag", lesson: "operators",
          code: `fun ReceiverType.extensionFunction() {
    // function body
}` },
        { n: 2, section: "Extension functions", slide: "Basic example", mode: "run", lesson: "operators",
          code: `fun String.singleQuote() = "'$this'"
fun String.doubleQuote() = "\\"$this\\""

fun main() {
    println("Hi".singleQuote())   // 'Hi'
    println("Hi".doubleQuote())   // "Hi"
}` },
        { n: 3, section: "Extension functions", slide: "Importing extension functions", mode: "frag", lesson: "operators",
          code: `package extensionfunctions

fun String.singleQuote() = "'$this'"
fun String.doubleQuote() = "\\"$this\\""` },
        { n: 4, section: "Extension functions", slide: "Importing extension functions", mode: "frag", lesson: "operators",
          code: `package other
import extensionfunctions.doubleQuote
import extensionfunctions.singleQuote

fun main() {
    "Single".singleQuote()  // 'Single'
    "Double".doubleQuote()  // "Double"
}` },
        { n: 5, section: "Extension functions", slide: "Comparison with Java – cont.", mode: "split", lesson: "operators",
          code: `fun String.singleQuote() = "'$this'"

fun String.doubleQuote() = "\\"$this\\""

fun main() {
    // Usage
    val result = "Hi".singleQuote()
}` },
        { n: 6, section: "Extension functions", slide: "Top-level functions seen from Java", mode: "frag", lesson: "operators",
          code: `@file:JvmName("StringFunctions")   // optional: a custom class name
package strings

fun joinToString(items: List<String>) = items.joinToString(", ")
fun String.singleQuote() = "'$this'"` },
        { n: 7, section: "Extension functions", slide: "Extension functions vs class methods", mode: "run", lesson: "operators",
          code: `class My {
    fun foo() = 0
}

fun My.foo() = 1        // Will never be called!
fun My.foo(i: Int) = i + 2  // OK - different signature

fun main() {
    println(My().foo())    // 0 -- calls the class method
    println(My().foo(1))   // 3 -- calls the extension function
}` },
        { n: 8, section: "Extension functions", slide: "Check question: extensions", mode: "split", lesson: "operators",
          code: `class A { fun f() = "member" }

fun A.f() = "ext"

fun main() {
    println(A().f())
}` },
        { n: 9, section: "Named and default arguments", slide: "Named arguments – basics", mode: "run", lesson: "functions",
          code: `fun color(red: Int, green: Int, blue: Int) =
    "($red, $green, $blue)"

fun main() {
    // Positional arguments
    color(1, 2, 3)

    // Named arguments
    color(
        red = 76,
        green = 89,
        blue = 0
    )  // "(76, 89, 0)"
}` },
        { n: 10, section: "Named and default arguments", slide: "Changing the order of arguments", mode: "run", lesson: "functions",
          code: `fun color(red: Int, green: Int, blue: Int) =
    "($red, $green, $blue)"

//sampleStart
fun main() {
    color(
        blue = 0,
        red = 99,
        green = 52
    )  // "(99, 52, 0)"
}
//sampleEnd` },
        { n: 11, section: "Named and default arguments", slide: "Default arguments", mode: "run", lesson: "functions",
          code: `fun color(
    red: Int = 0,
    green: Int = 0,
    blue: Int = 0
) = "($red, $green, $blue)"

fun main() {
    println(color(139))              // "(139, 0, 0)"
    color(blue = 139)       // "(0, 0, 139)"
    println(color(255, 165))         // "(255, 165, 0)"
    color(red = 128, blue = 128) // "(128, 0, 128)"
}` },
        { n: 12, section: "Named and default arguments", slide: "Trailing comma", mode: "decl", lesson: "functions",
          code: `fun color(
    red: Int = 0,
    green: Int = 0,
    blue: Int = 0,  // <- trailing comma
) = "($red, $green, $blue)"

fun main() {
    // try the code from the slide here
}` },
        { n: 13, section: "Named and default arguments", slide: "Named and default arguments in constructors", mode: "run", lesson: "functions",
          code: `class Color(
    val red: Int = 0,
    val green: Int = 0,
    val blue: Int = 0,
) {
    override fun toString() = "($red, $green, $blue)"
}

fun main() {
    Color(red = 77)  // (77, 0, 0)
}` },
        { n: 14, section: "Named and default arguments", slide: "Comparison with Java – cont.", mode: "split", lesson: "functions",
          code: `class Color(
    val red: Int = 0,
    val green: Int = 0,
    val blue: Int = 0
)

fun main() {
    // All these calls work:
    Color()
    Color(255)
    Color(red = 255)
    Color(255, 128)
    Color(red = 255, blue = 128)
}` },
        { n: 15, section: "Named and default arguments", slide: "Example: joinToString()", mode: "run", lesson: "functions",
          code: `fun main() {
    val list = listOf(1, 2, 3)

    println(list.toString())  // "[1, 2, 3]"

    println(list.joinToString())  // "1, 2, 3"

    list.joinToString(
        prefix = "(",
        postfix = ")"
    )  // "(1, 2, 3)"

    list.joinToString(separator = ":")  // "1:2:3"
}` },
        { n: 16, section: "Named and default arguments", slide: "Note: object initialization", mode: "run", lesson: "functions",
          code: `class DefaultArg

fun h(d: DefaultArg = DefaultArg()) = println(d)

fun main() {
    h()  // DefaultArg@28d93b30
    h()  // DefaultArg@1b6d3586  <- a different object!
}` },
        { n: 17, section: "Function overloading", slide: "Basic example", mode: "run", lesson: "operators",
          code: `class Overloading {
    fun f() = 0
    fun f(n: Int) = n + 2
}

fun main() {
    val o = Overloading()
    println(o.f())      // 0
    println(o.f(11))    // 13
}` },
        { n: 18, section: "Function overloading", slide: "Antipattern: imitating default arguments", mode: "run", lesson: "operators",
          code: `fun f(n: Int) = n + 373
fun f() = f(0)  // Calls the first function

fun main() {
    println(f())  // 373
}` },
        { n: 19, section: "Function overloading", slide: "Antipattern: imitating default arguments", mode: "run", lesson: "operators",
          code: `fun f(n: Int = 0) = n + 373

fun main() {
    println(f())  // 373
}` },
        { n: 20, section: "Function overloading", slide: "Overloading vs default arguments", mode: "run", lesson: "operators",
          code: `fun foo(n: Int = 99) {
    println("foo-1: $n")
}
fun foo() {
    println("foo-2")
    foo(14)
}

fun main() {
    foo()  // Which version will be called?
}` },
        { n: 21, section: "Function overloading", slide: "Example: `add` functions", mode: "run", lesson: "operators",
          code: `fun addInt(i: Int, j: Int) = i + j
fun addDouble(i: Double, j: Double) = i + j

// Better:
fun add(i: Int, j: Int) = i + j
fun add(i: Double, j: Double) = i + j

fun main() {
    println(add(5, 6))           // Int version
    println(add(56.23, 44.77))   // Double version
}` },
        { n: 22, section: "Function overloading", slide: "Operator overloading", mode: "run", lesson: "operators",
          code: `data class Point(val x: Int, val y: Int) {
    operator fun plus(other: Point) =
        Point(x + other.x, y + other.y)
}

fun main() {
    val p1 = Point(10, 20)
    val p2 = Point(30, 40)
    val p3 = p1 + p2  // Point(x=40, y=60)
}` },
        { n: 23, section: "Function overloading", slide: "Operators: unary, and with another type on the left", mode: "split", lesson: "operators",
          code: `data class Money(val cents: Long) {
    operator fun plus(other: Money) = Money(cents + other.cents)
    operator fun times(k: Int) = Money(cents * k)
    operator fun unaryMinus() = Money(-cents)          // -m
}

operator fun Int.times(m: Money) = m * this            // 3 * m

fun main() {
    val m = Money(250)
    println(-m)          // Money(cents=-250)
    println(m * 3)       // Money(cents=750)
    println(3 * m)       // Money(cents=750) -- an extension function on Int
}` },
        { n: 24, section: "Function overloading", slide: "`+=` without `plusAssign`", mode: "wrap", lesson: "operators",
          code: `data class Money(val cents: Long) {
    operator fun plus(other: Money) = Money(cents + other.cents)
    operator fun times(k: Int) = Money(cents * k)
    operator fun unaryMinus() = Money(-cents)          // -m
}

fun main() {
//sampleStart
var total = Money(100)
total += Money(50)       // works, although Money has no plusAssign
//sampleEnd
}` },
        { n: 25, section: "Function overloading", slide: "Comparisons: `Comparable`", mode: "split", lesson: "operators",
          code: `data class Version(val major: Int, val minor: Int) : Comparable<Version> {
    override fun compareTo(other: Version) =
        compareValuesBy(this, other, { it.major }, { it.minor })
}

fun main() {
    val v = Version(1, 9)
    println(v < Version(2, 0))                                   // true
    val vs = listOf(Version(2, 0), Version(1, 9))
    println(vs.sorted())       // [Version(major=1, minor=9), Version(major=2, minor=0)]
    println(vs.maxOrNull())    // Version(major=2, minor=0)
}` },
        { n: 26, section: "when expressions", slide: "`when` – basics", mode: "frag", lesson: "when",
          code: `fun ordinal(i: Int): String = when (i) {
    1 -> "erste"        // first
    3 -> "dritte"       // third
    7 -> "siebte"       // seventh
    8 -> "achte"        // eighth
    20 -> "zwanzigste"  // twentieth
    else -> numbers.getValue(i) + "te"
}

fun main() {
    ordinal(2)   // "zweite"
    ordinal(11)  // "elfte"
}` },
        { n: 27, section: "when expressions", slide: "when as an expression", mode: "frag", lesson: "when",
          code: `val result = when (x) {
    1 -> "one"
    2 -> "two"
    else -> "many"
}` },
        { n: 28, section: "when expressions", slide: "when as a statement", mode: "decl", lesson: "when",
          code: `fun react(command: String) {
    when (command) {
        "start" -> println("Start!")
        "stop" -> println("Stop!")
        // else is not required
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 29, section: "when expressions", slide: "Several values in one branch", mode: "frag", lesson: "when",
          code: `fun processInput(input: String) {
    when (input) {
        "up", "u" -> coordinates.y--
        "down", "d" -> coordinates.y++
        "left", "l" -> coordinates.x--
        "right", "r" -> {
            println("Moving right")
            coordinates.x++
        }
        "quit", "q" -> return
        else -> println("Bad input: $input")
    }
}` },
        { n: 30, section: "when expressions", slide: "when with code blocks", mode: "frag", lesson: "when",
          code: `when (input) {
    "complex" -> {
        println("Processing complex input")
        val result = complexCalculation()
        storeResult(result)
    }
    "simple" -> simpleAction()
}` },
        { n: 31, section: "when expressions", slide: "when without an argument", mode: "decl", lesson: "when",
          code: `fun temperature(t: Int) = when {
    t < 0 -> "freezing"
    t < 10 -> "cold"
    t < 20 -> "cool"
    t < 30 -> "warm"
    else -> "hot"
}

fun main() {
    // try the code from the slide here
}` },
        { n: 32, section: "when expressions", slide: "`when` with `is` (type checking)", mode: "decl", lesson: "when",
          code: `fun describe(obj: Any): String = when (obj) {
    1 -> "One"
    "Hello" -> "Greeting"
    is Long -> "Long number"
    !is String -> "Not a string"
    else -> "Unknown"
}

fun main() {
    // try the code from the slide here
}` },
        { n: 33, section: "when expressions", slide: "when with ranges", mode: "run", lesson: "when",
          code: `fun grade(score: Int) = when (score) {
    in 90..100 -> "A"
    in 80..89 -> "B"
    in 70..79 -> "C"
    in 60..69 -> "D"
    else -> "F"
}

fun main() {
    println(grade(95))  // "A"
    println(grade(72))  // "C"
}` },
        { n: 34, section: "when expressions", slide: "`when` with collections", mode: "decl", lesson: "when",
          code: `val validNumbers = setOf(1, 3, 5, 7, 9)

fun checkNumber(n: Int) = when (n) {
    in validNumbers -> "Valid"
    !in validNumbers -> "Invalid"
    else -> "Unknown"
}

fun main() {
    // try the code from the slide here
}` },
        { n: 35, section: "when expressions", slide: "Comparison with Java's `switch` – cont.", mode: "frag", lesson: "when",
          code: `val result = when (x) {
    1 -> "one"
    2 -> "two"
    else -> "many"
}` },
        { n: 36, section: "when expressions", slide: "Check question: `when`", mode: "frag", lesson: "when",
          code: `enum class Light { RED, YELLOW, GREEN }
fun action(l: Light) = when (l) {
    Light.RED -> "stop"
    Light.GREEN -> "go"
}` },
        { n: 37, section: "Enumerations (enum)", slide: "Basic enum definition", mode: "run", lesson: "enums",
          code: `enum class Level {
    Overflow, High, Medium, Low, Empty
}

fun main() {
    println(Level.Medium)  // Medium
}` },
        { n: 38, section: "Enumerations (enum)", slide: "Importing enum values", mode: "frag", lesson: "enums",
          code: `import enumerations.Level.*

fun main() {
    // No need to write Level.
    println(Overflow)  // Overflow
    println(High)      // High
}` },
        { n: 39, section: "Enumerations (enum)", slide: "Built-in properties", mode: "run", lesson: "enums",
          code: `enum class Size {
    Tiny, Small, Medium, Large, Huge, Gigantic
}

fun main() {
    // entries - all values (since Kotlin 1.9)
    Size.entries.forEach { println(it) }

    // ordinal - the position (from 0)
    println(Size.Tiny.ordinal)      // 0
    println(Size.Huge.ordinal)      // 4

    // name - the name as a String
    println(Size.Medium.name)       // "Medium"
}` },
        { n: 40, to: 41, section: "Enumerations (enum)", slide: "Enum with properties → Enum with properties – usage", mode: "run", lesson: "enums",
          code: `import Direction.*

//sampleStart
enum class Direction(val notation: String) {
    North("N"),
    South("S"),
    East("E"),
    West("W");  // Semicolon required!

    val opposite: Direction
        get() = when (this) {
            North -> South
            South -> North
            West -> East
            East -> West
        }
}

fun main() {
    println(North.notation)           // "N"
    println(North.opposite)           // South
    println(West.opposite.opposite)   // West
    println(North.opposite.notation)  // "S"
}
//sampleEnd` },
        { n: 42, section: "Enumerations (enum)", slide: "`when` with enum – exhaustiveness", mode: "decl", lesson: "enums",
          code: `enum class TrafficLight { RED, YELLOW, GREEN }

fun action(light: TrafficLight) = when (light) {
    TrafficLight.RED -> "Stop"
    TrafficLight.YELLOW -> "Caution"
    TrafficLight.GREEN -> "Go"
    // else is not needed!
}

fun main() {
    // try the code from the slide here
}` },
        { n: 43, section: "Enumerations (enum)", slide: "Enum with methods", mode: "run", lesson: "enums",
          code: `enum class Color(val rgb: Int) {
    RED(0xFF0000),
    GREEN(0x00FF00),
    BLUE(0x0000FF);

    fun containsRed() = (rgb and 0xFF0000 != 0)
}

fun main() {
    println(Color.RED.containsRed())    // true
    println(Color.GREEN.containsRed())  // false
}` },
        { n: 44, section: "Enumerations (enum)", slide: "Comparison with Java – cont.", mode: "decl", lesson: "enums",
          code: `enum class Direction(val notation: String) {
    North("N"),
    South("S"),
    East("E"),
    West("W")
}

fun main() {
    // try the code from the slide here
}` },
        { n: 45, section: "Enumerations (enum)", slide: "`entries` and `valueOf()`", mode: "run", lesson: "enums",
          code: `enum class Color { RED, GREEN, BLUE }

fun main() {
    println(Color.entries)                 // [RED, GREEN, BLUE]
    println(Color.valueOf("RED"))          // RED
    println(Color.entries.first { it.name.startsWith("G") })   // GREEN
    println(Color.entries.size)            // 3
}` },
        { n: 46, section: "Enumerations (enum)", slide: "Enum in `when` used as a statement", mode: "decl", lesson: "enums",
          code: `enum class Level {
    Overflow, High, Medium, Low, Empty
}

fun checkLevel(level: Level) {
    when (level) {
        Level.Overflow -> println(">>> Overflow!")
        Level.Empty -> println("Alert: Empty")
        else -> println("Level $level OK")
    }
}

fun main() {
    // try the code from the slide here
}` }
    ]
});
