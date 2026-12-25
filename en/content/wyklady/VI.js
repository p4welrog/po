// Wygenerowane przez PO_W/przyklady_strona_en.py – nie edytować ręcznie.
WYKLADY.push({
    id: "VI",
    title: "Language tools and course synthesis",
    examples: [
        { n: 1, section: "Scope functions", slide: "Problem: a repeated name", mode: "split", lesson: "scope-functions",
          code: `class Report(
    var title: String = "",
    val lines: MutableList<String> = mutableListOf(),
) {
    fun render() = (listOf(title) + lines).joinToString("\\n")
}

fun main() {
    val report = Report()
    report.title = "Report"
    report.lines += "a"
    report.lines += "b"
    println(report.render())
}` },
        { n: 2, section: "Scope functions", slide: "`apply` and `also` – return the object", mode: "wrap", lesson: "scope-functions",
          code: `class Report(
    var title: String = "",
    val lines: MutableList<String> = mutableListOf(),
) {
    fun render() = (listOf(title) + lines).joinToString("\\n")
}

fun main() {
//sampleStart
val r = Report().apply {
    title = "Report"              // this.title -- the receiver as this
    lines += "a"
}

val list = mutableListOf(1, 2).also {
    println("list: $it")          // the object as it
}
//sampleEnd
}` },
        { n: 3, section: "Scope functions", slide: "`let`, `run`, `with` – return the result of the block", mode: "wrap", lesson: "scope-functions",
          code: `class Report(
    var title: String = "",
    val lines: MutableList<String> = mutableListOf(),
) {
    fun render() = (listOf(title) + lines).joinToString("\\n")
}

fun main() {
//sampleStart
val name: String? = "Coffee"
val len = name?.let { it.length } ?: 0                   // 6

val text = Report().run {
    title = "Report"
    lines += "a"
    println(render())                      // the result of the block
}

val s = with(StringBuilder()) {
    append("x"); append("y"); toString()    // "xy"
}
//sampleEnd
}` },
        { n: 4, section: "Scope functions", slide: "Pitfalls", mode: "decl", lesson: "scope-functions",
          code: `class Order(val id: Int) {
    fun copyTo(other: Order) = other.apply {
        println(id)               // whose id? -- other.id, not this.id!
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 5, section: "Scope functions", slide: "Check question: scope functions", mode: "wrap", lesson: "scope-functions",
          code: `fun main() {
//sampleStart
val x = "abc".also { it.uppercase() }.let { it + "!" }
println(x)
//sampleEnd
}` },
        { n: 6, section: "Delegated properties", slide: "The idea: a property delegates `get` and `set`", mode: "decl", lesson: "delegated-properties",
          code: `import kotlin.properties.ReadWriteProperty
import kotlin.reflect.KProperty
class NonNegative(private var value: Double) :
        ReadWriteProperty<Any?, Double> {
    init { require(value >= 0) { "negative value: $value" } }
    override fun getValue(thisRef: Any?, property: KProperty<*>) = value
    override fun setValue(thisRef: Any?, property: KProperty<*>, value: Double) {
        require(value >= 0) { "\${property.name} cannot be negative: $value" }
        this.value = value
    }
}

//sampleStart
class Employee(salary: Double) {
    var salary by NonNegative(salary)
}

fun main() {
    // try the code from the slide here
}
//sampleEnd` },
        { n: 7, section: "Delegated properties", slide: "The idea: a property delegates `get` and `set`", mode: "frag", lesson: "delegated-properties",
          code: `private val salary$delegate = NonNegative(salary)
var salary: Double
    get() = salary$delegate.getValue(this, ::salary)
    set(v) { salary$delegate.setValue(this, ::salary, v) }` },
        { n: 8, section: "Delegated properties", slide: "Your own delegate: validation in one place", mode: "decl", lesson: "delegated-properties",
          code: `import kotlin.properties.ReadWriteProperty
import kotlin.reflect.KProperty

//sampleStart
class NonNegative(private var value: Double) :
        ReadWriteProperty<Any?, Double> {
    init { require(value >= 0) { "negative value: $value" } }
    override fun getValue(thisRef: Any?, property: KProperty<*>) = value
    override fun setValue(thisRef: Any?, property: KProperty<*>, value: Double) {
        require(value >= 0) { "\${property.name} cannot be negative: $value" }
        this.value = value
    }
}

class Employee(salary: Double, bonus: Double) {
    var salary by NonNegative(salary)
    var bonus by NonNegative(bonus)
}
// Employee(5000.0, 0.0).bonus = -1.0  →  bonus cannot be negative: -1.0

fun main() {
    // try the code from the slide here
}
//sampleEnd` },
        { n: 9, section: "Delegated properties", slide: "`observable` and `vetoable`", mode: "split", lesson: "delegated-properties",
          code: `import kotlin.properties.Delegates

//sampleStart
class Thermostat {
    var target: Double by Delegates.observable(20.0) { _, old, new ->
        println("temperature: $old -> $new")
    }
    var limit: Int by Delegates.vetoable(10) { _, _, new -> new in 0..30 }
}

fun main() {
    val t = Thermostat()
    t.target = 22.5        // temperature: 20.0 -> 22.5
    t.limit = 50           // rejected -- limit is still 10
    t.limit = 25           // accepted
}
//sampleEnd` },
        { n: 10, section: "Delegated properties", slide: "Properties from a map", mode: "split", lesson: "delegated-properties",
          code: `class User(map: Map<String, Any?>) {
    val name: String by map
    val age: Int by map
}

fun main() {
    val u = User(mapOf("name" to "Ala", "age" to 21))
    println("\${u.name} \${u.age}")          // Ala 21
}` },
        { n: 11, section: "Initialization: constructor, lateinit, lazy", slide: "`lateinit` – the check and the exception", mode: "split", lesson: "delegated-properties",
          code: `class Service {
    lateinit var repo: MutableList<String>
    fun ready() = ::repo.isInitialized
}

fun main() {
    val s = Service()
    println(s.ready())        // false
    try {
        println(s.repo.size)           // UninitializedPropertyAccessException
    } catch (e: UninitializedPropertyAccessException) {
        println(e.message)    // lateinit property repo has not been initialized
    }
    s.repo = mutableListOf()
    println(s.ready())        // true
}` },
        { n: 12, section: "Initialization: constructor, lateinit, lazy", slide: "`by lazy` – computing on first use", mode: "split", lesson: "delegated-properties",
          code: `class Config {
    val settings: Map<String, String> by lazy {
        println("loading configuration")
        mapOf("lang" to "en")
    }
}

fun main() {
    val c = Config()
    println("created")
    println(c.settings["lang"])     // loading configuration, en
    println(c.settings["lang"])     // en -- the block is not executed a second time
}` },
        { n: 13, section: "Operator conventions in your own types", slide: "Your own container: `get`, `set`, `contains`", mode: "split", lesson: "operators",
          code: `data class Cell(val row: Int, val col: Int)

class Board(val rows: Int, val cols: Int) {
    private val data = Array(rows) { CharArray(cols) { '.' } }
    operator fun get(r: Int, c: Int) = data[r][c]
    operator fun set(r: Int, c: Int, v: Char) { data[r][c] = v }
    operator fun contains(cell: Cell) =
        cell.row in 0 until rows && cell.col in 0 until cols
}

fun main() {
    val b = Board(2, 3)
    b[0, 1] = 'X'                 // b.set(0, 1, 'X')
    println(b[0, 1])              // X
    println(Cell(2, 0) in b)      // false
}` },
        { n: 14, section: "Operator conventions in your own types", slide: "The `for` loop: `iterator`", mode: "frag", lesson: "operators",
          code: `class Board(val rows: Int, val cols: Int) : Iterable<Cell> {
    // ... as before
    override operator fun iterator(): Iterator<Cell> = iterator {
        for (r in 0 until rows) for (c in 0 until cols) yield(Cell(r, c))
    }
}

for (cell in b) if (b[cell.row, cell.col] == 'X') println(cell)
// Cell(row=0, col=1)
println(b.count())            // 6 -- Iterable gives count, filter, map...` },
        { n: 15, section: "Operator conventions in your own types", slide: "`invoke`: a Command called like a function", mode: "split", lesson: "operators",
          code: `interface Command { operator fun invoke() }

class Greet(private val name: String) : Command {
    override fun invoke() = println("Hi, $name!")
}

fun main() {
    val cmd: Command = Greet("Ola")
    cmd()                         // Hi, Ola!  -- that is, cmd.invoke()
}` },
        { n: 16, section: "Operator conventions in your own types", slide: "`componentN` without a `data class`", mode: "split", lesson: "operators",
          code: `class Range2(val from: Int, val to: Int) {
    operator fun component1() = from
    operator fun component2() = to
}

fun main() {
    val (a, z) = Range2(3, 7)
    println("$a..$z")             // 3..7
}` },
        { n: 17, section: "Operator conventions in your own types", slide: "Check question: conventions", mode: "frag", lesson: "operators",
          code: `val book = library["978-83"]
if (book in library) for (b in library) println(b)` }
    ]
});
