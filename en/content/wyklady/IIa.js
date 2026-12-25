// Wygenerowane przez PO_W/przyklady_strona_en.py – nie edytować ręcznie.
WYKLADY.push({
    id: "IIa",
    title: "Introduction to objects I",
    examples: [
        { n: 1, section: "Introduction", slide: "Example: IntRange in Kotlin", mode: "run", lesson: null,
          code: `fun main() {
    val r1 = IntRange(0, 10)
    val r2 = IntRange(5, 7)
    println(r1)  // 0..10
    println(r2)  // 5..7
}` },
        { n: 2, section: "Introduction", slide: "Operations on objects", mode: "run", lesson: null,
          code: `fun main() {
    val range = IntRange(1, 10)

    println(range.sum())        // 55
    println(range.count())      // 10
    println(5 in range)         // true
    println(range.contains(15)) // false
}` },
        { n: 3, section: "Introduction", slide: "Example: String as an object", mode: "run", lesson: null,
          code: `fun main() {
    val s = "AbcD"

    println(s.reversed())      // DcbA
    println(s.lowercase())     // abcd
    println(s.length)          // 4
    println(s[0])              // A
}` },
        { n: 4, section: "Introduction", slide: "The common root: `Any`", mode: "split", lesson: null,
          code: `fun log(msg: String): Unit {
    println(msg)
}  // we usually omit ": Unit"

fun main() {
    val things: List<Any> =
        listOf(1, "two", 3.0)
}` },
        { n: 5, section: "Introduction", slide: "Collections – containers of objects", mode: "run", lesson: null,
          code: `fun main() {
    val lst = listOf(19.2, 88.3, 22.1)

    println(lst[1])              // 88.3
    println(lst.reversed())      // [22.1, 88.3, 19.2]
    println(lst.sorted())        // [19.2, 22.1, 88.3]
    println(lst.sum())           // 129.6
}` },
        { n: 6, to: 7, section: "Creating classes", slide: "The simplest class in Kotlin", mode: "run", lesson: "classes",
          code: `class Giraffe
class Bear
class Hippo

fun main() {
    val g1 = Giraffe()
    val g2 = Giraffe()
    val b = Bear()
    val h = Hippo()
}` },
        { n: 8, section: "Creating classes", slide: "Java vs Kotlin: creating objects", mode: "frag", lesson: "classes",
          code: `class Animal
// or
class Animal {}

// Creating an object
val a = Animal()` },
        { n: 9, section: "Creating classes", slide: "Printing objects", mode: "run", lesson: "classes",
          code: `class Giraffe

//sampleStart
fun main() {
    val g1 = Giraffe()
    val g2 = Giraffe()

    println(g1)  // Giraffe@28d93b30
    println(g2)  // Giraffe@1b6d3586
}
//sampleEnd` },
        { n: 10, section: "Creating classes", slide: "A class with a body – methods", mode: "run", lesson: "classes",
          code: `class Dog {
    fun bark() {
        println("Woof!")
    }
}

fun main() {
    val dog = Dog()
    dog.bark()  // Woof!
}` },
        { n: 11, section: "Creating classes", slide: "Example of a class with a method", mode: "run", lesson: "classes",
          code: `class Cat {
    fun meow() = "Meow!"
}

fun main() {
    val cat = Cat()
    println(cat.meow())  // Meow!

    // The result can be stored
    val sound = cat.meow()
    println(sound)  // Meow!
}` },
        { n: 12, section: "Creating classes", slide: "A class with many methods", mode: "run", lesson: "classes",
          code: `class Hamster {
    fun speak() = "Squeak!"

    fun exercise() {
        println("Running on wheel")
    }
}

fun main() {
    val h = Hamster()
    println(h.speak())  // Squeak!
    h.exercise()        // Running on wheel
}` },
        { n: 13, section: "Creating classes", slide: "Example: zoo management", mode: "run", lesson: "classes",
          code: `class Lion {
    fun roar() = println("ROAR!")
    fun sleep() = println("Zzz...")
}

class Elephant {
    fun trumpet() = println("Trumpet!")
    fun spray() = println("Spraying water!")
}

fun main() {
    val simba = Lion()
    val dumbo = Elephant()

    simba.roar()     // ROAR!
    simba.sleep()    // Zzz...
    dumbo.trumpet()  // Trumpet!
    dumbo.spray()    // Spraying water!
}` },
        { n: 14, section: "Properties", slide: "Basic example", mode: "run", lesson: "constructors",
          code: `class Cup {
    var percentFull = 0
}

fun main() {
    val c1 = Cup()
    c1.percentFull = 50

    val c2 = Cup()
    c2.percentFull = 100

    println(c1.percentFull)  // 50
    println(c2.percentFull)  // 100
}` },
        { n: 15, section: "Properties", slide: "Methods that use properties", mode: "run", lesson: "constructors",
          code: `class Cup2 {
    var percentFull = 0
    fun fill() {
        percentFull = 100
    }
    fun drain() {
        percentFull = 0
    }
}

fun main() {
    val cup = Cup2()
    cup.fill(); println(cup.percentFull)  // 100
    cup.drain(); println(cup.percentFull)  // 0
}` },
        { n: 16, section: "Properties", slide: "Properties with explicit types", mode: "run", lesson: "constructors",
          code: `class Student {
    var name: String = ""
    var age: Int = 0
    var gpa: Double = 0.0
}

fun main() {
    val student = Student()
    student.name = "Anna Kowalska"
    student.age = 20
    student.gpa = 4.5

    println("\${student.name}, age \${student.age}")
}` },
        { n: 17, section: "Properties", slide: "Example: the Rectangle class", mode: "run", lesson: "constructors",
          code: `class Rectangle {
    var width: Int = 0; var height: Int = 0
    fun area(): Int {
        return width * height
    }
    fun perimeter(): Int {
        return 2 * (width + height)
    }
}

fun main() {
    val rect = Rectangle()
    rect.width = 5; rect.height = 3
    println("Area: \${rect.area()}")            // Area: 15
    println("Perimeter: \${rect.perimeter()}")  // Perimeter: 16
}` },
        { n: 18, to: 19, section: "Properties", slide: "Many properties in a class", mode: "run", lesson: "constructors",
          code: `class Book {
    var title: String = ""
    var author: String = ""
    var pages: Int = 0
    var currentPage: Int = 0

    fun read(pagesRead: Int) {
        currentPage += pagesRead
        if (currentPage > pages) {
            currentPage = pages
        }
    }

    fun isFinished(): Boolean {
        return currentPage >= pages
    }
}

fun main() {
    val book = Book()
    book.title = "Atomic Kotlin"
    book.author = "Bruce Eckel"
    book.pages = 500
    book.read(250)
    println(book.currentPage)  // 250
    println(book.isFinished()) // false
}` },
        { n: 20, section: "Constructors", slide: "The simplest constructor", mode: "run", lesson: "constructors",
          code: `class Wombat

fun main() {
    val wombat = Wombat()
}` },
        { n: 21, section: "Constructors", slide: "A constructor with parameters", mode: "run", lesson: "constructors",
          code: `class Alien(name: String) {
    val greeting = "Poor $name!"
}

fun main() {
    val alien = Alien("Mr. Meeseeks")
    println(alien.greeting)  // Poor Mr. Meeseeks!

    // alien.name // ERROR -- name is not accessible
}` },
        { n: 22, section: "Constructors", slide: "Parameters as properties", mode: "run", lesson: "constructors",
          code: `class MutableNameAlien(var name: String)
class FixedNameAlien(val name: String)

fun main() {
    val alien1 = MutableNameAlien("Reverse Giraffe")
    val alien2 = FixedNameAlien("Krombopolis Michael")

    alien1.name = "Parasite"  // OK
    // alien2.name = "Parasite" // ERROR -- val

    println(alien1.name)  // Parasite
    println(alien2.name)  // Krombopolis Michael
}` },
        { n: 23, section: "Constructors", slide: "var vs val in constructor parameters", mode: "split", lesson: "constructors",
          code: `class Person(var name: String)

fun main() {
    val p = Person("Jan")
    p.name = "Anna"  // OK
}` },
        { n: 24, section: "Constructors", slide: "var vs val in constructor parameters", mode: "split", lesson: "constructors",
          code: `class Person(val name: String)

fun main() {
    val p = Person("Jan")
    // p.name = "Anna" // ERROR
}` },
        { n: 25, section: "Constructors", slide: "var vs val in constructor parameters", mode: "decl", lesson: "constructors",
          code: `class Person(name: String) {
    // name accessible only in the constructor
}

fun main() {
    // try the code from the slide here
}` },
        { n: 26, section: "Constructors", slide: "Multiple constructor parameters", mode: "run", lesson: "constructors",
          code: `class AlienSpecies(
    val name: String,
    val eyes: Int,
    val hands: Int,
    val legs: Int
) {
    fun describe() = "$name with $eyes eyes, $hands hands and $legs legs"
}

fun main() {
    val kevin = AlienSpecies("Zigerion", 2, 2, 2)
    val mortyJr = AlienSpecies("Gazorpian", 2, 6, 2)

    println(kevin.describe())
    println(mortyJr.describe())
}` },
        { n: 27, section: "Constructors", slide: "Formatting many parameters", mode: "frag", lesson: "constructors",
          code: `class MyClass(
    val param1: Type1,
    val param2: Type2,
    val param3: Type3
) {
    // Class body
}` },
        { n: 28, section: "Constructors", slide: "toString() – text representation", mode: "run", lesson: "constructors",
          code: `class AlienSpecies(
    val name: String,
    val eyes: Int,
    val hands: Int,
    val legs: Int
) {
    fun describe() = "$name with $eyes eyes, $hands hands and $legs legs"
}

//sampleStart
fun main() {
    val krombopulos = AlienSpecies("Gromflomite", 2, 2, 2)
    println(krombopulos)
    // AlienSpecies@4d7e1886
}
//sampleEnd` },
        { n: 29, section: "Constructors", slide: "toString() – text representation", mode: "run", lesson: "constructors",
          code: `class Scientist(val name: String) {
    override fun toString(): String {
        return "Scientist('$name')"
    }
}

fun main() {
    val zeep = Scientist("Zeep Xanflorp"); println(zeep)
}` },
        { n: 30, section: "Constructors", slide: "The constructor body", mode: "run", lesson: "constructors",
          code: `class Badger(id: String, years: Int) {
    val name = id
    val age = years
    init { // Code run when the object is created
        println("Creating a badger: $name, age $age")
    }
    override fun toString(): String {
        return "Badger: $name, age: $age"
    }
}

fun main() {
    val bob = Badger("Bob", 11) // Creating a badger: Bob, age 11
    println(bob)  // Badger: Bob, age: 11
}` },
        { n: 31, section: "Constructors", slide: "Invalid data in a constructor: `throw`", mode: "run", lesson: "constructors",
          code: `class Temperature(val kelvin: Double) {
    init {
        if (kelvin < 0.0)
            throw IllegalArgumentException("Below absolute zero: $kelvin")
    }
}

fun main() {
    println(Temperature(300.0).kelvin)   // 300.0
    Temperature(-5.0)
    // IllegalArgumentException: Below absolute zero: -5.0
}` },
        { n: 32, section: "Constructors", slide: "Example: the Person class", mode: "run", lesson: "constructors",
          code: `class Person(val firstName: String, val lastName: String, var age: Int) {
    fun fullName() = "$firstName $lastName"
    fun haveBirthday() {
        age++
        println("$firstName is now $age years old")
    }
    override fun toString() =
        "Person($firstName $lastName, $age)"
}

fun main() {
    val person = Person("Anna", "Kowalska", 25)
    println(person.fullName())  // Anna Kowalska
    person.haveBirthday()       // Anna is now 26 years old
    println(person)             // Person(Anna Kowalska, 26)
}` },
        { n: 33, section: "Object equality", slide: "Object equality: `==` and `===`", mode: "split", lesson: "equality",
          code: `class Point(val x: Int, val y: Int)

fun main() {
    val p1 = Point(1, 2)
    val p2 = Point(1, 2)
    println(p1 == p2)    // false -- the default equals compares identity
    println(p1 === p2)   // false -- these are two different objects
    println(p1 === p1)   // true
}` },
        { n: 34, section: "Object equality", slide: "An ordinary class: `equals` without `hashCode`", mode: "run", lesson: "equality",
          code: `class Point(val x: Int, val y: Int) {
    override fun equals(other: Any?) =
        other is Point && x == other.x && y == other.y
    // no hashCode()!
}

fun main() {
    println(Point(1, 2) == Point(1, 2))               // true
    println(hashSetOf(Point(1, 2)).contains(Point(1, 2))) // false (usually)
}` },
        { n: 35, section: "Object equality", slide: "Check question: object equality", mode: "split", lesson: "equality",
          code: `class Point(val x: Int, val y: Int)

fun main() {
    println(Point(1, 2) == Point(1, 2))
}` },
        { n: 36, to: 37, section: "Restricting visibility", slide: "private in a class → Encapsulation", mode: "run", lesson: "visibility",
          code: `class JetPack {
    private var fuel = 0.0  // [1]
    private var warning = false  // [1]

    private fun burn() {  // [2]
        if (fuel > 0) {
            fuel--
            println("Burning fuel")
        }
    }

    fun fly() {  // [3]
        burn()
    }

    fun check() {  // [4]
        if (fuel < 0.2) {
            warning = true
        }
    }
}

fun main() {
    val jetPack = JetPack()

    jetPack.fly()      // OK
    jetPack.check()    // OK

    // jetPack.fuel    // ERROR -- private
    // jetPack.burn()  // ERROR -- private
}` },
        { n: 38, section: "Restricting visibility", slide: "private at the file level", mode: "frag", lesson: "visibility",
          code: `// File: Boxes.kt
package summary2
private var count = 0  // [1]
private class Box(val dimension: Int) {  // [2]
    fun volume() = dimension * dimension * dimension
    override fun toString() = "Box($dimension)"
}

private fun incrementCount() {  // [3]
    count++
}

fun main() {
    incrementCount()  // OK - in the same file
    val box = Box(5)  // OK
    println(box.volume())
}` },
        { n: 39, section: "Restricting visibility", slide: "internal – visibility within a module", mode: "decl", lesson: "visibility",
          code: `// In module A
internal class InternalClass {
    internal fun internalMethod() {
        println("Accessible within the module")
    }
}

internal val internalValue = 42
// In module B
// val x = InternalClass()  // ERROR

fun main() {
    // try the code from the slide here
}` },
        { n: 40, section: "Packages", slide: "Declaring a package", mode: "frag", lesson: null,
          code: `// File: ALibrary.kt
package com.yoururl.libraryname

fun f() = "result"` },
        { n: 41, section: "Packages", slide: "Importing packages", mode: "frag", lesson: null,
          code: `// File: UseALibrary.kt
import com.yoururl.libraryname.*

fun main() {
    val x = f()
}` },
        { n: 42, section: "Packages", slide: "Specific imports", mode: "run", lesson: null,
          code: `import kotlin.math.*

//sampleStart
// Importing a whole package

fun main() {
    println(PI)
    println(cos(PI))
}
//sampleEnd` },
        { n: 43, section: "Packages", slide: "Specific imports", mode: "run", lesson: null,
          code: `import kotlin.math.PI
import kotlin.math.cos

//sampleStart
// Importing specific elements

fun main() {
    println(PI)
    println(cos(PI))
}
//sampleEnd` },
        { n: 44, section: "Packages", slide: "Import aliases", mode: "run", lesson: null,
          code: `import kotlin.math.PI as circleRatio
import kotlin.math.cos as cosine

//sampleStart
fun main() {
    println(circleRatio)       // 3.141592...
    println(cosine(circleRatio))  // -1.0
}
//sampleEnd` },
        { n: 45, section: "Packages", slide: "Fully qualified names", mode: "run", lesson: null,
          code: `fun main() {
    println(kotlin.math.PI)
    println(kotlin.math.cos(kotlin.math.PI))
}` },
        { n: 46, section: "UML class diagrams", slide: "Kotlin → UML", mode: "decl", lesson: "poradnik:uml",
          code: `class Student(
    val id: String,
    var firstName: String,
) {
    var grade: Int = 2
        private set
    fun describe(): String = "..."
}

fun main() {
    // try the code from the slide here
}` }
    ]
});
