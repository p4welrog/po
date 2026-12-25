LESSONS.push({
    id: "testing",
    track: "oop",
    title: "Unit testing",
    lecture: "V",
    labs: "lab 9, lab 10, project",
    atom: ["Unit Testing"],
    intro: "A unit test is a short function that runs a piece of code and checks the result. Instead of printing “OK” and watching the console, you use assertions from the `kotlin.test` library, and a tool (Gradle, IntelliJ) runs all the tests and shows which ones failed. In tests, dependencies such as a sensor or a database are replaced with simple stand-ins.",
    java: `// ThermostatTest.java (JUnit 5; classes Thermostat, Sensor, Heater as alongside)
import static org.junit.jupiter.api.Assertions.*;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

interface Sensor { double read(); }
interface Heater { void turnOn(); void turnOff(); }

class Thermostat {
    private final Sensor sensor;
    private final Heater heater;
    private final double target;

    Thermostat(Sensor sensor, Heater heater, double target) {
        if (target < 5.0 || target > 30.0)
            throw new IllegalArgumentException("Temperature out of range: " + target);
        this.sensor = sensor;
        this.heater = heater;
        this.target = target;
    }

    void tick() {
        double t = sensor.read();
        if (t < target - 0.5) heater.turnOn();
        else if (t > target + 0.5) heater.turnOff();
    }
}

class FakeSensor implements Sensor {
    double value = 20.0;
    @Override public double read() { return value; }
}

class FakeHeater implements Heater {
    final List<String> calls = new ArrayList<>();
    @Override public void turnOn() { calls.add("on"); }
    @Override public void turnOff() { calls.add("off"); }
}

class ThermostatTest {
    private FakeSensor sensor;
    private FakeHeater heater;

    @BeforeEach                                  // kotlin.test: @BeforeTest
    void setUp() {
        sensor = new FakeSensor();
        heater = new FakeHeater();
    }

    @Test
    @DisplayName("cold - turns heating on")      // Java has no names with spaces
    void coldTurnsHeatingOn() {
        sensor.value = 18.0;
        new Thermostat(sensor, heater, 21.0).tick();
        assertEquals(List.of("on"), heater.calls);
    }

    @Test
    @DisplayName("warm - turns heating off")
    void warmTurnsHeatingOff() {
        sensor.value = 23.0;
        new Thermostat(sensor, heater, 21.0).tick();
        assertEquals(List.of("off"), heater.calls);
    }

    @Test
    @DisplayName("within tolerance - does nothing")
    void withinToleranceDoesNothing() {
        sensor.value = 21.4;
        new Thermostat(sensor, heater, 21.0).tick();
        assertTrue(heater.calls.isEmpty());
    }

    @Test
    @DisplayName("target out of range - exception")
    void targetOutOfRangeThrows() {
        assertThrows(IllegalArgumentException.class,     // kotlin.test: assertFailsWith
            () -> new Thermostat(sensor, heater, 40.0));
    }
}`,
    kt: `@Retention(AnnotationRetention.RUNTIME) @Target(AnnotationTarget.FUNCTION)
annotation class Test
@Retention(AnnotationRetention.RUNTIME) @Target(AnnotationTarget.FUNCTION)
annotation class BeforeTest

// A simplified equivalent of kotlin.test, so that the tests can run in the browser.
// In a Gradle project, use this instead: import kotlin.test.*
fun assertEquals(expected: Any?, actual: Any?, message: String? = null) {
    if (expected != actual)
        throw AssertionError((message?.let { "$it: " } ?: "") + "expected <$expected>, got <$actual>")
}
fun assertTrue(actual: Boolean, message: String? = null) {
    if (!actual) throw AssertionError(message ?: "expected true")
}
fun assertFalse(actual: Boolean, message: String? = null) {
    if (actual) throw AssertionError(message ?: "expected false")
}
inline fun <reified T : Throwable> assertFailsWith(block: () -> Unit): T {
    try {
        block()
    } catch (e: Throwable) {
        if (e is T) return e
        throw AssertionError("expected \${T::class.java.simpleName}, got \${e::class.java.simpleName}")
    }
    throw AssertionError("expected \${T::class.java.simpleName}, but the code did not throw anything")
}
fun runTests(testClass: Class<*>) {
    val methods = testClass.methods
    val tests = methods.filter { it.isAnnotationPresent(Test::class.java) }.sortedBy { it.name }
    val setUps = methods.filter { it.isAnnotationPresent(BeforeTest::class.java) }
    var passed = 0
    for (test in tests) {
        val instance = testClass.getDeclaredConstructor().newInstance()   // a fresh object for every test
        try {
            for (s in setUps) s.invoke(instance)
            test.invoke(instance)
            passed++
            println("✓ \${test.name}")
        } catch (e: java.lang.reflect.InvocationTargetException) {
            println("✗ \${test.name}: \${e.cause?.message}")
        }
    }
    println("Passed: $passed of \${tests.size}")
}

//sampleStart
// Tests/ThermostatTest.kt  (in a project: code in src/main/kotlin, tests in src/test/kotlin)

interface Sensor { fun read(): Double }
interface Heater { fun turnOn(); fun turnOff() }

class Thermostat(private val sensor: Sensor, private val heater: Heater, val target: Double) {
    init { require(target in 5.0..30.0) { "Temperature out of range: $target" } }

    fun tick() {
        val t = sensor.read()
        when {
            t < target - 0.5 -> heater.turnOn()
            t > target + 0.5 -> heater.turnOff()
        }
    }
}

// fake dependencies: simple classes instead of a real sensor and heater
class FakeSensor(var value: Double = 20.0) : Sensor {
    override fun read() = value
}
class FakeHeater : Heater {
    val calls = mutableListOf<String>()
    override fun turnOn() { calls += "on" }
    override fun turnOff() { calls += "off" }
}

class ThermostatTest {
    private lateinit var sensor: FakeSensor
    private lateinit var heater: FakeHeater

    @BeforeTest                                 // before every test: a fresh state
    fun setUp() {
        sensor = FakeSensor()
        heater = FakeHeater()
    }

    @Test
    fun \`cold - turns heating on\`() {
        sensor.value = 18.0                     // Arrange
        Thermostat(sensor, heater, 21.0).tick() // Act
        assertEquals(listOf("on"), heater.calls) // Assert
    }

    @Test
    fun \`warm - turns heating off\`() {
        sensor.value = 23.0
        Thermostat(sensor, heater, 21.0).tick()
        assertEquals(listOf("off"), heater.calls)
    }

    @Test
    fun \`within tolerance - does nothing\`() {
        sensor.value = 21.4
        Thermostat(sensor, heater, 21.0).tick()
        assertTrue(heater.calls.isEmpty())
    }

    @Test
    fun \`target out of range - exception\`() {
        assertFailsWith<IllegalArgumentException> { Thermostat(sensor, heater, 40.0) }
    }
}

fun main() = runTests(ThermostatTest::class.java)   // in a project, Gradle or IntelliJ runs the tests
//sampleEnd`,
    changes: [
        "A test is a method with the `@Test` annotation in a test class. In a Gradle project it lives in `src/test/kotlin`, and `build.gradle.kts` needs `testImplementation(kotlin(\"test\"))`. You run the tests with `./gradlew test` or the green arrow in IntelliJ.",
        "On this page a simplified equivalent of `kotlin.test` and the function `runTests` are hidden above the code, because the browser does not run Gradle. The tests themselves look exactly as in a project; there, `import kotlin.test.*` takes the place of the hidden code.",
        "Assertions: `assertEquals(expected, actual)`, `assertTrue`, `assertFalse`, `assertNull`, `assertFailsWith<ExceptionType> { ... }`. In JUnit 5 (Java) these are `assertEquals`, `assertTrue`, `assertThrows`.",
        "You can write the name of a test in backticks, with spaces, as in the example alongside. The test report then says straight away which behavior failed. In Java, `@DisplayName` gives a similar effect.",
        "`@BeforeTest` (`@BeforeEach` in JUnit 5) is called before every test. Every test gets a fresh object of the test class and does not depend on other tests or on their order.",
        "The AAA layout of a test: prepare (Arrange), run (Act), check (Assert).",
        "A dependency described by an interface (`Sensor`, `Heater`) lets you substitute a fake in a test: a simple class that returns a fixed value and records the calls. The MockK library creates such stand-ins automatically (example below)."
    ],
    traps: [
        { text: "A test without assertions always passes. Check that the test is able to fail: break the code for a moment and see whether the test detects it." },
        { text: "Tests that depend on each other (one leaves data behind, another uses it) pass or fail depending on the order in which they run. Prepare shared state in `@BeforeTest`." },
        { text: "Do not test the menu and `println`. Test the logic (calculations, validation, decisions), and keep input and output in a separate class." },
        { text: "Compare `Double` numbers with a tolerance: `assertEquals(0.3, 0.1 + 0.2, absoluteTolerance = 1e-9)`. Without it the test fails, because 0.1 + 0.2 is 0.30000000000000004." },
        { text: "Do not mock data classes or the class under test. A mock replaces only dependencies; the code under test should really run." }
    ],
    extras: [
        {
            lang: "kt",
            title: "MockK: a mock instead of a handwritten fake",
            text: "In a Gradle project (with MockK among the dependencies), instead of writing `FakeSensor` and `FakeHeater` you can create them with one line. `every { ... } returns ...` sets what the mock returns, and `verify` checks whether and how many times a method was called. This code cannot be run in the browser; it was checked in a Gradle project with MockK 1.14.11.",
            code: `// src/test/kotlin/ThermostatMockTest.kt
// build.gradle.kts: testImplementation("io.mockk:mockk:1.14.11")
import io.mockk.*
import kotlin.test.*

class ThermostatMockTest {
    @Test
    fun \`cold - heater gets exactly one turnOn command\`() {
        val sensor = mockk<Sensor>()                 // mock: a stand-in without code
        every { sensor.read() } returns 18.0         // stub: what it should return
        val heater = mockk<Heater>(relaxed = true)   // relaxed: Unit methods do nothing

        Thermostat(sensor, heater, 21.0).tick()

        verify(exactly = 1) { heater.turnOn() }      // checking the calls
        verify(exactly = 0) { heater.turnOff() }
    }

    @Test
    fun \`invalid target - sensor is not read at all\`() {
        val sensor = mockk<Sensor>()
        val heater = mockk<Heater>()

        assertFailsWith<IllegalArgumentException> { Thermostat(sensor, heater, 40.0) }

        verify { sensor wasNot Called }
    }
}`
        },
        {
            lang: "py",
            title: "unittest and Mock",
            text: "Python has testing in its standard library: a class inheriting from `unittest.TestCase`, methods starting with `test_`, and `setUp` before every test. `unittest.mock.Mock` is the equivalent of `mockk`: `return_value` sets the result, and `assert_called_once()` checks the calls.",
            code: `import unittest
from unittest.mock import Mock

class Thermostat:
    def __init__(self, sensor, heater, target):
        if not 5.0 <= target <= 30.0:
            raise ValueError(f"Temperature out of range: {target}")
        self.sensor, self.heater, self.target = sensor, heater, target

    def tick(self):
        t = self.sensor.read()
        if t < self.target - 0.5:
            self.heater.turn_on()
        elif t > self.target + 0.5:
            self.heater.turn_off()

class ThermostatTest(unittest.TestCase):
    def setUp(self):                         # like @BeforeTest
        self.sensor = Mock()                 # a Mock accepts any call
        self.heater = Mock()

    def test_cold_turns_heating_on(self):
        self.sensor.read.return_value = 18.0       # like every { ... } returns
        Thermostat(self.sensor, self.heater, 21.0).tick()
        self.heater.turn_on.assert_called_once()   # like verify(exactly = 1)
        self.heater.turn_off.assert_not_called()

    def test_target_out_of_range(self):
        with self.assertRaises(ValueError):        # like assertFailsWith
            Thermostat(self.sensor, self.heater, 40.0)

if __name__ == "__main__":
    unittest.main()                          # result: Ran 2 tests ... OK`
        }
    ],
    exercise: {
        task: "Run the tests: one of them fails. Find the bug in the function `isLeap` and fix it so that all three tests pass. Do not change the tests.",
        expected: "✓ 1900 is not a leap year\n✓ 2000 is a leap year\n✓ 2024 is a leap year\nPassed: 3 of 3",
        starter: `@Retention(AnnotationRetention.RUNTIME) @Target(AnnotationTarget.FUNCTION)
annotation class Test
@Retention(AnnotationRetention.RUNTIME) @Target(AnnotationTarget.FUNCTION)
annotation class BeforeTest

// A simplified equivalent of kotlin.test, so that the tests can run in the browser.
// In a Gradle project, use this instead: import kotlin.test.*
fun assertEquals(expected: Any?, actual: Any?, message: String? = null) {
    if (expected != actual)
        throw AssertionError((message?.let { "$it: " } ?: "") + "expected <$expected>, got <$actual>")
}
fun assertTrue(actual: Boolean, message: String? = null) {
    if (!actual) throw AssertionError(message ?: "expected true")
}
fun assertFalse(actual: Boolean, message: String? = null) {
    if (actual) throw AssertionError(message ?: "expected false")
}
inline fun <reified T : Throwable> assertFailsWith(block: () -> Unit): T {
    try {
        block()
    } catch (e: Throwable) {
        if (e is T) return e
        throw AssertionError("expected \${T::class.java.simpleName}, got \${e::class.java.simpleName}")
    }
    throw AssertionError("expected \${T::class.java.simpleName}, but the code did not throw anything")
}
fun runTests(testClass: Class<*>) {
    val methods = testClass.methods
    val tests = methods.filter { it.isAnnotationPresent(Test::class.java) }.sortedBy { it.name }
    val setUps = methods.filter { it.isAnnotationPresent(BeforeTest::class.java) }
    var passed = 0
    for (test in tests) {
        val instance = testClass.getDeclaredConstructor().newInstance()   // a fresh object for every test
        try {
            for (s in setUps) s.invoke(instance)
            test.invoke(instance)
            passed++
            println("✓ \${test.name}")
        } catch (e: java.lang.reflect.InvocationTargetException) {
            println("✗ \${test.name}: \${e.cause?.message}")
        }
    }
    println("Passed: $passed of \${tests.size}")
}

//sampleStart
// A leap year: divisible by 4 but not by 100, unless it is divisible by 400.
// Run the tests, find the bug in isLeap and fix it (do not change the tests).
fun isLeap(year: Int) = year % 4 == 0 && year % 100 != 0

class LeapTest {
    @Test
    fun \`2024 is a leap year\`() = assertTrue(isLeap(2024))

    @Test
    fun \`1900 is not a leap year\`() = assertFalse(isLeap(1900))

    @Test
    fun \`2000 is a leap year\`() = assertTrue(isLeap(2000), "2000 is divisible by 400")
}

fun main() = runTests(LeapTest::class.java)
//sampleEnd`,
        solution: `@Retention(AnnotationRetention.RUNTIME) @Target(AnnotationTarget.FUNCTION)
annotation class Test
@Retention(AnnotationRetention.RUNTIME) @Target(AnnotationTarget.FUNCTION)
annotation class BeforeTest

// A simplified equivalent of kotlin.test, so that the tests can run in the browser.
// In a Gradle project, use this instead: import kotlin.test.*
fun assertEquals(expected: Any?, actual: Any?, message: String? = null) {
    if (expected != actual)
        throw AssertionError((message?.let { "$it: " } ?: "") + "expected <$expected>, got <$actual>")
}
fun assertTrue(actual: Boolean, message: String? = null) {
    if (!actual) throw AssertionError(message ?: "expected true")
}
fun assertFalse(actual: Boolean, message: String? = null) {
    if (actual) throw AssertionError(message ?: "expected false")
}
inline fun <reified T : Throwable> assertFailsWith(block: () -> Unit): T {
    try {
        block()
    } catch (e: Throwable) {
        if (e is T) return e
        throw AssertionError("expected \${T::class.java.simpleName}, got \${e::class.java.simpleName}")
    }
    throw AssertionError("expected \${T::class.java.simpleName}, but the code did not throw anything")
}
fun runTests(testClass: Class<*>) {
    val methods = testClass.methods
    val tests = methods.filter { it.isAnnotationPresent(Test::class.java) }.sortedBy { it.name }
    val setUps = methods.filter { it.isAnnotationPresent(BeforeTest::class.java) }
    var passed = 0
    for (test in tests) {
        val instance = testClass.getDeclaredConstructor().newInstance()   // a fresh object for every test
        try {
            for (s in setUps) s.invoke(instance)
            test.invoke(instance)
            passed++
            println("✓ \${test.name}")
        } catch (e: java.lang.reflect.InvocationTargetException) {
            println("✗ \${test.name}: \${e.cause?.message}")
        }
    }
    println("Passed: $passed of \${tests.size}")
}

//sampleStart
// A leap year: divisible by 4 but not by 100, unless it is divisible by 400.
fun isLeap(year: Int) = year % 4 == 0 && (year % 100 != 0 || year % 400 == 0)

class LeapTest {
    @Test
    fun \`2024 is a leap year\`() = assertTrue(isLeap(2024))

    @Test
    fun \`1900 is not a leap year\`() = assertFalse(isLeap(1900))

    @Test
    fun \`2000 is a leap year\`() = assertTrue(isLeap(2000), "2000 is divisible by 400")
}

fun main() = runTests(LeapTest::class.java)
//sampleEnd`
    },
    cheats: [
        { from: "java", src: "@Test  (JUnit 5)", kt: "@Test  (kotlin.test)", note: "" },
        { from: "java", src: "@BeforeEach", kt: "@BeforeTest", note: "" },
        { from: "java", src: "assertThrows(X.class, () -> ...)", kt: "assertFailsWith<X> { ... }", note: "" },
        { from: "java", src: "@DisplayName(\"test description\")", kt: "fun `test description`()", note: "a name with spaces" },
        { from: "java", src: "Mockito.mock(Heater.class)", kt: "mockk<Heater>()", note: "MockK" },
        { from: "java", src: "when(s.read()).thenReturn(18.0)", kt: "every { s.read() } returns 18.0", note: "MockK" },
        { from: "java", src: "verify(heater).turnOn()", kt: "verify { heater.turnOn() }", note: "MockK" },
        { from: "py", src: "class T(unittest.TestCase):", kt: "class T { @Test fun ... }", note: "" },
        { from: "py", src: "self.assertEqual(a, b)", kt: "assertEquals(a, b)", note: "" },
        { from: "py", src: "with self.assertRaises(ValueError):", kt: "assertFailsWith<IllegalArgumentException> { ... }", note: "" },
        { from: "py", src: "unittest.mock.Mock()", kt: "mockk<T>()", note: "" }
    ],
    keywords: "tests testing unit test kotlin.test JUnit assertEquals assertFailsWith BeforeTest Gradle MockK mock fake stub verify every AAA unittest"
});
