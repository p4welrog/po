// Wygenerowane przez PO_W/przyklady_strona_en.py – nie edytować ręcznie.
WYKLADY.push({
    id: "IVb",
    title: "The ins and outs of object-oriented programming in Kotlin II",
    examples: [
        { n: 1, section: "Inheritance and extensions", slide: "Use case: HVAC System", mode: "decl", lesson: null,
          code: `open class Heater {
    fun heat(temperature: Int) =
        "heating to $temperature"
}

// Instead of inheritance we can use extensions
fun Heater.cool(temperature: Int) =
    "cooling to $temperature"

// The functions work on all Heaters
fun adjust(heater: Heater) {
    heater.heat(70)
    // But cool() is not available through polymorphism
}

fun main() {
    // try the code from the slide here
}` },
        { n: 2, to: 3, section: "Inheritance and extensions", slide: "The Adapter pattern – context → Adapter through composition – implementation", mode: "run", lesson: null,
          code: `class MyClass {
    fun g() = println("g()")
    fun h() = println("h()")
}

fun useMyClass(mc: MyClass) {
    mc.g()
    mc.h()
}

//sampleStart
interface LibType {
    fun f1()
    fun f2()
}
fun utility1(lt: LibType) {
    lt.f1()
    lt.f2()
}
fun utility2(lt: LibType) {
    lt.f2()
    lt.f1()
}

// MyClass -- a final class with methods g() and h()
class MyClassAdaptedForLib : LibType {
    val field = MyClass()  // Composition!

    override fun f1() = field.h()
    override fun f2() = field.g()
}

fun main() {
    val mc = MyClassAdaptedForLib()

    utility1(mc)          // h() g()
    utility2(mc)          // g() h()
    useMyClass(mc.field)  // Access through the field!
    // Prints in order: h() g() g() h() g() h()
}
//sampleEnd` },
        { n: 4, section: "Class delegation", slide: "Delegation without language support", mode: "decl", lesson: "composition",
          code: `interface Controls {
    fun forward(velocity: Int): String
    fun back(velocity: Int): String
    // ... more methods
}

class SpaceShipControls : Controls {
    override fun forward(velocity: Int) =
        "forward $velocity"
    override fun back(velocity: Int) =
        "back $velocity"
}

// Manual delegation - a lot of code!
class ManualDelegation : Controls {
    private val controls = SpaceShipControls()
    override fun forward(v: Int) = controls.forward(v)
    override fun back(v: Int) = controls.back(v)
    // ... delegation of all methods
}

fun main() {
    // try the code from the slide here
}` },
        { n: 5, section: "Class delegation", slide: "Delegation with the keyword `by`", mode: "decl", lesson: "composition",
          code: `interface Controls {
    fun forward(velocity: Int): String
    fun back(velocity: Int): String
    fun turboBoost(): String
}

class SpaceShipControls : Controls {
    override fun forward(v: Int) = "forward $v"
    override fun back(v: Int) = "back $v"
    override fun turboBoost() = "turbo boost"
}

// Automatic delegation!
class DelegatedControls(
    private val controls: SpaceShipControls =
        SpaceShipControls()
): Controls by controls {
    // We can override selected methods
    override fun turboBoost() =
        "\${controls.turboBoost()}... boooooost!"
}

fun main() {
    // try the code from the slide here
}` },
        { n: 6, to: 7, section: "Class delegation", slide: "Example: a Button with many features → Button – delegation to two interfaces", mode: "run", lesson: "composition",
          code: `interface Rectangle {
    fun paint(): String
}

interface MouseManager {
    fun clicked(): Boolean
    fun hovering(): Boolean
}

class ButtonImage(val width: Int, val height: Int)
    : Rectangle {
    override fun paint() =
        "painting ButtonImage($width, $height)"
}

class UserInput : MouseManager {
    override fun clicked() = true
    override fun hovering() = true
}

class Button(
    val width: Int,
    val height: Int,
    var image: Rectangle = ButtonImage(width, height),
    private var input: MouseManager = UserInput()
): Rectangle by image, MouseManager by input

fun main() {
    val button = Button(10, 5)
    println(button.paint())      // from Rectangle
    println(button.clicked())    // from MouseManager
    println(button.hovering())   // from MouseManager

    // It can be upcast to both types
    val rect: Rectangle = button
    val mouse: MouseManager = button
}` },
        { n: 8, section: "Downcasting", slide: "Problem: a narrow base interface", mode: "run", lesson: "sealed",
          code: `interface Base {
    fun f()
}

class Derived1 : Base {
    override fun f() {}
    fun g() {}  // An additional function
}

class Derived2 : Base {
    override fun f() {}
    fun h() {}  // A different additional function
}

fun main() {
    val b1: Base = Derived1()  // upcasting
    b1.f()    // OK
    // b1.g() // ERROR! g() is not in Base
}` },
        { n: 9, section: "Downcasting", slide: "Smart casts – example", mode: "run", lesson: "sealed",
          code: `interface Base {
    fun f()
}
class Derived1 : Base {
    override fun f() {}
    fun g() {}  // An additional function
}
class Derived2 : Base {
    override fun f() {}
    fun h() {}  // A different additional function
}

//sampleStart
fun main() {
    val b1: Base = Derived1()

    if (b1 is Derived1) {
        b1.g()  // The compiler knows it is a Derived1
    }

    val b2: Base = Derived2()

    if (b2 is Derived2) {
        b2.h()  // cast to Derived2
    }
}
//sampleEnd` },
        { n: 10, section: "Downcasting", slide: "Smart casts in `when`", mode: "run", lesson: "sealed",
          code: `interface Creature

class Human : Creature {
    fun greeting() = "I'm Human"
}

class Dog : Creature {
    fun bark() = "Yip!"
}

fun what(c: Creature): String =
    when (c) {
        is Human -> c.greeting()  // smart cast
        is Dog -> c.bark()        // smart cast
        else -> "Something else"
    }

fun main() {
    println(what(Human()))  // "I'm Human"
    println(what(Dog()))    // "Yip!"
}` },
        { n: 11, section: "Downcasting", slide: "Limitations of smart casts", mode: "frag", lesson: "sealed",
          code: `class Box(var item: Any)
fun show(b: Box) {
    if (b.item is String) println(b.item.length)   // error: b.item is a var
    val i = b.item                                 // solution: a local copy
    if (i is String) println(i.length)             // OK
}` },
        { n: 12, section: "Downcasting", slide: "The `as` operator – unsafe casting", mode: "run", lesson: "sealed",
          code: `interface Creature
class Human : Creature {
    fun greeting() = "I'm Human"
}
class Dog : Creature {
    fun bark() = "Yip!"
}

//sampleStart
fun dogBarkUnsafe(c: Creature) =
    (c as Dog).bark()

fun main() {
    println(dogBarkUnsafe(Dog()))  // OK: "Yip!"

    try {
        dogBarkUnsafe(Human())  // ClassCastException!
    } catch (e: ClassCastException) {
        println("Cast failed!")
    }
}
//sampleEnd` },
        { n: 13, section: "Downcasting", slide: "The `as?` operator – safe casting", mode: "run", lesson: "sealed",
          code: `interface Creature
class Human : Creature {
    fun greeting() = "I'm Human"
}
class Dog : Creature {
    fun bark() = "Yip!"
}

//sampleStart
fun dogBarkSafe(c: Creature) =
    (c as? Dog)?.bark() ?: "Not a Dog"

fun main() {
    println(dogBarkSafe(Dog()))    // "Yip!"
    println(dogBarkSafe(Human()))  // "Not a Dog"
}
//sampleEnd` },
        { n: 14, section: "Downcasting", slide: "Finding types in lists", mode: "wrap", lesson: "sealed",
          code: `interface Creature
class Human : Creature {
    fun greeting() = "I'm Human"
}
class Dog : Creature {
    fun bark() = "Yip!"
}

fun main() {
//sampleStart
val creatures = listOf(
    Human(), Human(), Dog(), Dog()
)

// find() with a cast
val dog = creatures.find { it is Dog } as Dog?
dog?.bark()

// A better solution: filterIsInstance()
val humans: List<Human> =
    creatures.filterIsInstance<Human>()

val dogs: List<Dog> =
    creatures.filterIsInstance<Dog>()

println(humans.size)  // 2
println(dogs.size)    // 2
//sampleEnd
}` },
        { n: 15, section: "Downcasting", slide: "Check question: casting", mode: "wrap", lesson: "sealed",
          code: `fun main() {
//sampleStart
val x: Any = "abc"
println((x as? Int) ?: 0)
println(x as Int)
//sampleEnd
}` },
        { n: 16, section: "Sealed classes", slide: "Problem: an open hierarchy", mode: "decl", lesson: "sealed",
          code: `// An open class - unknown subclasses are possible
open class Transport

data class Train(val line: String) : Transport()
data class Bus(val number: String,
               val capacity: Int) : Transport()

fun travel(transport: Transport) =
    when (transport) {
        is Train -> "Train \${transport.line}"
        is Bus -> "Bus \${transport.number}"
        // An else branch is required!
        else -> "$transport is in limbo!"
    }

fun main() {
    // try the code from the slide here
}` },
        { n: 17, section: "Sealed classes", slide: "Solution: `sealed class`", mode: "decl", lesson: "sealed",
          code: `// A sealed hierarchy
sealed class Transport

data class Train(val line: String) : Transport()
data class Bus(val number: String,
               val capacity: Int) : Transport()

// Now when is exhaustive without else!
fun travel(transport: Transport) =
    when (transport) {
        is Train -> "Train \${transport.line}"
        is Bus -> "Bus \${transport.number}"
        // No else - the compiler knows these are all the types
    }

fun main() {
    // try the code from the slide here
}` },
        { n: 18, section: "Sealed classes", slide: "`sealed interface`", mode: "decl", lesson: "sealed",
          code: `sealed interface Payment { val amount: Double }

data class Cash(override val amount: Double) : Payment
data class Card(override val amount: Double, val last4: String) : Payment

fun fee(p: Payment): Double = when (p) {      // no else
    is Cash -> 0.0
    is Card -> p.amount * 0.015               // smart cast: p.last4
}

fun main() {
    // try the code from the slide here
}` },
        { n: 19, section: "Sealed classes", slide: "Sealed classes with different data", mode: "run", lesson: "sealed",
          code: `sealed class Result<out T>

data class Success<T>(val value: T) : Result<T>()
data class Error(val message: String) : Result<Nothing>()
object Loading : Result<Nothing>()

fun <T> handleResult(result: Result<T>) {
    when (result) {
        is Success -> println("Success: \${result.value}")
        is Error -> println("Error: \${result.message}")
        is Loading -> println("Loading...")
    }
}

fun main() {
    handleResult(Success(42))
    handleResult(Error("Not found"))
    handleResult(Loading)
}` },
        { n: 20, section: "Sealed classes", slide: "Sealed classes in a DSL", mode: "run", lesson: "sealed",
          code: `sealed class Expr
data class Num(val value: Int) : Expr()
data class Add(val left: Expr, val right: Expr) : Expr()
data class Mul(val left: Expr, val right: Expr) : Expr()

fun eval(expr: Expr): Int = when (expr) {
    is Num -> expr.value
    is Add -> eval(expr.left) + eval(expr.right)
    is Mul -> eval(expr.left) * eval(expr.right)
}

fun main() {
    // (2 + 3) * 4
    val expr = Mul(Add(Num(2), Num(3)), Num(4))
    println(eval(expr))  // 20
}` },
        { n: 21, section: "Sealed classes", slide: "Check question: sealed classes", mode: "decl", lesson: "sealed",
          code: `sealed interface Shape
class Circle(val r: Double) : Shape
class Square(val a: Double) : Shape

fun area(s: Shape) = when (s) {
    is Circle -> 3.14 * s.r * s.r
    is Square -> s.a * s.a
}

fun main() {
    // try the code from the slide here
}` },
        { n: 22, to: 23, section: "Type checking", slide: "Example: flightless insects → Checking several types", mode: "decl", lesson: "sealed",
          code: `val Any.name
    get() = this::class.simpleName

//sampleStart
interface Insect {
    fun walk() = "$name: walk"
    fun fly() = "$name: fly"
}

class HouseFly : Insect
class Flea : Insect {
    override fun fly() =
        throw Exception("Flea cannot fly")
    fun crawl() = "Flea: crawl"
}

// A helper function that checks the type
fun Insect.basic() =
    walk() + " " +
    if (this is Flea)
        crawl()
    else
        fly()

interface SwimmingInsect: Insect {
    fun swim() = "$name: swim"
}

interface WaterWalker: Insect {
    fun walkWater() = "$name: walk on water"
}

class WaterBeetle : SwimmingInsect
class WaterStrider : WaterWalker

fun Insect.water() =
    when(this) {
        is SwimmingInsect -> swim()
        is WaterWalker -> walkWater()
        else -> "$name: drown"
    }

fun main() {
    // try the code from the slide here
}
//sampleEnd` },
        { n: 24, section: "Type checking", slide: "Helper functions vs methods", mode: "frag", lesson: "sealed",
          code: `interface BeverageContainer {
    fun open(): String
    fun pour(): String
}

class Can : BeverageContainer {
    override fun open() = "Pop Top"
    override fun pour() = "Can: Pour"
}
open class Bottle : BeverageContainer {
    override fun open() = "Remove Cap"
    override fun pour() = "Bottle: Pour"
}
// Recycling as a helper function
fun BeverageContainer.recycle() =
    when(this) {
        is Can -> "Recycle Can"
        is GlassBottle -> "Recycle Glass"
        else -> "Landfill"
    }` },
        { n: 25, section: "Type checking", slide: "A helper property: `name`", mode: "frag", lesson: "sealed",
          code: `// An extension for Any
val Any.name
    get() = this::class.simpleName

fun main() {
    val shape: Shape = Circle()
    println(shape.name)  // "Circle"

    val number = 42
    println(number.name)  // "Int"

    val text = "Hello"
    println(text.name)  // "String"
}` },
        { n: 26, section: "Nested classes", slide: "Basic example", mode: "run", lesson: "nested-classes",
          code: `class Airport(private val code: String) {
    open class Plane {
        fun contact(airport: Airport) =
            "Contacting \${airport.code}"
    }

    private class PrivatePlane : Plane()

    fun privatePlane(): Plane = PrivatePlane()
}

fun main() {
    val nycAirport = Airport("NYC")
    val plane = Airport.Plane()  // Access to the nested class

    plane.contact(nycAirport)

    // We cannot reach PrivatePlane:
    // val privatePlane = Airport.PrivatePlane() // ERROR
}` },
        { n: 27, section: "Nested classes", slide: "Comparison: Kotlin vs Java", mode: "decl", lesson: "nested-classes",
          code: `class Outer {
    class Nested {
        // No access to Outer
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 28, section: "Nested classes", slide: "Nested objects", mode: "run", lesson: "nested-classes",
          code: `object Outer {
    object Nested {
        val a = "Outer.Nested.a"
    }
}

class HasObject {
    object Nested {
        val a = "HasObject.Nested.a"
    }
}

fun main() {
    println(Outer.Nested.a)
    println(HasObject.Nested.a)
}` },
        { n: 29, section: "Objects", slide: "Basic example", mode: "run", lesson: "objects",
          code: `object JustOne {
    val n = 2
    fun f() = n * 10
    fun g() = this.n * 20
}

fun main() {
    // val x = JustOne()  // ERROR! Cannot be created

    println(JustOne.n)      // 2
    println(JustOne.f())    // 20
    println(JustOne.g())    // 40

    // 'this' in an object refers to that single instance
}` },
        { n: 30, section: "Objects", slide: "Kotlin – a simple singleton", mode: "split", lesson: "objects",
          code: `// Kotlin - built-in Singleton
object MySingleton {
    fun doSomething() { /* ... */ }
}

fun main() {
    // Usage - direct, no getInstance()
    MySingleton.doSomething()
}` },
        { n: 31, section: "Objects", slide: "An `object` that inherits", mode: "run", lesson: "objects",
          code: `open class Paint(val color: String) {
    open fun apply() = "Applying $color"
}

object Acrylic: Paint("Blue") {
    override fun apply() = "Acrylic, \${super.apply()}"
}

interface PaintPreparation {
    fun prepare(): String
}

object Prepare: PaintPreparation {
    override fun prepare() = "Scrape"
}

fun main() {
    println(Prepare.prepare())  // "Scrape"
    println(Acrylic.apply())    // "Acrylic, Applying Blue"
}` },
        { n: 32, section: "Objects", slide: "The `object` expression – example", mode: "run", lesson: "objects",
          code: `interface MouseListener {
    fun onClick()
    fun onHover()
}

fun main() {
    val listener = object : MouseListener {
        override fun onClick() {
            println("Clicked!")
        }
        override fun onHover() {
            println("Hovering...")
        }
    }

    listener.onClick()   // "Clicked!"
    listener.onHover()   // "Hovering..."
}` },
        { n: 33, section: "Inner classes", slide: "Basic example", mode: "run", lesson: "nested-classes",
          code: `class Hotel(private val reception: String) {
    open inner class Room(val id: Int = 0) {
        // Access to reception from the outer class!
        fun callReception() =
            "Room $id Calling $reception"
    }

    private inner class Closet : Room()

    fun closet(): Room = Closet()
}

fun main() {
    val hotel = Hotel("311")
    val room = hotel.Room(319)
    println(room.callReception())
    // "Room 319 Calling 311"
}` },
        { n: 34, section: "Inner classes", slide: "Comparing the syntax", mode: "decl", lesson: "nested-classes",
          code: `class Outer {
    // Nested - no access
    class Nested { }

    // Inner - with access
    inner class Inner {
        fun access() =
            this@Outer
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 35, section: "Inner classes", slide: "Qualified `this`", mode: "decl", lesson: "nested-classes",
          code: `class Fruit {
    fun changeColor(color: String) = "Fruit $color"

    inner class Seed {
        fun changeColor(color: String) = "Seed $color"

        fun whichThis() {
            this.changeColor("Red")  // Seed.changeColor
            this@Seed.changeColor("Blue")  // Seed
            this@Fruit.changeColor("Green") // Fruit
        }
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 36, section: "Companion objects", slide: "Basic example", mode: "run", lesson: "objects",
          code: `class WithCompanion {
    companion object {
        val i = 3
        fun f() = i * 3
    }

    fun g() = i + f()  // Access without qualification
}

fun main() {
    val wc = WithCompanion()
    println(wc.g())              // 12

    println(WithCompanion.i)     // 3
    println(WithCompanion.f())   // 9
}` },
        { n: 37, section: "Companion objects", slide: "Comparison with Java", mode: "split", lesson: "objects",
          code: `class MyClass {
    companion object {
        val constant = 42
        fun create() = MyClass()
    }
}

fun main() {
    // Kotlin:
    MyClass.constant
    MyClass.create()
}` },
        { n: 38, section: "Companion objects", slide: "`companion` vs `static` in Java", mode: "frag", lesson: "objects",
          code: `class MyClass {
    companion object {
        const val CONSTANT = 42          // a compile-time constant
        @JvmField val config = Config()  // an ordinary static field
        @JvmStatic fun create() = MyClass()  // a static method
    }
}` },
        { n: 39, section: "Companion objects", slide: "Shared state", mode: "run", lesson: "objects",
          code: `class WithObjectProperty {
    companion object {
        private var n: Int = 0
    }

    fun increment() = ++n
}

fun main() {
    val a = WithObjectProperty()
    val b = WithObjectProperty()

    println(a.increment())  // 1
    println(b.increment())  // 2
    println(a.increment())  // 3
}` },
        { n: 40, section: "Companion objects", slide: "The Factory Method pattern", mode: "run", lesson: "objects",
          code: `class Numbered2
private constructor(private val id: Int) {
    override fun toString() = "#$id"

    companion object Factory {
        fun create(size: Int) =
            List(size) { Numbered2(it) }
    }
}

fun main() {
    // It cannot be created directly
    // val x = Numbered2(1)  // ERROR - private

    // Only through the factory
    val list = Numbered2.create(5)
    println(list)  // [#0, #1, #2, #3, #4]
}` },
        { n: 41, section: "Companion objects", slide: "Object counter – implementation", mode: "run", lesson: "objects",
          code: `class Counted {
    companion object {
        private var count = 0
    }

    private val id = count++

    override fun toString() = "#$id"
}

fun main() {
    val list = List(4) { Counted() }
    println(list)  // [#0, #1, #2, #3]
}` },
        { n: 42, section: "Companion objects", slide: "Check question: companion object", mode: "split", lesson: "objects",
          code: `class Counter {
    companion object { var n = 0 }
    init { n++ }
}

fun main() {
    Counter(); Counter()
    println(Counter.n)
}` },
        { n: 43, section: "Value classes (value class)", slide: "Problem: “bare” primitive types", mode: "split", lesson: "nested-classes",
          code: `fun transfer(fromAccount: Long, toAccount: Long, amountCents: Long) { }

fun main() {
    transfer(5000, 12, 34)   // compiles -- but which is which?
}` },
        { n: 44, section: "Value classes (value class)", slide: "`value class` – a type without overhead", mode: "split", lesson: "nested-classes",
          code: `@JvmInline value class AccountId(val id: Long)

@JvmInline value class Cents(val amount: Long)

fun transfer(from: AccountId, to: AccountId, amount: Cents) { /* ... */ }

fun main() {
    transfer(AccountId(5000), AccountId(12), Cents(34))   // readable
    // transfer(Cents(34), AccountId(12), AccountId(5000))  // compilation error
}` },
        { n: 45, to: 46, section: "Going further", slide: "Adapter through inheritance → Adapter through inheritance – implementation", mode: "run", lesson: null,
          code: `interface LibType {
    fun f1()
    fun f2()
}
fun utility1(lt: LibType) {
    lt.f1()
    lt.f2()
}
fun utility2(lt: LibType) {
    lt.f2()
    lt.f1()
}

//sampleStart
open class MyClass {
    fun g() = println("g()")
    fun h() = println("h()")
}

fun useMyClass(mc: MyClass) {
    mc.g()
    mc.h()
}

class MyClassAdaptedForLib :
    MyClass(), LibType {
    override fun f1() = h()
    override fun f2() = g()
}

fun main() {
    val mc = MyClassAdaptedForLib()

    utility1(mc)     // h() g()
    utility2(mc)     // g() h()
    useMyClass(mc)   // g() h()
    // Prints in order: h() g() g() h() g() h()
}
//sampleEnd` },
        { n: 47, section: "Going further", slide: "Adapter through composition – when the class is not `open`", mode: "decl", lesson: null,
          code: `class MyClass {  // Not open!
    fun g() = println("g()")
    fun h() = println("h()")
}

fun useMyClass(mc: MyClass) {
    mc.g()
    mc.h()
}

fun main() {
    // try the code from the slide here
}` },
        { n: 48, section: "Going further", slide: "Adapter: why not extension functions?", mode: "decl", lesson: null,
          code: `class MyClass {  // Not open!
    fun g() = println("g()")
    fun h() = println("h()")
}

//sampleStart
fun MyClass.f1() = h()
fun MyClass.f2() = g()
// MyClass is still NOT
// a type of the interface

fun main() {
    // try the code from the slide here
}
//sampleEnd` },
        { n: 49, section: "Going further", slide: "Multi-level nesting", mode: "frag", lesson: null,
          code: `abstract class Cleanable(val id: String) {
    open val parts: List<Cleanable> = listOf()
    fun clean(): String { /* ... */ }
}

class House : Cleanable("House") {
    override val parts =
        listOf(Bedroom("Master"), Bedroom("Guest"))

    class Bedroom(id: String) : Cleanable(id) {
        override val parts =
            listOf(Closet(), Bathroom())

        class Closet : Cleanable("Closet")
        class Bathroom : Cleanable("Bathroom")
    }
}` },
        { n: 50, section: "Going further", slide: "Nested classes in interfaces", mode: "run", lesson: null,
          code: `interface Item {
    val type: Type
    data class Type(val type: String)
}

class Bolt(type: String) : Item {
    override val type = Item.Type(type)
}

fun main() {
    val items = listOf(
        Bolt("Slotted"),
        Bolt("Hex")
    )
    // [Type(type=Slotted), Type(type=Hex)]
}` },
        { n: 51, section: "Going further", slide: "Nested enumerations", mode: "decl", lesson: null,
          code: `class Ticket(
    val name: String,
    val seat: Seat = Seat.Coach
) {
    enum class Seat {
        Coach,
        Premium,
        Business,
        First
    }

    fun upgrade(): Ticket {
        val newSeat = Seat.entries[
            (seat.ordinal + 1)
                .coerceAtMost(Seat.First.ordinal)
        ]
        return Ticket(name, newSeat)
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 52, section: "Going further", slide: "Local classes", mode: "run", lesson: null,
          code: `fun localClasses() {
    open class Amphibian
    class Frog : Amphibian()
    val amphibian: Amphibian = Frog()
}

// To return an object of a local class,
// it has to be upcast
interface Amphibian

fun createAmphibian(): Amphibian {
    class Frog : Amphibian
    return Frog()
}

fun main() {
    val amphibian = createAmphibian()
    // We cannot cast back to Frog
}` },
        { n: 53, section: "Going further", slide: "`object`: a sharing example", mode: "frag", lesson: null,
          code: `// File 1: Definition
package objectsharing

object Shared {
    var i: Int = 0
}

// File 2: Usage
package objectshare1
import objectsharing.Shared

fun f() { Shared.i += 5 }

// File 3: Another usage
package objectshare2
import objectsharing.Shared

fun g() { Shared.i += 7 }

// Everyone works on the same state!` },
        { n: 54, section: "Going further", slide: "`object` expressions and variables from the enclosing scope", mode: "decl", lesson: null,
          code: `interface MouseListener {
    fun onClick()
    fun onHover()
}

//sampleStart
fun countClicks() {
    var clickCount = 0

    val listener = object : MouseListener {
        override fun onClick() {
            clickCount++  // Access to the variable!
            println("Clicks: $clickCount")
        }
        override fun onHover() {}
    }

    listener.onClick()  // "Clicks: 1"
    listener.onClick()  // "Clicks: 2"
}

fun main() {
    // try the code from the slide here
}
//sampleEnd` },
        { n: 55, section: "Going further", slide: "Multi-level inner classes", mode: "decl", lesson: null,
          code: `class Fruit {
    inner class Seed {
        inner class DNA {
            fun changeColor(color: String) {
                // Access to all levels!
                this@Seed.changeColor(color)
                this@Fruit.changeColor(color)
            }
            fun plant() {
                // Calls the one from Seed
                germinate()
                // Calls the one from Fruit
                absorbWater(10)
            }
        }
        fun germinate() {}
        fun changeColor(color: String) {}
    }
    fun absorbWater(amount: Int) {}
    fun changeColor(color: String) {}
}

fun main() {
    // try the code from the slide here
}` },
        { n: 56, section: "Going further", slide: "Extensions and inner classes", mode: "decl", lesson: null,
          code: `class Fruit {
    inner class Seed {
        inner class DNA {
            // An extension function for Int
            fun Int.grow() {
                // this refers to the Int
                this.toString()
                // Access to DNA
                this@DNA
                // Access to Seed
                this@Seed
                // Access to Fruit
                this@Fruit
            }
        }
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 57, section: "Going further", slide: "Data classes as inner classes", mode: "decl", lesson: null,
          code: `class Container {
    // ERROR! Data classes cannot be inner
    // inner data class Item(val value: Int)

    // This works - an ordinary inner class
    inner class Item(val value: Int) {
        fun access() = this@Container
    }

    // This works too - a data class as nested
    data class Data(val value: Int)
}

fun main() {
    // try the code from the slide here
}` },
        { n: 58, section: "Going further", slide: "Companion object: an example with a name", mode: "run", lesson: null,
          code: `class WithNamed {
    companion object Named {
        fun s() = "from Named"
    }
}

class WithDefault {
    companion object {
        fun s() = "from Default"
    }
}

fun main() {
    println(WithNamed.s())                // OK
    println(WithNamed.Named.s())          // OK

    println(WithDefault.s())              // OK
    println(WithDefault.Companion.s())    // OK - the default name
}` },
        { n: 59, section: "Going further", slide: "Extensions of companion objects", mode: "run", lesson: null,
          code: `class WithCompanion {
    companion object {
        val i = 3
        fun f() = i * 3
    }
}

// Extending the companion object!
fun WithCompanion.Companion.h() = f() * i

fun main() {
    println(WithCompanion.h())  // 27
}` },
        { n: 60, section: "Going further", slide: "A companion object that implements an interface (cont.)", mode: "run", lesson: null,
          code: `interface Factory<T> {
    fun create(): T
}

class Product {
    companion object : Factory<Product> {
        override fun create() = Product()
    }
}

fun <T> useFactory(factory: Factory<T>): T {
    return factory.create()
}

fun main() {
    val product = useFactory(Product)
    // Product.Companion is of type Factory<Product>
}` },
        { n: 61, section: "Going further", slide: "Companion object initialization", mode: "run", lesson: null,
          code: `class CompanionInit {
    companion object {
        init {
            println("Companion Constructor")
        }
    }
}

fun main() {
    println("Before")
    CompanionInit()
    println("After 1")
    CompanionInit()
    println("After 2")
}
// Output:
// Before
// Companion Constructor
// After 1
// After 2` },
        { n: 62, section: "Going further", slide: "Delegation in companion objects", mode: "run", lesson: null,
          code: `interface ZI {
    fun f(): String
    fun g(): String
}

class ZIClosed : ZI {
    override fun f() = "ZIClosed.f()"
    override fun g() = "ZIClosed.g()"
}

class ZIDelegation {
    companion object: ZI by ZIClosed()
    fun u() = println("\${f()} \${g()}")
}

fun main() {
    println(ZIDelegation.f())  // ZIClosed.f()
    ZIDelegation().u()  // ZIClosed.f() ZIClosed.g()
}` }
    ]
});
