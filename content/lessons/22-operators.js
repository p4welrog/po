LESSONS.push({
    id: "operators",
    track: "oop",
    title: "Funkcje rozszerzające i operatory",
    lecture: "IIIa",
    labs: "lab 5",
    atom: ["Extension Functions", "Overloading", "Operator Overloading"],
    intro: "Funkcja rozszerzająca dopisuje „metodę” do istniejącego typu, nawet takiego, którego kodu nie można zmienić, np. `Int` czy `List`. Przeciążanie operatorów pozwala pisać `a + b` i `a < b` dla własnych klas. Razem dają kod, który czyta się jak działania na liczbach.",
    java: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

final class Money implements Comparable<Money> {
    private final long cents;

    public Money(long cents) { this.cents = cents; }

    public long getCents() { return cents; }
    public Money plus(Money other) { return new Money(cents + other.cents); }
    public Money minus(Money other) { return new Money(cents - other.cents); }
    public Money times(int n) { return new Money(cents * n); }
    public Money negate() { return new Money(-cents); }

    @Override
    public int compareTo(Money other) { return Long.compare(cents, other.cents); }

    @Override
    public String toString() {
        String sign = cents < 0 ? "-" : "";
        long abs = Math.abs(cents);
        return String.format("%s%d,%02d zł", sign, abs / 100, abs % 100);
    }
}

// zamiast funkcji rozszerzających: metody statyczne w klasie pomocniczej
final class MoneyUtils {
    private MoneyUtils() {}

    static Money zl(int amount) { return new Money(amount * 100L); }

    static Money total(List<Money> prices) {
        Money sum = zl(0);
        for (Money m : prices) sum = sum.plus(m);
        return sum;
    }
}

public class Main {
    // przeciążanie działa tak samo jak w Kotlinie
    static Money price(int zl) { return MoneyUtils.zl(zl); }
    static Money price(int zl, int gr) { return new Money(zl * 100L + gr); }

    public static void main(String[] args) {
        Money coffee = price(12, 50);
        Money cake = price(9);
        System.out.println(coffee.plus(cake));          // Java nie ma operatorów dla klas
        System.out.println(coffee.minus(cake));
        System.out.println(coffee.times(3));
        System.out.println(cake.negate());
        System.out.println(coffee.compareTo(cake) > 0);

        Money bill = MoneyUtils.zl(0);
        bill = bill.plus(coffee);
        bill = bill.plus(cake);
        System.out.println(bill);

        List<Money> prices = new ArrayList<>(List.of(coffee, cake, MoneyUtils.zl(2)));
        System.out.println(MoneyUtils.total(prices));
        Collections.sort(prices);
        System.out.println(prices);
    }
}`,
    kt: `// Operatory/Money.kt

class Money(val cents: Long) : Comparable<Money> {
    operator fun plus(other: Money) = Money(cents + other.cents)      // a + b
    operator fun minus(other: Money) = Money(cents - other.cents)     // a - b
    operator fun times(n: Int) = Money(cents * n)                     // a * 3
    operator fun unaryMinus() = Money(-cents)                         // -a
    override fun compareTo(other: Money) = cents.compareTo(other.cents)  // < > <= >=

    override fun toString(): String {
        val sign = if (cents < 0) "-" else ""
        val abs = kotlin.math.abs(cents)
        return "$sign\${abs / 100},\${(abs % 100).toString().padStart(2, '0')} zł"
    }
}

// funkcje rozszerzające: dopisane do typu z zewnątrz, bez zmiany jego klasy
fun Int.zl() = Money(this * 100L)                  // 5.zl()
operator fun Int.times(m: Money) = m * this        // 3 * cena: Int po lewej stronie

fun List<Money>.total(): Money {                   // this to lista, na której wywołano
    var sum = 0.zl()
    for (m in this) sum += m
    return sum
}

// przeciążanie: ta sama nazwa, inne parametry
fun price(zl: Int) = zl.zl()
fun price(zl: Int, gr: Int) = Money(zl * 100L + gr)

fun main() {
    val coffee = price(12, 50)
    val cake = price(9)
    println(coffee + cake)
    println(coffee - cake)
    println(3 * coffee)
    println(-cake)
    println(coffee > cake)

    var bill = 0.zl()
    bill += coffee                       // bill = bill + coffee
    bill += cake
    println(bill)

    val prices = listOf(coffee, cake, 2.zl())
    println(prices.total())
    println(prices.sorted())             // sortowanie dzięki Comparable
}
/* Output:
21,50 zł
3,50 zł
37,50 zł
-9,00 zł
true
21,50 zł
23,50 zł
[2,00 zł, 9,00 zł, 12,50 zł]
*/`,
    changes: [
        "`fun Int.zl()` to funkcja rozszerzająca: wywołuje się ją jak metodę (`5.zl()`), a w środku `this` oznacza obiekt, na którym ją wywołano. W Javie odpowiada jej metoda statyczna w klasie pomocniczej: `MoneyUtils.zl(5)`.",
        "Rozszerzenie nie zmienia klasy i nie widzi jej składowych prywatnych. Korzysta tylko z publicznego API, tak jak każda funkcja z zewnątrz.",
        "`operator fun plus` pozwala pisać `a + b` zamiast `a.plus(b)`. Nazwy są ustalone: `plus`, `minus`, `times`, `div`, `rem`, `unaryMinus`, `not` i inne. Java nie ma przeciążania operatorów dla własnych klas.",
        "Operator z innym typem po lewej stronie (`3 * coffee`) nie może być metodą `Money`, bo lewym operandem jest `Int`. Pomaga rozszerzenie: `operator fun Int.times(m: Money)`.",
        "Implementacja `Comparable<Money>` i metoda `compareTo` dają operatory `<`, `>`, `<=`, `>=`, a także `sorted()` i `maxOrNull()` dla list.",
        "`bill += coffee` przy braku `plusAssign` zamienia się na `bill = bill + coffee`. Dlatego działa dla niemodyfikowalnej klasy, ale wymaga zmiennej `var`.",
        "Te same konwencje obejmują inne operatory (wykład VI): `operator fun get` daje `a[i]`, `set` daje `a[i] = x`, `contains` daje `x in a`, `invoke` daje `a()`, a `iterator` pozwala użyć obiektu w pętli `for`.",
        "Przeciążanie funkcji: kilka funkcji o tej samej nazwie i różnych parametrach (`price(9)`, `price(12, 50)`). Działa tak samo jak w Javie. Często wystarczy jedna funkcja z argumentem domyślnym."
    ],
    traps: [
        { text: "Gdy klasa ma metodę o tej samej nazwie i parametrach co rozszerzenie, zawsze wygrywa metoda klasy. Kompilator ostrzega: „extension is shadowed by a member”." },
        { text: "Rozszerzenia wybiera się według zadeklarowanego typu zmiennej, a nie faktycznego obiektu. Dla `val s: Shape = Circle()` wywołanie `s.name()` użyje `Shape.name()`, nawet jeśli istnieje `Circle.name()`. Polimorfizm dają tylko metody." },
        { text: "`compareTo` nie zmienia `==`. Bez `equals` (lekcja „Równość obiektów”) `price(12, 50) == price(12, 50)` daje `false`, choć `compareTo` zwraca 0. Dla spójności dopisz `equals` i `hashCode` albo użyj klasy danych." },
        { text: "Operator powinien robić to, co sugeruje symbol. `+` tworzy nowy obiekt i nie zmienia operandów." }
    ],
    extras: [
        {
            lang: "cpp",
            title: "operator+ w C++",
            text: "C++ pozwala przeciążać niemal wszystkie operatory, a nazwą funkcji jest sam symbol: `operator+`, `operator<`. Operator zdefiniowany poza klasą działa jak Kotlinowe rozszerzenie i pozwala postawić `int` po lewej stronie. Przeciąża się też `<<`, żeby wypisywać obiekty przez `cout`. Kotlin ogranicza zestaw operatorów do ustalonych nazw.",
            code: `#include <iostream>

struct Money {
    long cents;

    Money operator+(const Money& other) const { return {cents + other.cents}; }
    bool operator<(const Money& other) const { return cents < other.cents; }
};

// operator poza klasą: int po lewej, jak Kotlinowe Int.times
Money operator*(int n, const Money& m) { return {n * m.cents}; }

// operator << pozwala wypisać obiekt przez cout
std::ostream& operator<<(std::ostream& out, const Money& m) {
    return out << m.cents / 100 << "," << m.cents % 100 / 10 << m.cents % 10 << " zł";
}

int main() {
    Money coffee{1250}, cake{900};
    std::cout << coffee + cake << "\\n";     // 21,50 zł
    std::cout << 3 * coffee << "\\n";        // 37,50 zł
    std::cout << (cake < coffee) << "\\n";   // 1
}`
        },
        {
            lang: "py",
            title: "__add__ i __rmul__",
            text: "Python ma metody specjalne: `__add__` dla `+`, `__mul__` dla `*`, `__lt__` dla `<`. `3 * coffee` obsługuje `__rmul__` (wersja z obiektem po prawej). Funkcji rozszerzających nie ma: do typów wbudowanych, takich jak `int`, nie da się nic dopisać.",
            code: `class Money:
    def __init__(self, cents):
        self.cents = cents

    def __add__(self, other):           # a + b
        return Money(self.cents + other.cents)

    def __mul__(self, n):               # a * 3
        return Money(self.cents * n)

    __rmul__ = __mul__                  # 3 * a: liczba po lewej

    def __lt__(self, other):            # a < b; sorted() też go używa
        return self.cents < other.cents

    def __str__(self):
        return f"{self.cents // 100},{self.cents % 100:02d} zł"

coffee, cake = Money(1250), Money(900)
print(coffee + cake)                    # 21,50 zł
print(3 * coffee)                       # 37,50 zł
print(cake < coffee)                    # True
# int.zl = ...                          # TypeError: do typów wbudowanych nic nie dopiszesz`
        }
    ],
    exercise: {
        task: "Dopisz w klasie `Vec` operatory `plus` (dodawanie wektorów) i `unaryMinus` (wektor przeciwny) oraz funkcję rozszerzającą `Vec.manhattan()`, która zwraca `|x| + |y|`.",
        expected: "(4, 1)\n(-1, -2)\n5",
        starter: `// dopisz operatory plus (dodawanie wektorów) i unaryMinus (wektor przeciwny)
class Vec(val x: Int, val y: Int) {
    override fun toString() = "($x, $y)"
}

// dopisz funkcję rozszerzającą manhattan(): |x| + |y|  (kotlin.math.abs)

fun main() {
    val a = Vec(1, 2)
    val b = Vec(3, -1)
    println(a + b)
    println(-a)
    println((a + b).manhattan())
}`,
        solution: `class Vec(val x: Int, val y: Int) {
    operator fun plus(other: Vec) = Vec(x + other.x, y + other.y)
    operator fun unaryMinus() = Vec(-x, -y)
    override fun toString() = "($x, $y)"
}

fun Vec.manhattan() = kotlin.math.abs(x) + kotlin.math.abs(y)

fun main() {
    val a = Vec(1, 2)
    val b = Vec(3, -1)
    println(a + b)
    println(-a)
    println((a + b).manhattan())
}`
    },
    cheats: [
        { from: "java", src: "static double length(Line l)  (klasa narzędziowa)", kt: "fun Line.length(): Double", note: "funkcja rozszerzająca" },
        { from: "java", src: "a.add(b)", kt: "a + b", note: "operator fun plus" },
        { from: "java", src: "a.compareTo(b) < 0", kt: "a < b", note: "Comparable" },
        { from: "java", src: "implements Comparable<Money>", kt: ": Comparable<Money>", note: "" },
        { from: "java", src: "x = x.plus(y);", kt: "x += y", note: "x musi być var" },
        { from: "py", src: "__add__", kt: "operator fun plus", note: "" },
        { from: "py", src: "__lt__", kt: "override fun compareTo", note: "" },
        { from: "py", src: "__rmul__", kt: "operator fun Int.times(...)", note: "rozszerzenie" },
        { from: "py", src: "__neg__", kt: "operator fun unaryMinus", note: "" }
    ],
    keywords: "funkcja rozszerzająca extension przeciążanie overloading operator plus minus times compareTo Comparable unaryMinus += operator+ __add__ static utility"
});
