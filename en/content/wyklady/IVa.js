// Wygenerowane przez PO_W/przyklady_strona_en.py – nie edytować ręcznie.
WYKLADY.push({
    id: "IVa",
    title: "The ins and outs of object-oriented programming in Kotlin I",
    examples: [
        { n: 1, section: "Interfaces", slide: "A basic interface example", mode: "decl", lesson: "interfaces",
          code: `interface Computer {
    fun prompt(): String
    fun calculateAnswer(): Int
}

class Desktop : Computer {
    override fun prompt() = "Hello!"
    override fun calculateAnswer() = 11
}

class DeepThought : Computer {
    override fun prompt() = "Thinking..."
    override fun calculateAnswer() = 42
}

fun main() {
    // try the code from the slide here
}` },
        { n: 2, section: "Interfaces", slide: "Properties in interfaces", mode: "decl", lesson: "interfaces",
          code: `interface Player {
    val symbol: Char
}

class Food : Player {
    override val symbol = '.'
}

class Robot : Player {
    override val symbol get() = 'R'
}

class Wall(override val symbol: Char) : Player

fun main() {
    // try the code from the slide here
}` },
        { n: 3, section: "Interfaces", slide: "Default implementations in interfaces", mode: "decl", lesson: "interfaces",
          code: `interface Device {
    val model: String
    val productionYear: Int

    fun overpriced() = model.startsWith("i")
    fun outdated() = productionYear < 2050
}

class MyDevice(
    override val model: String,
    override val productionYear: Int
): Device

fun main() {
    // try the code from the slide here
}` },
        { n: 4, section: "Interfaces", slide: "Multiple inheritance of interfaces", mode: "decl", lesson: "interfaces",
          code: `interface Animal
interface Mammal: Animal
interface AquaticAnimal: Animal

class Dolphin : Mammal, AquaticAnimal

fun main() {
    // try the code from the slide here
}` },
        { n: 5, section: "Interfaces", slide: "Signature collisions", mode: "decl", lesson: "interfaces",
          code: `interface A {
    fun f() = 1
    fun g() = "A.g"
}

interface B {
    fun f() = 2
    fun g() = "B.g"
}

class C : A, B {
    override fun f() = 0
    override fun g() = super<A>.g()
}

fun main() {
    // try the code from the slide here
}` },
        { n: 6, section: "Interfaces", slide: "Lambdas in a nutshell", mode: "wrap", lesson: "interfaces",
          code: `fun main() {
//sampleStart
val square: (Int) -> Int = { x -> x * x }
println(square(4))                       // 16

val names = listOf("Ala", "Ola", "Ewa")
names.forEach { println(it) }            // it -- the default name of the only parameter
println(names.filter { it.startsWith("A") })   // [Ala]
//sampleEnd
}` },
        { n: 7, section: "Interfaces", slide: "SAM (Single Abstract Method) interfaces", mode: "run", lesson: "interfaces",
          code: `fun interface Action {
    fun act()
}

fun delayAction(action: Action) {
    println("Delaying...")
    action.act()
}

fun main() {
    delayAction { println("Hey!") }  // SAM conversion
}` },
        { n: 8, section: "Constructors", slide: "Secondary constructors", mode: "decl", lesson: "constructors",
          code: `class WithSecondary(i: Int) {
    init {
        println("Primary: $i")
    }

    constructor(c: Char) : this(c - 'A') {
        println("Secondary: '$c'")
    }

    constructor(s: String) : this(s.first()) {
        println("Secondary: \\"$s\\"")
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 9, section: "Constructors", slide: "An example with many constructors", mode: "decl", lesson: "constructors",
          code: `enum class Material { Ceramic, Metal, Plastic }

class GardenItem(val name: String) {
    var material: Material = Material.Plastic

    constructor(name: String, material: Material)
        : this(name) {
        this.material = material
    }

    constructor(material: Material)
        : this("Strange Thing", material)
}

fun main() {
    // try the code from the slide here
}` },
        { n: 10, section: "Constructors", slide: "Default arguments instead of overloading", mode: "run", lesson: "constructors",
          code: `class Point(val x: Int = 0, val y: Int = 0)

fun main() {
    val p1 = Point()           // x = 0, y = 0
    val p2 = Point(5)          // x = 5, y = 0
    val p3 = Point(5, 10)      // x = 5, y = 10
    val p4 = Point(y = 10)     // x = 0, y = 10
}` },
        { n: 11, section: "Constructors", slide: "Default arguments seen from Java: `@JvmOverloads`", mode: "decl", lesson: "constructors",
          code: `class Point @JvmOverloads constructor(val x: Int = 0, val y: Int = 0)

@JvmOverloads
fun greet(name: String, greeting: String = "Hi") = "$greeting, $name!"

fun main() {
    // try the code from the slide here
}` },
        { n: 12, section: "Inheritance and base class initialization", slide: "Basic inheritance syntax", mode: "decl", lesson: "inheritance",
          code: `open class Base

class Derived : Base()

fun main() {
    // try the code from the slide here
}` },
        { n: 13, section: "Inheritance and base class initialization", slide: "Comparison: Java vs Kotlin", mode: "decl", lesson: "inheritance",
          code: `open class Animal  // must be open

class Dog : Animal()  // final by default

// class Puppy : Dog()  // ERROR! Dog is not open

fun main() {
    // try the code from the slide here
}` },
        { n: 14, section: "Inheritance and base class initialization", slide: "Example: a hierarchy of great apes", mode: "run", lesson: "inheritance",
          code: `open class GreatApe {
    val weight = 100.0
    val age = 12
}

open class Bonobo : GreatApe()
class Chimpanzee : GreatApe()
class BonoboB : Bonobo()

fun GreatApe.info() = "wt: $weight age: $age"

fun main() {
    println(Bonobo().info())      // "wt: 100.0 age: 12"
    println(Chimpanzee().info())  // "wt: 100.0 age: 12"
}` },
        { n: 15, section: "Inheritance and base class initialization", slide: "Overriding methods", mode: "decl", lesson: "inheritance",
          code: `open class GreatApe {
    protected var energy = 0
    open fun call() = "Hoo!"
    open fun eat() { energy += 10 }
}

class Bonobo : GreatApe() {
    override fun call() = "Eep!"
    override fun eat() {
        energy += 10
        super.eat()  // calls the base class version
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 16, section: "Inheritance and base class initialization", slide: "Initialization order", mode: "decl", lesson: "inheritance",
          code: `class Member(n: String) { init { println("Member $n") } }

open class Base {
    val a = Member("in Base")
    init { println("init Base") }
}
class Derived : Base() {
    val b = Member("in Derived")
    init { println("init Derived") }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 17, section: "Inheritance and base class initialization", slide: "Pitfall: an `open` method in the base constructor", mode: "run", lesson: "inheritance",
          code: `open class Base {
    init { println("init Base: \${describe()}") }
    open fun describe() = "Base"
}
class Derived(val dept: String) : Base() {
    val bonus = 1500.0
    override fun describe() = "Derived(dept=$dept, bonus=$bonus)"
}

fun main() { Derived("IT") }   // init Base: Derived(dept=null, bonus=0.0)` },
        { n: 18, section: "Inheritance and base class initialization", slide: "Passing arguments to the base constructor", mode: "run", lesson: "inheritance",
          code: `open class GreatApe(val weight: Double, val age: Int)

class Bonobo(weight: Double, age: Int)
    : GreatApe(weight, age)

class Chimpanzee(weight: Double, age: Int)
    : GreatApe(weight, age)

fun main() {
    val bonobo = Bonobo(110.0, 13)
    println("\${bonobo.weight} \${bonobo.age}")
}` },
        { n: 19, section: "Inheritance and base class initialization", slide: "Calling secondary constructors", mode: "frag", lesson: "inheritance",
          code: `open class House(
    val address: String,
    val state: String,
    val zip: String
) {
    constructor(fullAddress: String)
        : this(/* process fullAddress */)
}

class VacationHouse(
    address: String, state: String, zip: String,
    val startMonth: String, val endMonth: String
) : House(address, state, zip)` },
        { n: 20, section: "Inheritance and base class initialization", slide: "Secondary constructors in a derived class", mode: "run", lesson: "inheritance",
          code: `open class Base(val i: Int)

class Derived : Base {
    constructor(i: Int) : super(i)  // calls Base
    constructor() : this(9)         // calls Derived
}

fun main() {
    val d1 = Derived(11)  // d1.i == 11
    val d2 = Derived()    // d2.i == 9
}` },
        { n: 21, to: 22, section: "Inheritance and base class initialization", slide: "The Liskov substitution principle (LSP) → LSP – why `Square : Rectangle` breaks the principle", mode: "split", lesson: "inheritance",
          code: `open class Rectangle(open var width: Int, open var height: Int) {
    fun area() = width * height
}

class Square(side: Int) : Rectangle(side, side) {
    private var side = side                  // a square must remain a square
    override var width: Int
        get() = side
        set(v) { side = v }
    override var height: Int
        get() = side
        set(v) { side = v }
}

fun stretch(r: Rectangle) {
    r.width = 10
    r.height = 2
    check(r.area() == 20)   // for Rectangle: OK
}

fun main() {
    stretch(Rectangle(1, 1))    // OK
    stretch(Square(1))          // area() == 4 → IllegalStateException!
}` },
        { n: 23, section: "Inheritance and base class initialization", slide: "Check question: inheritance", mode: "split", lesson: "inheritance",
          code: `open class A { open fun f() = "A" }

class B : A() { override fun f() = "B" }

fun main() {
    val a: A = B()
    println(a.f())
}` },
        { n: 24, section: "Abstract classes", slide: "Basic syntax", mode: "decl", lesson: "inheritance",
          code: `abstract class WithProperty {
    abstract val x: Int
}

abstract class WithFunctions {
    abstract fun f(): Int
    abstract fun g(n: Double)
}

fun main() {
    // try the code from the slide here
}` },
        { n: 25, section: "Abstract classes", slide: "Implementing an abstract class", mode: "decl", lesson: "inheritance",
          code: `abstract class Animal {
    abstract val name: String
    abstract fun makeSound(): String

    fun describe() = "$name says: \${makeSound()}"
}

class Dog(override val name: String) : Animal() {
    override fun makeSound() = "Woof!"
}

class Cat(override val name: String) : Animal() {
    override fun makeSound() = "Meow"
}

fun main() {
    // try the code from the slide here
}` },
        { n: 26, section: "Abstract classes", slide: "Abstract classes with concrete methods", mode: "run", lesson: "inheritance",
          code: `abstract class Character(val name: String) {
    abstract fun play(): String

    // A concrete method
    fun introduce() = "I am $name"
}

class Warrior : Character("Warrior") {
    override fun play() = "Fight!"
}

fun main() {
    val warrior = Warrior()
    println(warrior.introduce())  // "I am Warrior"
    println(warrior.play())        // "Fight!"
}` },
        { n: 27, section: "Abstract classes", slide: "Comparison: Java vs Kotlin", mode: "decl", lesson: "inheritance",
          code: `abstract class Person(val name: String) {
    abstract fun getDescription(): String
}

fun main() {
    // try the code from the slide here
}` },
        { n: 28, to: 29, section: "Abstract classes", slide: "State in abstract classes → A hierarchy of abstract classes", mode: "decl", lesson: "inheritance",
          code: `abstract class BeverageContainer(val name: String) {
    protected var quantity: Int = 100

    abstract fun open(): String
    abstract fun recycle(): String

    fun drink(amount: Int) {
        quantity -= amount
        println("Remaining: $quantity")
    }
}

class SteelCan(name: String) : BeverageContainer(name) {
    override fun open() = "Pop Top"
    override fun recycle() = "Recycle Steel"
}

abstract class Bottle : BeverageContainer("Bottle") {
    override fun open() = "Remove Cap"
}

class GlassBottle : Bottle() {
    override fun recycle() = "Recycle Glass"
}

abstract class PlasticBottle : Bottle()

class PETBottle : PlasticBottle() {
    override fun recycle() = "Recycle PET"
}

fun main() {
    // try the code from the slide here
}` },
        { n: 30, section: "Abstract classes", slide: "Methods with an implementation that call abstract ones", mode: "split", lesson: "inheritance",
          code: `interface Parent {
    val ch: Char
    fun f(): Int
    fun g() = "ch = $ch; f() = \${f()}"
}

class Actual(override val ch: Char) : Parent {
    override fun f() = 17
}

fun main() {
    println(Actual('A').g())  // "ch = A; f() = 17"
}` },
        { n: 31, to: 32, section: "Abstract classes", slide: "The Template Method pattern → Template Method – what for?", mode: "split", lesson: "inheritance",
          code: `abstract class Exporter {
    // the template method (final by default)
    fun export(rows: List<List<String>>): String =
        header() + rows.joinToString("") { row(it) } + footer()

    protected abstract fun row(cells: List<String>): String  // mandatory step
    protected open fun header() = ""                         // hooks: optional
    protected open fun footer() = ""                         // steps
}

class CsvExporter : Exporter() {
    override fun row(cells: List<String>) = cells.joinToString(";") + "\\n"
}

class HtmlExporter : Exporter() {
    override fun header() = "<table>\\n"
    override fun row(cells: List<String>) =
        cells.joinToString("", "<tr>", "</tr>\\n") { "<td>$it</td>" }
    override fun footer() = "</table>"
}

fun main() {
    val rows = listOf(listOf("Coffee", "12.50"), listOf("Tea", "9.00"))
    println(CsvExporter().export(rows))    // Coffee;12.50 / Tea;9.00
    println(HtmlExporter().export(rows))   // <table> <tr><td>Coffee</td>... </table>
}` },
        { n: 33, to: 34, section: "Upcasting", slide: "A basic upcasting example → Using upcasting", mode: "run", lesson: "inheritance",
          code: `class Triangle : Shape {
    override fun draw() = "Triangle.draw"
    override fun erase() = "Triangle.erase"
}

//sampleStart
interface Shape {
    fun draw(): String
    fun erase(): String
}

class Circle : Shape {
    override fun draw() = "Circle.draw"
    override fun erase() = "Circle.erase"
}

class Square : Shape {
    override fun draw() = "Square.draw"
    override fun erase() = "Square.erase"
}

fun show(shape: Shape) {
    println("Show: \${shape.draw()}")
}

fun main() {
    val shapes = listOf(Circle(), Square(), Triangle())
    shapes.forEach(::show)
    // Show: Circle.draw
    // Show: Square.draw
    // Show: Triangle.draw
}
//sampleEnd` },
        { n: 35, section: "Upcasting", slide: "Losing information when upcasting", mode: "run", lesson: "inheritance",
          code: `interface Shape {
    fun draw(): String
    fun erase(): String
}

//sampleStart
class Circle : Shape {
    override fun draw() = "Circle.draw"
    override fun erase() = "Circle.erase"
    fun radius() = 5.0  // specific to Circle
}

fun processShape(shape: Shape) {
    println(shape.draw())  // OK
    // shape.radius()  // ERROR! Shape has no radius()
}

fun main() {
    val circle = Circle()
    println(circle.radius())  // OK - we see the type Circle
    processShape(circle)  // upcast to Shape
}
//sampleEnd` },
        { n: 36, section: "Upcasting", slide: "Upcasting in collections", mode: "run", lesson: "inheritance",
          code: `interface Pet {
    fun speak(): String
}

class Dog : Pet {
    override fun speak() = "Woof!"
    fun wagTail() = "Wagging..."
}

class Cat : Pet {
    override fun speak() = "Meow"
}

fun main() {
    val pets: List<Pet> = listOf(Dog(), Cat(), Dog())
    pets.forEach { println(it.speak()) }
    // Woof!
    // Meow
    // Woof!
}` },
        { n: 37, section: "Upcasting", slide: "Variance: is a `List<Circle>` a `List<Shape>`?", mode: "wrap", lesson: "inheritance",
          code: `interface Shape {
    fun draw(): String
    fun erase(): String
}
class Circle : Shape {
    override fun draw() = "Circle.draw"
    override fun erase() = "Circle.erase"
    fun radius() = 5.0  // specific to Circle
}

fun main() {
//sampleStart
val circles: List<Circle> = listOf(Circle(), Circle())
val shapes: List<Shape> = circles              // OK

val mCircles: MutableList<Circle> = mutableListOf(Circle())
// val mShapes: MutableList<Shape> = mCircles  // compilation error!
// mShapes.add(Square())                       // ...this would break the list of circles
//sampleEnd
}` },
        { n: 38, section: "Upcasting", slide: "Variance: `out` and `in`", mode: "decl", lesson: "inheritance",
          code: `interface Producer<out T> { fun produce(): T }        // T only as output
interface Consumer<in T>  { fun consume(item: T) }    // T only as input

fun main() {
    // try the code from the slide here
}` },
        { n: 39, section: "Upcasting", slide: "Comparison with Java: explicit vs implicit", mode: "split", lesson: "inheritance",
          code: `open class Animal

class Dog : Animal()

fun process(animal: Animal) { }

fun main() {
    val dog = Dog()
    process(dog)  // implicit upcast
    val animal: Animal = dog  // implicit upcast
}` },
        { n: 40, section: "Upcasting", slide: "Upcasting and extension functions", mode: "decl", lesson: "inheritance",
          code: `open class Animal
class Dog : Animal()
class Cat : Animal()

fun Dog.sound() = "Woof!"
fun Cat.sound() = "Meow"

fun makeSound(animal: Animal) {
    // animal.sound()  // ERROR! Extension functions
                       // are not polymorphic
}

fun main() {
    // try the code from the slide here
}` },
        { n: 41, section: "Upcasting", slide: "When to use upcasting?", mode: "decl", lesson: "inheritance",
          code: `interface Drawable {
    fun draw()
}

fun render(items: List<Drawable>) {
    items.forEach { it.draw() }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 42, section: "Upcasting", slide: "Check question: variance", mode: "frag", lesson: "inheritance",
          code: `val a: List<Shape> = listOf<Circle>()
val b: MutableList<Shape> = mutableListOf<Circle>()` },
        { n: 43, section: "Polymorphism", slide: "A basic polymorphism example", mode: "run", lesson: "inheritance",
          code: `open class Pet {
    open fun speak() = "Pet"
}

class Dog : Pet() {
    override fun speak() = "Bark!"
}

class Cat : Pet() {
    override fun speak() = "Meow"
}

fun talk(pet: Pet) = pet.speak()

fun main() {
    println(talk(Dog()))  // "Bark!"
    println(talk(Cat()))  // "Meow"
}` },
        { n: 44, to: 46, section: "Polymorphism", slide: "A complex example: a fantasy game (1) → A complex example: a fantasy game (2) → Polymorphic calls", mode: "run", lesson: "inheritance",
          code: `abstract class Character(val name: String) {
    abstract fun play(): String
}

interface Fighter {
    fun fight() = "Fight!"
}

interface Magician {
    fun doMagic() = "Magic!"
}

class Warrior : Character("Warrior"), Fighter {
    override fun play() = fight()
}

open class Elf(name: String = "Elf") : Character(name), Magician {
    override fun play() = doMagic()
}

class FightingElf : Elf("FightingElf"), Fighter {
    override fun play() = super.play() + fight()
}

fun Character.playTurn() =
    println("$name: \${play()}")

fun main() {
    val characters: List<Character> = listOf(
        Warrior(), Elf(), FightingElf()
    )

    characters.forEach { it.playTurn() }
    // Warrior: Fight!
    // Elf: Magic!
    // FightingElf: Magic!Fight!
}` },
        { n: 47, section: "Polymorphism", slide: "Problem: type checking instead of polymorphism", mode: "decl", lesson: "inheritance",
          code: `interface Shape
class Circle : Shape
class Square : Shape

//sampleStart
fun turn(shape: Shape): String = when(shape) {
    is Circle -> "Circle: Rotate"
    is Square -> "Square: Rotate"
    else -> ""
}

fun main() {
    // try the code from the slide here
}
//sampleEnd` },
        { n: 48, to: 49, section: "Polymorphism", slide: "Problem: type checking instead of polymorphism → Polymorphism and extensibility", mode: "run", lesson: "inheritance",
          code: `interface Shape {
    fun turn(): String
}

class Circle : Shape { override fun turn() = "Circle: Rotate" }
class Square : Shape { override fun turn() = "Square: Rotate" }

fun turn(shape: Shape) = shape.turn()

class Triangle : Shape {
    override fun turn() = "Triangle: Rotate"
}

fun main() {
    val shapes = listOf(Circle(), Square(), Triangle())
    shapes.forEach { println(it.turn()) }
    // automatically works for Triangle!
}` },
        { n: 50, section: "Polymorphism", slide: "Polymorphism in practice", mode: "decl", lesson: "inheritance",
          code: `interface Renderer {
    fun render(text: String)
}

class ConsoleRenderer : Renderer {
    override fun render(text: String) =
        println("Console: $text")
}

class HTMLRenderer : Renderer {
    override fun render(text: String) =
        println("<p>$text</p>")
}

fun display(renderer: Renderer, message: String) {
    renderer.render(message)
}

fun main() {
    // try the code from the slide here
}` },
        { n: 51, section: "Polymorphism", slide: "Overloading vs overriding", mode: "split", lesson: "inheritance",
          code: `open class Animal { open fun sound() = "..." }

class Dog : Animal() { override fun sound() = "Woof" }

fun label(a: Animal) = "animal"

fun label(d: Dog) = "dog"

fun main() {
    val a: Animal = Dog()
    println(label(a))     // animal -- overloading
    println(a.sound())    // Woof   -- overriding
}` },
        { n: 52, section: "Polymorphism", slide: "The cost of polymorphism", mode: "decl", lesson: "inheritance",
          code: `open class Base {
    open fun method() { }
}

class Derived : Base() {              // classes are final by default
    override fun method() { }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 53, section: "Composition", slide: "A basic composition example", mode: "decl", lesson: "composition",
          code: `interface Building
interface Kitchen

interface House : Building {
    val kitchen: Kitchen
}

fun main() {
    // try the code from the slide here
}` },
        { n: 54, section: "Composition", slide: "A basic composition example", mode: "decl", lesson: "composition",
          code: `interface Building
interface Kitchen

//sampleStart
interface House : Building {
    val kitchens: List<Kitchen>  // many kitchens
}

fun main() {
    // try the code from the slide here
}
//sampleEnd` },
        { n: 55, to: 56, section: "Composition", slide: "Composition in practice: a car → A car as a composition", mode: "run", lesson: "composition",
          code: `class Engine {
    fun start() = println("Engine start")
    fun stop() = println("Engine stop")
}

class Wheel {
    fun inflate(psi: Int) = println("Inflate($psi)")
}

class Window(val side: String) {
    fun rollUp() = println("$side window up")
}

class Door(val side: String) {
    val window = Window(side)
    fun open() = println("$side door open")
}

class Car {
    val engine = Engine()
    val wheels = List(4) { Wheel() }
    val leftDoor = Door("left")
    val rightDoor = Door("right")
}

fun main() {
    val car = Car()
    car.leftDoor.open()
    car.rightDoor.window.rollUp()
    car.wheels[0].inflate(72)
    car.engine.start()
}` },
        { n: 57, section: "Composition", slide: "Hiding the implementation through composition", mode: "decl", lesson: "composition",
          code: `class Features {
    fun f1() = "feature1"
    fun f2() = "feature2"
}

class Form {
    private val features = Features()

    fun operation1() = features.f2() + features.f1()
    fun operation2() = features.f1() + features.f2()
}

fun main() {
    // try the code from the slide here
}` },
        { n: 58, section: "Composition", slide: "Coming up: class delegation", mode: "frag", lesson: "composition",
          code: `class ExplicitControls : Controls {
    private val controls = SpaceShipControls()
    override fun forward(velocity: Int) = controls.forward(velocity)
    override fun back(velocity: Int) = controls.back(velocity)
    // ... and so on for every method of the interface
}` },
        { n: 59, section: "Composition", slide: "The Strategy pattern: composing behaviors", mode: "run", lesson: "composition",
          code: `interface Logger {
    fun log(msg: String)
}

class ConsoleLogger : Logger {
    override fun log(msg: String) = println(msg)
}

class Service(private val logger: Logger) {
    fun process(data: String) {
        logger.log("Processing: $data")
        // ...
    }
}

fun main() {
    val service = Service(ConsoleLogger())
    service.process("data")
}` },
        { n: 60, section: "Composition", slide: "Strategy with a lambda", mode: "run", lesson: "composition",
          code: `// On the site, files live in memory: the Kotlin Playground server does not allow writing to disk.
val files = mutableMapOf("Results.txt" to "Results\\n# ok\\n", "trace.txt" to "main -> f -> g\\n")

class File(val name: String) {
    fun exists() = name in files
    fun length() = (files[name] ?: "").length.toLong()
    fun readText() = files[name] ?: throw java.io.FileNotFoundException(name)
    fun writeText(text: String) { files[name] = text }
    fun appendText(text: String) { files[name] = (files[name] ?: "") + text; println("[$name] $text") }
    fun bufferedReader() = readText().reader().buffered()
}

//sampleStart
class Service(private val log: (String) -> Unit) {
    fun process(data: String) {
        log("Processing: $data")
    }
}

fun main() {
    Service { println(it) }.process("a")            // to the console
    Service { File("log.txt").appendText(it) }.process("b")  // to a file
}
//sampleEnd` },
        { n: 61, section: "Composition", slide: "The Command pattern", mode: "frag", lesson: "composition",
          code: `interface Command {
    val label: String
    fun execute()
}

class AddProductCommand(private val service: ProductService) : Command {
    override val label = "Add product"
    override fun execute() { /* read the data, service.add(...) */ }
}

class ListProductsCommand(private val service: ProductService) : Command {
    override val label = "Show products"
    override fun execute() = service.all().forEach(::println)
}` },
        { n: 62, section: "Composition", slide: "Command: a menu made of objects", mode: "decl", lesson: "composition",
          code: `interface Command {
    val label: String
    fun execute()
}

//sampleStart
class Menu(private val commands: List<Command>) {
    fun run() {
        while (true) {
            commands.forEachIndexed { i, c -> println("\${i + 1}. \${c.label}") }
            println("0. Exit")
            val choice = readLine()?.toIntOrNull() ?: continue
            if (choice == 0) return
            commands.getOrNull(choice - 1)?.execute() ?: println("Unknown option")
        }
    }
}

fun main() {
    // try the code from the slide here
}
//sampleEnd` },
        { n: 63, section: "Composition", slide: "Command with a lambda", mode: "frag", lesson: "composition",
          code: `data class MenuItem(val label: String, val action: () -> Unit)

val items = listOf(
    MenuItem("Show products") { service.all().forEach(::println) },
    MenuItem("Clear screen") { repeat(30) { println() } },
)
items[0].action()      // executing the command` },
        { n: 64, to: 65, section: "Composition", slide: "The Repository pattern → Repository: application layers", mode: "split", lesson: "composition",
          code: `data class Product(val id: Int, val name: String)

interface ProductRepository {        // a “collection” of domain objects
    fun findById(id: Int): Product?
    fun findAll(): List<Product>
    fun save(p: Product): Product
    fun delete(id: Int): Boolean
}

class InMemoryProductRepository : ProductRepository {
    private val items = mutableMapOf<Int, Product>()
    override fun findById(id: Int) = items[id]
    override fun findAll() = items.values.toList()
    override fun save(p: Product): Product { items[p.id] = p; return p }
    override fun delete(id: Int) = items.remove(id) != null
}

class ProductService(private val repo: ProductRepository) {
    fun all() = repo.findAll()
    fun add(p: Product) = repo.save(p)
    fun rename(id: Int, newName: String): Product {
        require(newName.isNotBlank()) { "Empty name" }
        val p = repo.findById(id)
            ?: throw NoSuchElementException("No product $id")
        return repo.save(p.copy(name = newName))
    }
}

fun main() {
    val service = ProductService(InMemoryProductRepository())  // or a file, DB...
}` },
        { n: 66, section: "Going further", slide: "Abstraction in interfaces: `abstract` is redundant", mode: "decl", lesson: null,
          code: `interface Redundant {
    abstract val x: Int        // redundant
    abstract fun f(): Int      // redundant
    abstract fun g(n: Double)  // redundant
}

interface Removed {
    val x: Int        // the same as above
    fun f(): Int
    fun g(n: Double)
}

fun main() {
    // try the code from the slide here
}` }
    ]
});
