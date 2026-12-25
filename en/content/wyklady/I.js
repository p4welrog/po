// Wygenerowane przez PO_W/przyklady_strona_en.py – nie edytować ręcznie.
WYKLADY.push({
    id: "I",
    title: "Basic concepts",
    examples: [
        { n: 1, section: "What is object-oriented programming?", slide: "First program – comparison", mode: "decl", lesson: null,
          code: `var accountBalance = 1000.0

fun withdraw(amount: Double) {
    accountBalance -= amount
}

fun deposit(amount: Double) {
    accountBalance += amount
}

fun main() {
    // try the code from the slide here
}` },
        { n: 2, section: "What is object-oriented programming?", slide: "First program – object-oriented approach", mode: "split", lesson: null,
          code: `class BankAccount(private var balance: Double) {

    fun withdraw(amount: Double) {
        balance -= amount
    }

    fun deposit(amount: Double) {
        balance += amount
    }
}

fun main() {
    // Creating objects
    val account1 = BankAccount(1000.0)
    val account2 = BankAccount(500.0)
}` },
        { n: 3, section: "Java and Kotlin – language overview", slide: "Comparison – Hello World", mode: "run", lesson: null,
          code: `fun main() {
    println("Hello, World!")
}` },
        { n: 4, section: "Java and Kotlin – language overview", slide: "Comparison – classes and properties (cont.)", mode: "decl", lesson: null,
          code: `class Person(var name: String, var age: Int)

fun main() {
    // try the code from the slide here
}` },
        { n: 5, section: "Java and Kotlin – language overview", slide: "Comparison – classes and properties (cont.)", mode: "split", lesson: null,
          code: `class Person(var name: String, var age: Int) {
    // getters and setters are generated automatically!
}

fun main() {
    val person = Person("Jan", 25)
    println(person.name)  // getter
    person.age = 26       // setter
}` },
        { n: 6, section: "Java and Kotlin – language overview", slide: "Comparison – null safety", mode: "frag", lesson: null,
          code: `var name: String = "Jan"
name = null  // Compilation error!

var nullableName: String? = "Jan"
nullableName = null  // OK

// println(nullableName.length)  // Compilation error!
println(nullableName?.length)  // Safe call - OK
println(nullableName?.length ?: 0)  // Elvis operator` },
        { n: 7, to: 8, section: "Java and Kotlin – language overview", slide: "Comparison – data classes (cont.)", mode: "split", lesson: null,
          code: `data class Point(val x: Int, val y: Int)

fun main() {
    val p1 = Point(1, 2)
    val p2 = Point(1, 2)
    println(p1 == p2)  // true (compares values)
    println(p1)        // Point(x=1, y=2)
    val p3 = p1.copy(x = 5)  // Point(x=5, y=2)
}` },
        { n: 9, section: "Basic syntax", slide: "Variables – Kotlin", mode: "wrap", lesson: null,
          code: `fun main() {
//sampleStart
val name: String = "Jan"
// name = "Anna"  // Compilation error!
//sampleEnd
}` },
        { n: 10, section: "Basic syntax", slide: "Variables – Kotlin", mode: "wrap", lesson: null,
          code: `fun main() {
//sampleStart
var age: Int = 25
age = 26  // OK
//sampleEnd
}` },
        { n: 11, section: "Basic syntax", slide: "Variables – Kotlin", mode: "wrap", lesson: null,
          code: `fun main() {
//sampleStart
val city = "Warsaw"  // type String is inferred
var count = 0        // type Int is inferred
//sampleEnd
}` },
        { n: 12, section: "Basic syntax", slide: "Functions – Kotlin", mode: "decl", lesson: null,
          code: `fun add(a: Int, b: Int): Int {
    return a + b
}

fun main() {
    // try the code from the slide here
}` },
        { n: 13, section: "Basic syntax", slide: "Functions – Kotlin", mode: "decl", lesson: null,
          code: `fun add(a: Int, b: Int): Int = a + b

fun main() {
    // try the code from the slide here
}` },
        { n: 14, section: "Basic syntax", slide: "Functions – Kotlin", mode: "decl", lesson: null,
          code: `fun add(a: Int, b: Int) = a + b

fun main() {
    // try the code from the slide here
}` },
        { n: 15, section: "Basic syntax", slide: "Functions – Kotlin", mode: "decl", lesson: null,
          code: `fun printSum(a: Int, b: Int) {
    println(a + b)  // returns Unit
}

fun main() {
    // try the code from the slide here
}` },
        { n: 16, section: "Basic syntax", slide: "Default and named arguments – Kotlin", mode: "split", lesson: null,
          code: `fun greet(name: String, greeting: String = "Hello") {
    println("$greeting, $name!")
}

fun main() {
    greet("Jan")              // "Hello, Jan!"
    greet("Anna", "Hi")       // "Hi, Anna!"
}` },
        { n: 17, section: "Basic syntax", slide: "Default and named arguments – Kotlin", mode: "split", lesson: null,
          code: `fun createUser(name: String, age: Int, city: String) {
    // ...
}

fun main() {
    createUser(
        name = "Jan",
        age = 25,
        city = "Warsaw"
    )
}` },
        { n: 18, section: "Basic syntax", slide: "Conditionals – if", mode: "frag", lesson: null,
          code: `val max = if (a > b) a else b

val result = if (score >= 50) {
    "Passed"
} else {
    "Failed"
}` },
        { n: 19, section: "Basic syntax", slide: "The when construct – Kotlin", mode: "frag", lesson: null,
          code: `when (x) {
    1 -> println("One")
    2, 3 -> println("Two or three")
    in 4..10 -> println("From four to ten")
    is String -> println("This is a String")
    else -> println("Other")
}` },
        { n: 20, section: "Basic syntax", slide: "The when construct – Kotlin", mode: "frag", lesson: null,
          code: `val description = when (x) {
    1 -> "One"
    2 -> "Two"
    else -> "Other"
}` },
        { n: 21, section: "Basic syntax", slide: "Loops – for", mode: "wrap", lesson: null,
          code: `fun main() {
//sampleStart
// A range of numbers
for (i in 1..5) {
    println(i)  // 1, 2, 3, 4, 5
}

// A collection
val names = listOf("Jan", "Anna", "Piotr")
for (name in names) {
    println(name)
}

// With an index
for ((index, name) in names.withIndex()) {
    println("$index: $name")
}
//sampleEnd
}` },
        { n: 22, section: "Basic syntax", slide: "Loops – while", mode: "wrap", lesson: null,
          code: `fun main() {
//sampleStart
// while
var i = 1
while (i <= 5) {
    println(i)
    i++
}

// do-while
var j = 1
do {
    println(j)
    j++
} while (j <= 5)
//sampleEnd
}` },
        { n: 23, section: "Basic syntax", slide: "Ranges – Kotlin", mode: "wrap", lesson: null,
          code: `fun main() {
//sampleStart
// Closed range [1, 10]
val range1 = 1..10

// Half-open range [1, 10)
val range2 = 1 until 10

// With a step
for (i in 1..10 step 2) {
    println(i)  // 1, 3, 5, 7, 9
}

// Descending
for (i in 10 downTo 1 step 2) {
    println(i)  // 10, 8, 6, 4, 2
}

// Checking membership
if (5 in 1..10) {
    println("5 is in the range")
}
//sampleEnd
}` },
        { n: 24, section: "Basic syntax", slide: "String templates – Kotlin", mode: "wrap", lesson: null,
          code: `fun main() {
//sampleStart
val name = "Jan"
val age = 25

// Simple expression
println("My name is $name")

// Complex expression
println("Next year I will be \${age + 1}")

// Without interpolation (for comparison)
println("My name is " + name)
//sampleEnd
}` },
        { n: 25, section: "Basic syntax", slide: "Collections – basics", mode: "wrap", lesson: null,
          code: `fun main() {
//sampleStart
// Read-only list
val names = listOf("Jan", "Anna", "Piotr")

// Mutable list
val numbers = mutableListOf(1, 2, 3)
numbers.add(4)

// Set
val uniqueNumbers = setOf(1, 2, 2, 3)  // [1, 2, 3]

// Map (dictionary)
val ages = mapOf("Jan" to 25, "Anna" to 30)
println(ages["Jan"])  // 25
//sampleEnd
}` },
        { n: 26, section: "Basic syntax", slide: "Check question: syntax", mode: "wrap", lesson: null,
          code: `fun main() {
//sampleStart
val x = 5
val s = when {
    x < 3 -> "low"
    x in 3..6 -> "medium"
    else -> "high"
}
println("Result: $s")
//sampleEnd
}` }
    ]
});
