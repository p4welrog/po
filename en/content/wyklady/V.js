// Wygenerowane przez PO_W/przyklady_strona_en.py – nie edytować ręcznie.
WYKLADY.push({
    id: "V",
    title: "Preventing failures",
    examples: [
        { n: 1, section: "Exception handling", slide: "A hierarchy of custom exceptions", mode: "decl", lesson: "exceptions",
          code: `open class OrderException(
    message: String
) : Exception(message)

class InvalidQuantityException(
    val quantity: Int
) : OrderException("Invalid quantity: $quantity")

class OutOfStockException(
    val product: String
) : OrderException("Out of stock: $product")

fun main() {
    // try the code from the slide here
}` },
        { n: 2, section: "Exception handling", slide: "Catching custom exceptions", mode: "frag", lesson: "exceptions",
          code: `try {
    placeOrder(product, quantity)
} catch (e: InvalidQuantityException) {  // a subclass -- must come first
    println("Correct the quantity: \${e.quantity}")
} catch (e: OrderException) {            // other order errors
    println(e.message)
}` },
        { n: 3, section: "Exception handling", slide: "`try` and `throw` as expressions", mode: "frag", lesson: "exceptions",
          code: `fun parseOrNull(s: String): Int? =
    try {
        s.toInt()
    } catch (e: NumberFormatException) {
        null
    }

val percentage =
    if (number in 0..100) number
    else throw IllegalArgumentException("Out of range: $number")` },
        { n: 4, section: "Exception handling", slide: "`Result` and `runCatching`", mode: "split", lesson: "exceptions",
          code: `fun parse(s: String): Result<Int> = runCatching { s.toInt() }

fun main() {
    val r = parse("42x")
    println(r.isFailure)                 // true
    println(r.getOrNull())               // null
    println(r.getOrElse { 0 })           // 0
    r.onFailure { println("Error: \${it.message}") }
}` },
        { n: 5, section: "Exception handling", slide: "Check question: `try` as an expression", mode: "split", lesson: "exceptions",
          code: `fun f(): Int =
    try { "12x".toInt() }
    catch (e: NumberFormatException) { -1 }
    finally { println("finally") }

fun main() {
    println(f())
}` },
        { n: 6, section: "Check instructions", slide: "`require()` – preconditions", mode: "decl", lesson: "failures",
          code: `data class Month(val monthNumber: Int) {
    init {
        require(monthNumber in 1..12) {
            "Month out of range: $monthNumber"
        }
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 7, section: "Check instructions", slide: "`require()` – example of use", mode: "decl", lesson: "failures",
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
fun getTrace(fileName: String): String {
    require(fileName.isNotEmpty()) {
        "File name cannot be empty"
    }
    val file = File(fileName)
    require(file.exists()) { "$fileName doesn't exist" }
    require(file.length() > 0) { "$fileName is empty" }
    return file.readText()
}

fun main() {
    // try the code from the slide here
}
//sampleEnd` },
        { n: 8, section: "Check instructions", slide: "`requireNotNull()` – checking for null", mode: "decl", lesson: "failures",
          code: `fun notNull(n: Int?): Int {
    requireNotNull(n) {
        "Argument cannot be null"
    }
    return n * 9  // n is now non-nullable
}

fun main() {
    // try the code from the slide here
}` },
        { n: 9, section: "Check instructions", slide: "`check()` – postconditions", mode: "frag", lesson: "failures",
          code: `fun createResultFile(create: Boolean) {
    if (create)
        resultFile.writeText("Results\\n# ok")
    // ... other execution paths
    check(resultFile.exists()) {
        "\${resultFile.name} doesn't exist!"
    }
}` },
        { n: 10, section: "Check instructions", slide: "`assert()` in Kotlin and Java", mode: "frag", lesson: "failures",
          code: `assert(x >= 0) // Requires the -ea flag` },
        { n: 11, section: "The Nothing type", slide: "Example: an infinite loop", mode: "decl", lesson: "failures",
          code: `fun infinite(): Nothing {
    while (true) {}
}

fun main() {
    // try the code from the slide here
}` },
        { n: 12, section: "The Nothing type", slide: "`TODO()` – a practical use", mode: "decl", lesson: "failures",
          code: `fun later(s: String): String = TODO("later()")

fun later2(s: String): Int = TODO()

fun main() {
    // try the code from the slide here
}` },
        { n: 13, section: "The Nothing type", slide: "Helper functions with `Nothing`", mode: "decl", lesson: "failures",
          code: `fun fail(i: Int): Nothing =
    throw Exception("fail($i)")

fun main() {
    // try the code from the slide here
}` },
        { n: 14, to: 15, section: "The Nothing type", slide: "`Nothing` in conditional expressions → The Elvis operator and `Nothing`", mode: "decl", lesson: "failures",
          code: `class BadData(m: String) : Exception(m)

fun checkObject(obj: Any?): String =
    if (obj is String)
        obj
    else
        throw BadData("Needs String, got $obj")

fun failWithBadData(obj: Any?): Nothing =
    throw BadData("Needs String, got $obj")

fun checkObject2(obj: Any?): String =
    (obj as? String) ?: failWithBadData(obj)

fun main() {
    // try the code from the slide here
}` },
        { n: 16, section: "The Nothing type", slide: "`error()` – a built-in function with `Nothing`", mode: "decl", lesson: "failures",
          code: `class Address(val city: String)
class Company(val address: Address?)

fun printCity(company: Company) {
    val address = company.address ?: error("No address")
    println(address.city)   // address: Address, not Address?
}

fun main() {
    // try the code from the slide here
}` },
        { n: 17, section: "The Nothing type", slide: "`Nothing?` – nullable `Nothing`", mode: "wrap", lesson: "failures",
          code: `fun main() {
//sampleStart
val none: Nothing? = null
var nullableString: String? = null
nullableString = "abc"
nullableString = none  // OK!
//sampleEnd
}` },
        { n: 18, section: "The Nothing type", slide: "`Nothing` in collections", mode: "wrap", lesson: "failures",
          code: `fun main() {
//sampleStart
val listNone: List<Nothing?> = listOf(null)
val ints: List<Int?> = listOf(null)  // OK
//sampleEnd
}` },
        { n: 19, section: "The Nothing type", slide: "Check question: `Nothing`", mode: "frag", lesson: "failures",
          code: `val name = user?.name ?: error("No user")` },
        { n: 20, section: "Resource cleanup", slide: "The traditional approach – `finally`", mode: "decl", lesson: "failures",
          code: `fun checkValue(value: Int) {
    try {
        println(value)
        if (value <= 0)
            throw IllegalArgumentException(
                "value must be positive: $value")
    } finally {
        println("In finally clause for $value")
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 21, section: "Resource cleanup", slide: "Kotlin: `use()` – an elegant solution", mode: "wrap", lesson: "failures",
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

fun main() {
//sampleStart
val first = File("Results.txt")
    .bufferedReader()
    .use { it.readLines().first() }
//sampleEnd
}` },
        { n: 22, section: "Resource cleanup", slide: "Your own class with `AutoCloseable`", mode: "run", lesson: "failures",
          code: `class Usable : AutoCloseable {
    fun func() = println("func()")
    override fun close() = println("close()")
}

fun main() {
    Usable().use { it.func() }
    // Prints: func(), then close()
}` },
        { n: 23, section: "Resource cleanup", slide: "How does `use()` work?", mode: "decl", lesson: "failures",
          code: `inline fun <T : AutoCloseable?, R> T.use(block: (T) -> R): R {
    try {
        return block(this)
    } finally {
        this?.close()
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 24, section: "Resource cleanup", slide: "The same pattern in the standard library", mode: "frag", lesson: "failures",
          code: `// the number of non-blank lines; the file is closed automatically
val n = File("data.txt").useLines { lines ->
    lines.count { it.isNotBlank() }
}

// the lock is released even when an exception is thrown
val lock = ReentrantLock()
lock.withLock {
    // critical section
}` },
        { n: 25, section: "Resource cleanup", slide: "Comparison: Kotlin vs Java", mode: "frag", lesson: "failures",
          code: `file.bufferedReader().use { reader ->
    reader.readLines().forEach { println(it) }
}` },
        { n: 26, section: "Logging", slide: "Kotlin: kotlin-logging", mode: "frag", lesson: "failures",
          code: `import io.github.oshai.kotlinlogging.KotlinLogging

private val logger = KotlinLogging.logger {}` },
        { n: 27, section: "Logging", slide: "Kotlin: kotlin-logging", mode: "frag", lesson: "failures",
          code: `fun main() {
    logger.trace { "Hello, Kotlin Logging!" }
    logger.debug { "Hello, Kotlin Logging!" }
    logger.info { "Hello, Kotlin Logging!" }
    logger.warn { "Hello, Kotlin Logging!" }
    logger.error { "Hello, Kotlin Logging!" }
}` },
        { n: 28, section: "Logging", slide: "Project: `System.Logger` in Kotlin", mode: "frag", lesson: "failures",
          code: `private val log = System.getLogger("shop.ProductService")

class ProductService(private val repo: ProductRepository) {
    fun delete(id: Int): Boolean {
        val ok = repo.delete(id)
        if (ok) log.log(System.Logger.Level.INFO, "Deleted product $id")
        else log.log(System.Logger.Level.WARNING, "No product $id")
        return ok
    }
}
// an unexpected exception -- together with the stack trace:
// log.log(System.Logger.Level.ERROR, "Unexpected error", e)` },
        { n: 29, section: "Logging", slide: "Project: logging to a file", mode: "run", lesson: "failures",
          code: `import java.util.logging.*

//sampleStart
fun configureLogging() {
    val root = Logger.getLogger("")
    root.handlers.forEach { root.removeHandler(it) }    // nothing to the console
    root.addHandler(FileHandler("app.log", true).apply { // true = append
        formatter = SimpleFormatter()                     // text instead of XML
    })
    root.level = Level.INFO
}

fun main() {
    configureLogging()           // once, at the start of the program
    // ... menu
}
//sampleEnd` },
        { n: 30, section: "Logging", slide: "Best practices", mode: "frag", lesson: "failures",
          code: `  logger.debug { "User $userId logged in" }
  logger.error(ex) { "Database connection failed" }
  ` },
        { n: 31, section: "Logging", slide: "Best practices", mode: "frag", lesson: "failures",
          code: `  logger.debug { "Complex: \${expensiveOperation()}" }
  ` },
        { n: 32, section: "Unit testing", slide: "From manual tests to `kotlin.test`", mode: "frag", lesson: "testing",
          code: `test("1/2 + 1/3", Fraction(5, 6), Fraction(1, 2) + Fraction(1, 3))  // OK / ERROR` },
        { n: 33, section: "Unit testing", slide: "From manual tests to `kotlin.test`", mode: "frag", lesson: "testing",
          code: `class FractionTest {
    @Test
    fun \`one half plus one third is five sixths\`() {
        assertEquals(Fraction(5, 6), Fraction(1, 2) + Fraction(1, 3))
    }
}` },
        { n: 34, section: "Unit testing", slide: "Tests in a Gradle project", mode: "frag", lesson: "testing",
          code: `dependencies {
    testImplementation(kotlin("test"))
}
tasks.test {
    useJUnitPlatform()          // kotlin.test on the JVM runs on JUnit 5
}` },
        { n: 35, section: "Unit testing", slide: "Basic assertions – `kotlin.test`", mode: "frag", lesson: "testing",
          code: `import kotlin.test.*

assertEquals(expected, actual, message)
assertNotEquals(expected, actual)
assertTrue(condition, message)
assertFalse(condition, message)
assertNull(value)
assertNotNull(value)
assertFails { /* code */ }
assertFailsWith<ExceptionType> { /* code */ }` },
        { n: 36, section: "Unit testing", slide: "The `@Test` annotation", mode: "frag", lesson: "testing",
          code: `typealias Test = org.junit.jupiter.api.Test` },
        { n: 37, section: "Unit testing", slide: "Test names with spaces", mode: "frag", lesson: "testing",
          code: `@Test
fun \`should calculate correct sum\`() {
    assertEquals(5, calculator.add(2, 3))
}

@Test
fun \`should throw on division by zero\`() {
    assertFailsWith<ArithmeticException> {
        calculator.divide(10, 0)
    }
}` },
        { n: 38, section: "Unit testing", slide: "Parameterized tests", mode: "frag", lesson: "testing",
          code: `  @ParameterizedTest
  @ValueSource(ints = [1, 2, 3, 4, 5])
  fun \`is positive\`(n: Int) {
      assertTrue(isPositive(n))
  }
  ` },
        { n: 39, section: "Unit testing", slide: "Preparation and cleanup (setup, teardown)", mode: "frag", lesson: "testing",
          code: `class ProductServiceTest {
    private lateinit var repo: InMemoryProductRepository
    private lateinit var service: ProductService

    @BeforeTest                        // JUnit 5: @BeforeEach
    fun setUp() {
        repo = InMemoryProductRepository()
        service = ProductService(repo)
    }

    @AfterTest                         // JUnit 5: @AfterEach
    fun tearDown() {
        // cleanup, e.g. deleting a temporary file
    }
}` },
        { n: 40, section: "Unit testing", slide: "Testing exceptions – Kotlin", mode: "decl", lesson: "testing",
          code: `import kotlin.math.*

//sampleStart
fun safeSqrt(x: Double): Double {
    require(x >= 0) { "x must be non-negative: $x" }
    return sqrt(x)
}

fun main() {
    // try the code from the slide here
}
//sampleEnd` },
        { n: 41, section: "Unit testing", slide: "Testing exceptions – Kotlin", mode: "frag", lesson: "testing",
          code: `@Test
fun \`should throw for negative input\`() {
    assertFailsWith<IllegalArgumentException> { safeSqrt(-1.0) }
}` },
        { n: 42, section: "Unit testing", slide: "Example: a helper function", mode: "frag", lesson: "testing",
          code: `fun makeLearner(
    id: Int,
    language: Language = Kotlin,
    name: String = "Test Name $id",
    surname: String = "Test Surname $id"
) = Learner(id, name, surname, language)

@Test
fun \`single Learner\`() {
    val learner = makeLearner(10, Java)
    assertEquals("Test Name 10", learner.name)
}` },
        { n: 43, section: "Unit testing", slide: "Recap: service and repository (IVa, simplified)", mode: "decl", lesson: "testing",
          code: `data class Product(val id: Int, val name: String)

interface ProductRepository {
    fun findById(id: Int): Product?
    fun save(p: Product): Product
}

class ProductService(private val repo: ProductRepository) {
    fun rename(id: Int, newName: String): Product {
        require(newName.isNotBlank()) { "Empty name" }
        val p = repo.findById(id)
            ?: throw NoSuchElementException("No product $id")
        return repo.save(p.copy(name = newName))
    }
}

fun main() {
    // try the code from the slide here
}` },
        { n: 44, section: "Unit testing", slide: "Fake: a test double written by hand", mode: "frag", lesson: "testing",
          code: `class FakeProductRepository : ProductRepository {
    private val items = mutableMapOf<Int, Product>()
    override fun findById(id: Int) = items[id]
    override fun save(p: Product): Product { items[p.id] = p; return p }
}

@Test
fun \`renaming saves the product\`() {
    val repo = FakeProductRepository().apply { save(Product(1, "Coffee")) }
    ProductService(repo).rename(1, "Tea")
    assertEquals("Tea", repo.findById(1)?.name)
}` },
        { n: 45, section: "Unit testing", slide: "MockK: the first mock", mode: "frag", lesson: "testing",
          code: `// build.gradle.kts
dependencies {
    testImplementation(kotlin("test"))
    testImplementation("io.mockk:mockk:1.14.11")
}` },
        { n: 46, section: "Unit testing", slide: "MockK: the first mock", mode: "frag", lesson: "testing",
          code: `import io.mockk.*
import kotlin.test.*

class ProductServiceTest {
    @Test
    fun \`renaming returns the saved product\`() {
        val repo = mockk<ProductRepository>()                      // a mock of the interface
        every { repo.findById(1) } returns Product(1, "Coffee")    // stub: the answer
        every { repo.save(any()) } answers { firstArg() }          // return the argument

        val result = ProductService(repo).rename(1, "Tea")

        assertEquals("Tea", result.name)
    }
}` },
        { n: 47, section: "Unit testing", slide: "MockK: verifying calls", mode: "frag", lesson: "testing",
          code: `@Test
fun \`no product -- nothing is saved\`() {
    val repo = mockk<ProductRepository>()
    every { repo.findById(99) } returns null

    assertFailsWith<NoSuchElementException> { ProductService(repo).rename(99, "X") }

    verify(exactly = 1) { repo.findById(99) }
    verify(exactly = 0) { repo.save(any()) }        // save must not have been called
}

@Test
fun \`empty name -- the repository is not used\`() {
    val repo = mockk<ProductRepository>()
    assertFailsWith<IllegalArgumentException> { ProductService(repo).rename(1, " ") }
    verify { repo wasNot Called }
}` },
        { n: 48, section: "Unit testing", slide: "MockK: capturing arguments, and exceptions", mode: "frag", lesson: "testing",
          code: `@Test
fun \`the saved product has the new name and the same id\`() {
    val repo = mockk<ProductRepository>()
    val saved = slot<Product>()                    // a “container” for the argument
    every { repo.findById(1) } returns Product(1, "Coffee")
    every { repo.save(capture(saved)) } answers { saved.captured }

    ProductService(repo).rename(1, "Tea")

    assertEquals(Product(1, "Tea"), saved.captured)
}

@Test
fun \`a save error is passed on\`() {
    val repo = mockk<ProductRepository>()
    every { repo.findById(1) } returns Product(1, "Coffee")
    every { repo.save(any()) } throws IllegalStateException("Disk full")

    assertFailsWith<IllegalStateException> {
        ProductService(repo).rename(1, "Tea")
    }
}` },
        { n: 49, section: "Unit testing", slide: "The AAA pattern", mode: "frag", lesson: "testing",
          code: `@Test
fun \`should apply 10 percent discount\`() {
    // Arrange (Given)
    val cart = Cart(discount = 0.10)
    cart.add(Product("Book", 100.0))

    // Act (When)
    val total = cart.calculateTotal()

    // Assert (Then)
    assertEquals(90.0, total)
}` },
        { n: 50, section: "Unit testing", slide: "Check question: tests with MockK", mode: "frag", lesson: "testing",
          code: `val repo = mockk<ProductRepository>()
assertFailsWith<IllegalArgumentException> { ProductService(repo).rename(1, " ") }
verify { repo wasNot Called }` }
    ]
});
