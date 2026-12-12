LESSONS.push({
    id: "generics",
    track: "oop",
    title: "Typy generyczne",
    lecture: "IIIb",
    labs: "lab 7, lab 9",
    atom: ["Introduction to Generics", "Creating Generics"],
    intro: "`List<String>` i `List<Int>` to ta sama klasa, tylko z innym typem elementów. Typ generyczny ma parametr typu, który wybiera się przy użyciu. Dzięki temu jedną klasę stosu albo jedną funkcję można napisać raz dla wszystkich typów, a kompilator nadal pilnuje, co do nich trafia.",
    java: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

class Stack<T> {
    private final List<T> items = new ArrayList<>();

    public int size() { return items.size(); }
    public void push(T item) { items.add(item); }
    public T pop() { return items.isEmpty() ? null : items.remove(items.size() - 1); }
    public T peek() { return items.isEmpty() ? null : items.get(items.size() - 1); }
}

public class Main {
    static <T> List<T> repeatItem(T item, int n) { return Collections.nCopies(n, item); }

    static <T extends Comparable<T>> T limit(T value, T low, T high) {   // extends zamiast :
        if (value.compareTo(low) < 0) return low;       // bez operatora <
        if (value.compareTo(high) > 0) return high;
        return value;
    }

    public static void main(String[] args) {
        Stack<String> words = new Stack<>();
        words.push("ala");
        words.push("ma");
        String top = words.pop();
        System.out.println(top + ", zostało " + words.size());

        Stack<Integer> numbers = new Stack<>();          // Integer, nie int
        numbers.push(7);
        System.out.println(numbers.peek() + 1);

        System.out.println(repeatItem("ha", 3));
        System.out.println(limit(15, 0, 10));
        System.out.println(limit("m", "a", "k"));
    }
}`,
    kt: `// Generyczne/Stack.kt

class Stack<T> {                                 // T: typ elementów, wybierany przy użyciu
    private val items = mutableListOf<T>()
    val size: Int get() = items.size
    fun push(item: T) { items.add(item) }
    fun pop(): T? = items.removeLastOrNull()     // null, gdy stos jest pusty
    fun peek(): T? = items.lastOrNull()
}

fun <T> repeatItem(item: T, n: Int): List<T> = List(n) { item }   // funkcja generyczna

fun <T : Comparable<T>> limit(value: T, low: T, high: T): T =      // ograniczenie typu
    when {
        value < low -> low                  // < działa, bo T jest Comparable
        value > high -> high
        else -> value
    }

fun main() {
    val words = Stack<String>()
    words.push("ala")
    words.push("ma")
    val top: String? = words.pop()          // String?, bez rzutowania
    println("$top, zostało \${words.size}")
    // words.push(42)                       // błąd: Int to nie String

    val numbers = Stack<Int>()
    numbers.push(7)
    println(numbers.peek()?.plus(1))        // wiadomo, że to Int

    println(repeatItem("ha", 3))            // T = String, wywnioskowane
    println(limit(15, 0, 10))
    println(limit("m", "a", "k"))           // String też jest Comparable
}
/* Output:
ma, zostało 1
8
[ha, ha, ha]
10
k
*/`,
    changes: [
        "`class Stack<T>` ma parametr typu `T`. Przy tworzeniu wybiera się konkretny typ: `Stack<String>()`. Kompilator nie pozwoli wtedy włożyć `Int`, a `pop()` zwraca `String?`, bez rzutowania.",
        "Funkcja generyczna ma parametr typu przed nazwą: `fun <T> repeatItem(item: T, n: Int)`. Przy wywołaniu typ zwykle wynika z argumentów, więc nie trzeba go podawać.",
        "Ograniczenie `<T : Comparable<T>>` mówi, że `T` musi dać się porównywać. Dzięki temu w ciele funkcji można użyć `<` i `>`. W Javie: `<T extends Comparable<T>>`. Kilka ograniczeń naraz zapisuje się w klauzuli `where`.",
        "W Kotlinie parametrem typu może być `Int`. Java nie przyjmuje typów prostych, więc trzeba pisać `Stack<Integer>`.",
        "Zamiast generyczności można przyjmować `Any?`, ale wtedy wynik też jest `Any?`: traci się informację o typie i trzeba rzutować (`as`).",
        "W bibliotece standardowej jest gotowa funkcja z takim ograniczeniem: `15.coerceIn(0, 10)`.",
        "Wymazywanie typów (type erasure): w czasie działania programu `Stack<String>` i `Stack<Int>` to ta sama klasa. Dlatego sprawdzenie `x is Stack<String>` się nie skompiluje."
    ],
    traps: [
        { text: "Bez ograniczenia nie da się porównać: w `fun <T> bigger(a: T, b: T) = if (a > b) a else b` kompilator zgłosi „unresolved reference”, bo nie wie, czy `T` ma `compareTo`." },
        { text: "Sam `T` dopuszcza `null`: oznacza to samo co `T : Any?`, więc `repeatItem(null, 2)` jest poprawne. Żeby wykluczyć `null`, napisz `<T : Any>`." },
        { text: "`List<Dog>` można przekazać tam, gdzie oczekiwana jest `List<Animal>`, bo listy tylko do odczytu są kowariantne. `MutableList<Dog>` jako `MutableList<Animal>` już nie przejdzie, bo dałoby się do niej dopisać kota." }
    ],
    extras: [
        {
            lang: "cpp",
            title: "Szablony (template)",
            text: "Odpowiednikiem w C++ są szablony. Kompilator tworzy osobną wersję kodu dla każdego użytego typu (`Stack<int>`, `Stack<string>`) i dopiero wtedy sprawdza, czy typ ma potrzebne operacje, np. `<`. Ograniczenia w deklaracji nie trzeba pisać, ale błąd dla złego typu wskazuje wnętrze szablonu i bywa bardzo długi. W Kotlinie i Javie jest jedna klasa, a typ jest sprawdzany względem ograniczenia w miejscu wywołania.",
            code: `#include <iostream>
#include <string>
#include <vector>

template <typename T>
class Stack {
    std::vector<T> items;
public:
    void push(const T& item) { items.push_back(item); }
    T pop() { T top = items.back(); items.pop_back(); return top; }
    std::size_t size() const { return items.size(); }
};

template <typename T>
T limit(T value, T low, T high) {      // bez ograniczenia: T musi tylko mieć <
    if (value < low) return low;
    if (high < value) return high;
    return value;
}

int main() {
    Stack<std::string> words;          // kompilator tworzy wersję dla string
    words.push("ala");
    words.push("ma");
    std::cout << words.pop() << ", zostało " << words.size() << "\\n";
    std::cout << limit(15, 0, 10) << "\\n";                    // wersja dla int
    std::cout << limit<std::string>("m", "a", "k") << "\\n";   // k
}`
        },
        {
            lang: "py",
            title: "Stack[T] w Pythonie",
            text: "Od Pythona 3.12 parametry typu zapisuje się podobnie: `class Stack[T]`. To jednak tylko podpowiedzi dla narzędzi takich jak mypy: w czasie działania nic nie jest sprawdzane, więc `push(42)` do stosu napisów przejdzie bez błędu.",
            code: `class Stack[T]:                         # Python 3.12+: parametr typu
    def __init__(self) -> None:
        self.items: list[T] = []

    def push(self, item: T) -> None:
        self.items.append(item)

    def pop(self) -> T | None:
        return self.items.pop() if self.items else None

words: Stack[str] = Stack()
words.push("ala")
words.push(42)                          # działa! typy to tylko podpowiedź
print(words.pop(), words.pop())         # 42 ala`
        }
    ],
    exercise: {
        task: "Zamień klasę `Duo` na generyczną `Duo<A, B>` i dopisz metodę `swap()`, która zwraca nową parę z zamienionymi elementami. Zwróć uwagę na typ wyniku `swap()`.",
        expected: "(Ala, 21)\n(21, Ala)\ntrue",
        starter: `// dodaj parametry typu A i B zamiast String i Int
// oraz metodę swap(), która zwraca parę z zamienionymi elementami
class Duo(val first: String, val second: Int) {
    override fun toString() = "($first, $second)"
}

fun main() {
    val p = Duo("Ala", 21)
    println(p)
    println(p.swap())
    val q = Duo(3.5, true)
    println(q.swap().first)
}`,
        solution: `class Duo<A, B>(val first: A, val second: B) {
    fun swap(): Duo<B, A> = Duo(second, first)
    override fun toString() = "($first, $second)"
}

fun main() {
    val p = Duo("Ala", 21)
    println(p)
    println(p.swap())
    val q = Duo(3.5, true)
    println(q.swap().first)
}`
    },
    cheats: [
        { from: "java", src: "class Box<T>", kt: "class Box<T>", note: "" },
        { from: "java", src: "static <T> T first(List<T> xs)", kt: "fun <T> first(xs: List<T>): T", note: "" },
        { from: "java", src: "<T extends Comparable<T>>", kt: "<T : Comparable<T>>", note: "ograniczenie typu" },
        { from: "java", src: "List<Integer>", kt: "List<Int>", note: "" },
        { from: "java", src: "new Stack<>()", kt: "Stack<String>()", note: "typ wnioskowany, jeśli wiadomo z kontekstu" },
        { from: "java", src: "<T extends A & B>", kt: "where T : A, T : B", note: "" },
        { from: "py", src: "class Stack[T]:", kt: "class Stack<T>", note: "w Kotlinie sprawdza kompilator" },
        { from: "py", src: "TypeVar('T')", kt: "<T>", note: "" }
    ],
    keywords: "typy generyczne generics parametr typu T template szablon Comparable ograniczenie extends where wymazywanie erasure kowariancja"
});
