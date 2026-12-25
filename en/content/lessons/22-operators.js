LESSONS.push({
    id: "operators",
    track: "oop",
    title: "Extension functions and operators",
    lecture: "IIIa",
    labs: "lab 5",
    atom: ["Extension Functions", "Overloading", "Operator Overloading"],
    intro: "An extension function adds a “method” to an existing type, even one whose code you cannot change, such as `Int` or `List`. Operator overloading lets you write `a + b` and `a < b` for your own classes. Together they give code that reads like arithmetic on numbers.",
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
        return String.format("%s%d.%02d EUR", sign, abs / 100, abs % 100);
    }
}

// instead of extension functions: static methods in a utility class
final class MoneyUtils {
    private MoneyUtils() {}

    static Money eur(int amount) { return new Money(amount * 100L); }

    static Money total(List<Money> prices) {
        Money sum = eur(0);
        for (Money m : prices) sum = sum.plus(m);
        return sum;
    }
}

public class Main {
    // overloading works the same way as in Kotlin
    static Money price(int euros) { return MoneyUtils.eur(euros); }
    static Money price(int euros, int cents) { return new Money(euros * 100L + cents); }

    public static void main(String[] args) {
        Money coffee = price(12, 50);
        Money cake = price(9);
        System.out.println(coffee.plus(cake));          // Java has no operators for classes
        System.out.println(coffee.minus(cake));
        System.out.println(coffee.times(3));
        System.out.println(cake.negate());
        System.out.println(coffee.compareTo(cake) > 0);

        Money bill = MoneyUtils.eur(0);
        bill = bill.plus(coffee);
        bill = bill.plus(cake);
        System.out.println(bill);

        List<Money> prices = new ArrayList<>(List.of(coffee, cake, MoneyUtils.eur(2)));
        System.out.println(MoneyUtils.total(prices));
        Collections.sort(prices);
        System.out.println(prices);
    }
}`,
    kt: `// Operators/Money.kt

class Money(val cents: Long) : Comparable<Money> {
    operator fun plus(other: Money) = Money(cents + other.cents)      // a + b
    operator fun minus(other: Money) = Money(cents - other.cents)     // a - b
    operator fun times(n: Int) = Money(cents * n)                     // a * 3
    operator fun unaryMinus() = Money(-cents)                         // -a
    override fun compareTo(other: Money) = cents.compareTo(other.cents)  // < > <= >=

    override fun toString(): String {
        val sign = if (cents < 0) "-" else ""
        val abs = kotlin.math.abs(cents)
        return "$sign\${abs / 100}.\${(abs % 100).toString().padStart(2, '0')} EUR"
    }
}

// extension functions: added to the type from outside, without changing its class
fun Int.eur() = Money(this * 100L)                 // 5.eur()
operator fun Int.times(m: Money) = m * this        // 3 * price: an Int on the left

fun List<Money>.total(): Money {                   // this is the list it was called on
    var sum = 0.eur()
    for (m in this) sum += m
    return sum
}

// overloading: the same name, different parameters
fun price(euros: Int) = euros.eur()
fun price(euros: Int, cents: Int) = Money(euros * 100L + cents)

fun main() {
    val coffee = price(12, 50)
    val cake = price(9)
    println(coffee + cake)
    println(coffee - cake)
    println(3 * coffee)
    println(-cake)
    println(coffee > cake)

    var bill = 0.eur()
    bill += coffee                       // bill = bill + coffee
    bill += cake
    println(bill)

    val prices = listOf(coffee, cake, 2.eur())
    println(prices.total())
    println(prices.sorted())             // sorting thanks to Comparable
}
/* Output:
21.50 EUR
3.50 EUR
37.50 EUR
-9.00 EUR
true
21.50 EUR
23.50 EUR
[2.00 EUR, 9.00 EUR, 12.50 EUR]
*/`,
    changes: [
        "`fun Int.eur()` is an extension function: you call it like a method (`5.eur()`), and inside it `this` means the object it was called on. In Java it corresponds to a static method in a utility class: `MoneyUtils.eur(5)`.",
        "An extension does not change the class and does not see its private members. It uses only the public API, like any function from outside.",
        "`operator fun plus` lets you write `a + b` instead of `a.plus(b)`. The names are fixed: `plus`, `minus`, `times`, `div`, `rem`, `unaryMinus`, `not` and others. Java has no operator overloading for your own classes.",
        "An operator with a different type on the left (`3 * coffee`) cannot be a method of `Money`, because the left operand is an `Int`. An extension helps: `operator fun Int.times(m: Money)`.",
        "Implementing `Comparable<Money>` and the method `compareTo` gives you the operators `<`, `>`, `<=`, `>=`, as well as `sorted()` and `maxOrNull()` for lists.",
        "`bill += coffee`, in the absence of `plusAssign`, becomes `bill = bill + coffee`. That is why it works for an immutable class but requires a `var` variable.",
        "The same conventions cover other operators (lecture VI): `operator fun get` gives `a[i]`, `set` gives `a[i] = x`, `contains` gives `x in a`, `invoke` gives `a()`, and `iterator` lets you use an object in a `for` loop.",
        "Function overloading: several functions with the same name and different parameters (`price(9)`, `price(12, 50)`). It works the same way as in Java. Often a single function with a default argument is enough."
    ],
    traps: [
        { text: "When a class has a method with the same name and parameters as an extension, the class method always wins. The compiler warns: “extension is shadowed by a member”." },
        { text: "Extensions are chosen by the declared type of the variable, not by the actual object. For `val s: Shape = Circle()`, the call `s.name()` uses `Shape.name()`, even if `Circle.name()` exists. Only methods give you polymorphism." },
        { text: "`compareTo` does not change `==`. Without `equals` (the lesson “Object equality”), `price(12, 50) == price(12, 50)` gives `false`, although `compareTo` returns 0. For consistency, add `equals` and `hashCode` or use a data class." },
        { text: "An operator should do what its symbol suggests. `+` creates a new object and does not change its operands." }
    ],
    extras: [
        {
            lang: "cpp",
            title: "operator+ in C++",
            text: "C++ lets you overload almost all operators, and the name of the function is the symbol itself: `operator+`, `operator<`. An operator defined outside the class works like a Kotlin extension and lets you put an `int` on the left. You can also overload `<<` to print objects through `cout`. Kotlin limits the set of operators to fixed names.",
            code: `#include <iostream>

struct Money {
    long cents;

    Money operator+(const Money& other) const { return {cents + other.cents}; }
    bool operator<(const Money& other) const { return cents < other.cents; }
};

// an operator outside the class: an int on the left, like Kotlin's Int.times
Money operator*(int n, const Money& m) { return {n * m.cents}; }

// operator << lets you print an object through cout
std::ostream& operator<<(std::ostream& out, const Money& m) {
    return out << m.cents / 100 << "." << m.cents % 100 / 10 << m.cents % 10 << " EUR";
}

int main() {
    Money coffee{1250}, cake{900};
    std::cout << coffee + cake << "\\n";     // 21.50 EUR
    std::cout << 3 * coffee << "\\n";        // 37.50 EUR
    std::cout << (cake < coffee) << "\\n";   // 1
}`
        },
        {
            lang: "py",
            title: "__add__ and __rmul__",
            text: "Python has special methods: `__add__` for `+`, `__mul__` for `*`, `__lt__` for `<`. `3 * coffee` is handled by `__rmul__` (the version with the object on the right). There are no extension functions: you cannot add anything to built-in types such as `int`.",
            code: `class Money:
    def __init__(self, cents):
        self.cents = cents

    def __add__(self, other):           # a + b
        return Money(self.cents + other.cents)

    def __mul__(self, n):               # a * 3
        return Money(self.cents * n)

    __rmul__ = __mul__                  # 3 * a: the number on the left

    def __lt__(self, other):            # a < b; sorted() uses it too
        return self.cents < other.cents

    def __str__(self):
        return f"{self.cents // 100}.{self.cents % 100:02d} EUR"

coffee, cake = Money(1250), Money(900)
print(coffee + cake)                    # 21.50 EUR
print(3 * coffee)                       # 37.50 EUR
print(cake < coffee)                    # True
# int.eur = ...                         # TypeError: you cannot add to built-in types`
        }
    ],
    exercise: {
        task: "Add to the class `Vec` the operators `plus` (vector addition) and `unaryMinus` (the opposite vector), and an extension function `Vec.manhattan()` that returns `|x| + |y|`.",
        expected: "(4, 1)\n(-1, -2)\n5",
        starter: `// add the operators plus (vector addition) and unaryMinus (the opposite vector)
class Vec(val x: Int, val y: Int) {
    override fun toString() = "($x, $y)"
}

// add an extension function manhattan(): |x| + |y|  (kotlin.math.abs)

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
        { from: "java", src: "static double length(Line l)  (utility class)", kt: "fun Line.length(): Double", note: "extension function" },
        { from: "java", src: "a.add(b)", kt: "a + b", note: "operator fun plus" },
        { from: "java", src: "a.compareTo(b) < 0", kt: "a < b", note: "Comparable" },
        { from: "java", src: "implements Comparable<Money>", kt: ": Comparable<Money>", note: "" },
        { from: "java", src: "x = x.plus(y);", kt: "x += y", note: "x must be a var" },
        { from: "py", src: "__add__", kt: "operator fun plus", note: "" },
        { from: "py", src: "__lt__", kt: "override fun compareTo", note: "" },
        { from: "py", src: "__rmul__", kt: "operator fun Int.times(...)", note: "extension" },
        { from: "py", src: "__neg__", kt: "operator fun unaryMinus", note: "" }
    ],
    keywords: "extension function overloading operator plus minus times compareTo Comparable unaryMinus += operator+ __add__ static utility"
});
