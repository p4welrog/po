LESSONS.push({
    id: "testing",
    track: "oop",
    title: "Testy jednostkowe",
    lecture: "V",
    labs: "lab 9, lab 10, projekt",
    atom: ["Unit Testing"],
    intro: "Test jednostkowy to krótka funkcja, która uruchamia fragment kodu i sprawdza wynik. Zamiast wypisywać „OK” i oglądać konsolę, używa się asercji z biblioteki `kotlin.test`, a narzędzie (Gradle, IntelliJ) uruchamia wszystkie testy i pokazuje, które nie przeszły. Zależności, takie jak czujnik czy baza danych, zastępuje się w testach prostymi zastępnikami.",
    java: `// ThermostatTest.java (JUnit 5; klasy Thermostat, Sensor, Heater jak obok)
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
            throw new IllegalArgumentException("Temperatura spoza zakresu: " + target);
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
    @DisplayName("zimno - włącza grzanie")       // Java nie ma nazw ze spacjami
    void coldTurnsHeatingOn() {
        sensor.value = 18.0;
        new Thermostat(sensor, heater, 21.0).tick();
        assertEquals(List.of("on"), heater.calls);
    }

    @Test
    @DisplayName("ciepło - wyłącza grzanie")
    void warmTurnsHeatingOff() {
        sensor.value = 23.0;
        new Thermostat(sensor, heater, 21.0).tick();
        assertEquals(List.of("off"), heater.calls);
    }

    @Test
    @DisplayName("w granicach tolerancji - nic nie robi")
    void withinToleranceDoesNothing() {
        sensor.value = 21.4;
        new Thermostat(sensor, heater, 21.0).tick();
        assertTrue(heater.calls.isEmpty());
    }

    @Test
    @DisplayName("temperatura spoza zakresu - wyjątek")
    void targetOutOfRangeThrows() {
        assertThrows(IllegalArgumentException.class,     // kotlin.test: assertFailsWith
            () -> new Thermostat(sensor, heater, 40.0));
    }
}`,
    kt: `@Retention(AnnotationRetention.RUNTIME) @Target(AnnotationTarget.FUNCTION)
annotation class Test
@Retention(AnnotationRetention.RUNTIME) @Target(AnnotationTarget.FUNCTION)
annotation class BeforeTest

// Uproszczony odpowiednik kotlin.test, żeby testy dało się uruchomić w przeglądarce.
// W projekcie Gradle zamiast tego: import kotlin.test.*
fun assertEquals(expected: Any?, actual: Any?, message: String? = null) {
    if (expected != actual)
        throw AssertionError((message?.let { "$it: " } ?: "") + "oczekiwano <$expected>, jest <$actual>")
}
fun assertTrue(actual: Boolean, message: String? = null) {
    if (!actual) throw AssertionError(message ?: "oczekiwano true")
}
fun assertFalse(actual: Boolean, message: String? = null) {
    if (actual) throw AssertionError(message ?: "oczekiwano false")
}
inline fun <reified T : Throwable> assertFailsWith(block: () -> Unit): T {
    try {
        block()
    } catch (e: Throwable) {
        if (e is T) return e
        throw AssertionError("oczekiwano \${T::class.java.simpleName}, jest \${e::class.java.simpleName}")
    }
    throw AssertionError("oczekiwano wyjątku \${T::class.java.simpleName}, a kod nie rzucił żadnego")
}
fun runTests(testClass: Class<*>) {
    val methods = testClass.methods
    val tests = methods.filter { it.isAnnotationPresent(Test::class.java) }.sortedBy { it.name }
    val setUps = methods.filter { it.isAnnotationPresent(BeforeTest::class.java) }
    var passed = 0
    for (test in tests) {
        val instance = testClass.getDeclaredConstructor().newInstance()   // świeży obiekt dla każdego testu
        try {
            for (s in setUps) s.invoke(instance)
            test.invoke(instance)
            passed++
            println("✓ \${test.name}")
        } catch (e: java.lang.reflect.InvocationTargetException) {
            println("✗ \${test.name}: \${e.cause?.message}")
        }
    }
    println("Zaliczone: $passed z \${tests.size}")
}

//sampleStart
// Testy/ThermostatTest.kt  (w projekcie: kod w src/main/kotlin, testy w src/test/kotlin)

interface Sensor { fun read(): Double }
interface Heater { fun turnOn(); fun turnOff() }

class Thermostat(private val sensor: Sensor, private val heater: Heater, val target: Double) {
    init { require(target in 5.0..30.0) { "Temperatura spoza zakresu: $target" } }

    fun tick() {
        val t = sensor.read()
        when {
            t < target - 0.5 -> heater.turnOn()
            t > target + 0.5 -> heater.turnOff()
        }
    }
}

// zastępniki (fake) zależności: proste klasy zamiast prawdziwego czujnika i pieca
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

    @BeforeTest                                 // przed każdym testem: świeży stan
    fun setUp() {
        sensor = FakeSensor()
        heater = FakeHeater()
    }

    @Test
    fun \`zimno - włącza grzanie\`() {
        sensor.value = 18.0                     // Arrange
        Thermostat(sensor, heater, 21.0).tick() // Act
        assertEquals(listOf("on"), heater.calls) // Assert
    }

    @Test
    fun \`ciepło - wyłącza grzanie\`() {
        sensor.value = 23.0
        Thermostat(sensor, heater, 21.0).tick()
        assertEquals(listOf("off"), heater.calls)
    }

    @Test
    fun \`w granicach tolerancji - nic nie robi\`() {
        sensor.value = 21.4
        Thermostat(sensor, heater, 21.0).tick()
        assertTrue(heater.calls.isEmpty())
    }

    @Test
    fun \`temperatura spoza zakresu - wyjątek\`() {
        assertFailsWith<IllegalArgumentException> { Thermostat(sensor, heater, 40.0) }
    }
}

fun main() = runTests(ThermostatTest::class.java)   // w projekcie testy uruchamia Gradle lub IntelliJ
//sampleEnd`,
    changes: [
        "Test to metoda z adnotacją `@Test` w klasie testowej. W projekcie Gradle leży w `src/test/kotlin`, a w `build.gradle.kts` potrzebne jest `testImplementation(kotlin(\"test\"))`. Testy uruchamia `./gradlew test` albo zielona strzałka w IntelliJ.",
        "Na tej stronie nad kodem ukryty jest uproszczony odpowiednik `kotlin.test` i funkcja `runTests`, bo przeglądarka nie uruchamia Gradle. Same testy wyglądają dokładnie tak jak w projekcie; tam zamiast ukrytego kodu jest `import kotlin.test.*`.",
        "Asercje: `assertEquals(oczekiwane, faktyczne)`, `assertTrue`, `assertFalse`, `assertNull`, `assertFailsWith<Wyjątek> { ... }`. W JUnit 5 (Java) odpowiednio `assertEquals`, `assertTrue`, `assertThrows`.",
        "Nazwę testu można zapisać w odwrotnych apostrofach, ze spacjami, tak jak w przykładzie obok. Wtedy raport z testów od razu mówi, jakie zachowanie zawiodło. W Javie podobny efekt daje `@DisplayName`.",
        "`@BeforeTest` (w JUnit 5 `@BeforeEach`) wywołuje się przed każdym testem. Każdy test dostaje świeży obiekt klasy testowej i nie zależy od innych testów ani od ich kolejności.",
        "Układ testu AAA: przygotuj (Arrange), wykonaj (Act), sprawdź (Assert).",
        "Zależność opisana interfejsem (`Sensor`, `Heater`) pozwala w teście podstawić zastępnik (fake): prostą klasę, która zwraca ustaloną wartość i zapisuje wywołania. Biblioteka MockK tworzy takie zastępniki automatycznie (przykład niżej)."
    ],
    traps: [
        { text: "Test bez asercji zawsze przechodzi. Sprawdź, czy test potrafi się nie udać: zepsuj na chwilę kod i zobacz, czy test to wykryje." },
        { text: "Testy zależne od siebie (jeden zostawia dane, drugi z nich korzysta) przechodzą lub nie zależnie od kolejności uruchamiania. Wspólny stan przygotowuj w `@BeforeTest`." },
        { text: "Nie testuj menu i `println`. Testuj logikę (obliczenia, walidację, decyzje), a wejście i wyjście trzymaj w osobnej klasie." },
        { text: "Liczby `Double` porównuj z tolerancją: `assertEquals(0.3, 0.1 + 0.2, absoluteTolerance = 1e-9)`. Bez niej test nie przejdzie, bo 0.1 + 0.2 to 0.30000000000000004." },
        { text: "Nie mockuj klas danych ani testowanej klasy. Mock zastępuje tylko zależności, a testowany kod ma działać naprawdę." }
    ],
    extras: [
        {
            lang: "kt",
            title: "MockK: mock zamiast ręcznego zastępnika",
            text: "W projekcie Gradle (z MockK w zależnościach) zamiast pisać `FakeSensor` i `FakeHeater` można je utworzyć jedną linią. `every { ... } returns ...` ustala, co mock zwraca, a `verify` sprawdza, czy i ile razy metoda została wywołana. Tego kodu nie da się uruchomić w przeglądarce; sprawdzono go w projekcie Gradle z MockK 1.14.11.",
            code: `// src/test/kotlin/ThermostatMockTest.kt
// build.gradle.kts: testImplementation("io.mockk:mockk:1.14.11")
import io.mockk.*
import kotlin.test.*

class ThermostatMockTest {
    @Test
    fun \`zimno - piec dostaje dokładnie jedno polecenie turnOn\`() {
        val sensor = mockk<Sensor>()                 // mock: zastępnik bez kodu
        every { sensor.read() } returns 18.0         // stub: co ma zwrócić
        val heater = mockk<Heater>(relaxed = true)   // relaxed: metody Unit nic nie robią

        Thermostat(sensor, heater, 21.0).tick()

        verify(exactly = 1) { heater.turnOn() }      // sprawdzenie wywołań
        verify(exactly = 0) { heater.turnOff() }
    }

    @Test
    fun \`błędna temperatura - czujnik w ogóle nie jest czytany\`() {
        val sensor = mockk<Sensor>()
        val heater = mockk<Heater>()

        assertFailsWith<IllegalArgumentException> { Thermostat(sensor, heater, 40.0) }

        verify { sensor wasNot Called }
    }
}`
        },
        {
            lang: "py",
            title: "unittest i Mock",
            text: "Python ma testy w bibliotece standardowej: klasa dziedzicząca z `unittest.TestCase`, metody zaczynające się od `test_`, `setUp` przed każdym testem. `unittest.mock.Mock` to odpowiednik `mockk`: `return_value` ustala wynik, a `assert_called_once()` sprawdza wywołania.",
            code: `import unittest
from unittest.mock import Mock

class Thermostat:
    def __init__(self, sensor, heater, target):
        if not 5.0 <= target <= 30.0:
            raise ValueError(f"Temperatura spoza zakresu: {target}")
        self.sensor, self.heater, self.target = sensor, heater, target

    def tick(self):
        t = self.sensor.read()
        if t < self.target - 0.5:
            self.heater.turn_on()
        elif t > self.target + 0.5:
            self.heater.turn_off()

class ThermostatTest(unittest.TestCase):
    def setUp(self):                         # jak @BeforeTest
        self.sensor = Mock()                 # Mock przyjmie każde wywołanie
        self.heater = Mock()

    def test_cold_turns_heating_on(self):
        self.sensor.read.return_value = 18.0       # jak every { ... } returns
        Thermostat(self.sensor, self.heater, 21.0).tick()
        self.heater.turn_on.assert_called_once()   # jak verify(exactly = 1)
        self.heater.turn_off.assert_not_called()

    def test_target_out_of_range(self):
        with self.assertRaises(ValueError):        # jak assertFailsWith
            Thermostat(self.sensor, self.heater, 40.0)

if __name__ == "__main__":
    unittest.main()                          # wynik: Ran 2 tests ... OK`
        }
    ],
    exercise: {
        task: "Uruchom testy: jeden nie przechodzi. Znajdź błąd w funkcji `isLeap` i popraw go tak, żeby przeszły wszystkie trzy testy. Testów nie zmieniaj.",
        expected: "✓ 1900 nie jest przestępny\n✓ 2000 jest przestępny\n✓ 2024 jest przestępny\nZaliczone: 3 z 3",
        starter: `@Retention(AnnotationRetention.RUNTIME) @Target(AnnotationTarget.FUNCTION)
annotation class Test
@Retention(AnnotationRetention.RUNTIME) @Target(AnnotationTarget.FUNCTION)
annotation class BeforeTest

// Uproszczony odpowiednik kotlin.test, żeby testy dało się uruchomić w przeglądarce.
// W projekcie Gradle zamiast tego: import kotlin.test.*
fun assertEquals(expected: Any?, actual: Any?, message: String? = null) {
    if (expected != actual)
        throw AssertionError((message?.let { "$it: " } ?: "") + "oczekiwano <$expected>, jest <$actual>")
}
fun assertTrue(actual: Boolean, message: String? = null) {
    if (!actual) throw AssertionError(message ?: "oczekiwano true")
}
fun assertFalse(actual: Boolean, message: String? = null) {
    if (actual) throw AssertionError(message ?: "oczekiwano false")
}
inline fun <reified T : Throwable> assertFailsWith(block: () -> Unit): T {
    try {
        block()
    } catch (e: Throwable) {
        if (e is T) return e
        throw AssertionError("oczekiwano \${T::class.java.simpleName}, jest \${e::class.java.simpleName}")
    }
    throw AssertionError("oczekiwano wyjątku \${T::class.java.simpleName}, a kod nie rzucił żadnego")
}
fun runTests(testClass: Class<*>) {
    val methods = testClass.methods
    val tests = methods.filter { it.isAnnotationPresent(Test::class.java) }.sortedBy { it.name }
    val setUps = methods.filter { it.isAnnotationPresent(BeforeTest::class.java) }
    var passed = 0
    for (test in tests) {
        val instance = testClass.getDeclaredConstructor().newInstance()   // świeży obiekt dla każdego testu
        try {
            for (s in setUps) s.invoke(instance)
            test.invoke(instance)
            passed++
            println("✓ \${test.name}")
        } catch (e: java.lang.reflect.InvocationTargetException) {
            println("✗ \${test.name}: \${e.cause?.message}")
        }
    }
    println("Zaliczone: $passed z \${tests.size}")
}

//sampleStart
// Rok przestępny: podzielny przez 4, ale nie przez 100 – chyba że przez 400.
// Uruchom testy, znajdź błąd w isLeap i popraw go (testów nie zmieniaj).
fun isLeap(year: Int) = year % 4 == 0 && year % 100 != 0

class LeapTest {
    @Test
    fun \`2024 jest przestępny\`() = assertTrue(isLeap(2024))

    @Test
    fun \`1900 nie jest przestępny\`() = assertFalse(isLeap(1900))

    @Test
    fun \`2000 jest przestępny\`() = assertTrue(isLeap(2000), "2000 dzieli się przez 400")
}

fun main() = runTests(LeapTest::class.java)
//sampleEnd`,
        solution: `@Retention(AnnotationRetention.RUNTIME) @Target(AnnotationTarget.FUNCTION)
annotation class Test
@Retention(AnnotationRetention.RUNTIME) @Target(AnnotationTarget.FUNCTION)
annotation class BeforeTest

// Uproszczony odpowiednik kotlin.test, żeby testy dało się uruchomić w przeglądarce.
// W projekcie Gradle zamiast tego: import kotlin.test.*
fun assertEquals(expected: Any?, actual: Any?, message: String? = null) {
    if (expected != actual)
        throw AssertionError((message?.let { "$it: " } ?: "") + "oczekiwano <$expected>, jest <$actual>")
}
fun assertTrue(actual: Boolean, message: String? = null) {
    if (!actual) throw AssertionError(message ?: "oczekiwano true")
}
fun assertFalse(actual: Boolean, message: String? = null) {
    if (actual) throw AssertionError(message ?: "oczekiwano false")
}
inline fun <reified T : Throwable> assertFailsWith(block: () -> Unit): T {
    try {
        block()
    } catch (e: Throwable) {
        if (e is T) return e
        throw AssertionError("oczekiwano \${T::class.java.simpleName}, jest \${e::class.java.simpleName}")
    }
    throw AssertionError("oczekiwano wyjątku \${T::class.java.simpleName}, a kod nie rzucił żadnego")
}
fun runTests(testClass: Class<*>) {
    val methods = testClass.methods
    val tests = methods.filter { it.isAnnotationPresent(Test::class.java) }.sortedBy { it.name }
    val setUps = methods.filter { it.isAnnotationPresent(BeforeTest::class.java) }
    var passed = 0
    for (test in tests) {
        val instance = testClass.getDeclaredConstructor().newInstance()   // świeży obiekt dla każdego testu
        try {
            for (s in setUps) s.invoke(instance)
            test.invoke(instance)
            passed++
            println("✓ \${test.name}")
        } catch (e: java.lang.reflect.InvocationTargetException) {
            println("✗ \${test.name}: \${e.cause?.message}")
        }
    }
    println("Zaliczone: $passed z \${tests.size}")
}

//sampleStart
// Rok przestępny: podzielny przez 4, ale nie przez 100 – chyba że przez 400.
fun isLeap(year: Int) = year % 4 == 0 && (year % 100 != 0 || year % 400 == 0)

class LeapTest {
    @Test
    fun \`2024 jest przestępny\`() = assertTrue(isLeap(2024))

    @Test
    fun \`1900 nie jest przestępny\`() = assertFalse(isLeap(1900))

    @Test
    fun \`2000 jest przestępny\`() = assertTrue(isLeap(2000), "2000 dzieli się przez 400")
}

fun main() = runTests(LeapTest::class.java)
//sampleEnd`
    },
    cheats: [
        { from: "java", src: "@Test  (JUnit 5)", kt: "@Test  (kotlin.test)", note: "" },
        { from: "java", src: "@BeforeEach", kt: "@BeforeTest", note: "" },
        { from: "java", src: "assertThrows(X.class, () -> ...)", kt: "assertFailsWith<X> { ... }", note: "" },
        { from: "java", src: "@DisplayName(\"opis testu\")", kt: "fun `opis testu`()", note: "nazwa ze spacjami" },
        { from: "java", src: "Mockito.mock(Heater.class)", kt: "mockk<Heater>()", note: "MockK" },
        { from: "java", src: "when(s.read()).thenReturn(18.0)", kt: "every { s.read() } returns 18.0", note: "MockK" },
        { from: "java", src: "verify(heater).turnOn()", kt: "verify { heater.turnOn() }", note: "MockK" },
        { from: "py", src: "class T(unittest.TestCase):", kt: "class T { @Test fun ... }", note: "" },
        { from: "py", src: "self.assertEqual(a, b)", kt: "assertEquals(a, b)", note: "" },
        { from: "py", src: "with self.assertRaises(ValueError):", kt: "assertFailsWith<IllegalArgumentException> { ... }", note: "" },
        { from: "py", src: "unittest.mock.Mock()", kt: "mockk<T>()", note: "" }
    ],
    keywords: "testy test jednostkowy unit test kotlin.test JUnit assertEquals assertFailsWith BeforeTest Gradle MockK mock fake zastępnik verify every AAA unittest"
});
