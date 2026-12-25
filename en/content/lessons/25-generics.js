LESSONS.push({
    id: "generics",
    track: "oop",
    title: "Generics",
    lecture: "IIIb",
    labs: "lab 7, lab 9",
    atom: ["Introduction to Generics", "Creating Generics"],
    intro: "`List<String>` and `List<Int>` are the same class, just with a different element type. A generic type has a type parameter that is chosen when the type is used. This lets you write one stack class or one function once for all types, while the compiler still watches over what goes into them.",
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

    static <T extends Comparable<T>> T limit(T value, T low, T high) {   // extends instead of :
        if (value.compareTo(low) < 0) return low;       // no < operator
        if (value.compareTo(high) > 0) return high;
        return value;
    }

    public static void main(String[] args) {
        Stack<String> words = new Stack<>();
        words.push("hello");
        words.push("world");
        String top = words.pop();
        System.out.println(top + ", " + words.size() + " left");

        Stack<Integer> numbers = new Stack<>();          // Integer, not int
        numbers.push(7);
        System.out.println(numbers.peek() + 1);

        System.out.println(repeatItem("ha", 3));
        System.out.println(limit(15, 0, 10));
        System.out.println(limit("m", "a", "k"));
    }
}`,
    kt: `// Generics/Stack.kt

class Stack<T> {                                 // T: element type, chosen on use
    private val items = mutableListOf<T>()
    val size: Int get() = items.size
    fun push(item: T) { items.add(item) }
    fun pop(): T? = items.removeLastOrNull()     // null when the stack is empty
    fun peek(): T? = items.lastOrNull()
}

fun <T> repeatItem(item: T, n: Int): List<T> = List(n) { item }   // generic function

fun <T : Comparable<T>> limit(value: T, low: T, high: T): T =      // type constraint
    when {
        value < low -> low                  // < works, because T is Comparable
        value > high -> high
        else -> value
    }

fun main() {
    val words = Stack<String>()
    words.push("hello")
    words.push("world")
    val top: String? = words.pop()          // String?, no casting
    println("$top, \${words.size} left")
    // words.push(42)                       // error: an Int is not a String

    val numbers = Stack<Int>()
    numbers.push(7)
    println(numbers.peek()?.plus(1))        // known to be an Int

    println(repeatItem("ha", 3))            // T = String, inferred
    println(limit(15, 0, 10))
    println(limit("m", "a", "k"))           // String is Comparable too
}
/* Output:
world, 1 left
8
[ha, ha, ha]
10
k
*/`,
    changes: [
        "`class Stack<T>` has a type parameter `T`. When creating an object you choose a concrete type: `Stack<String>()`. The compiler then won't let you put an `Int` in, and `pop()` returns a `String?`, with no casting.",
        "A generic function has the type parameter before its name: `fun <T> repeatItem(item: T, n: Int)`. At the call the type usually follows from the arguments, so you don't have to give it.",
        "The constraint `<T : Comparable<T>>` says that `T` must be comparable. That is why you can use `<` and `>` in the function body. In Java: `<T extends Comparable<T>>`. You write several constraints at once in a `where` clause.",
        "In Kotlin a type parameter can be `Int`. Java does not accept primitive types, so you have to write `Stack<Integer>`.",
        "Instead of using generics you could accept `Any?`, but then the result is `Any?` as well: you lose the type information and have to cast (`as`).",
        "The standard library has a ready-made function with such a constraint: `15.coerceIn(0, 10)`.",
        "Type erasure: while the program is running, `Stack<String>` and `Stack<Int>` are the same class. That is why the check `x is Stack<String>` does not compile."
    ],
    traps: [
        { text: "Without a constraint you cannot compare: in `fun <T> bigger(a: T, b: T) = if (a > b) a else b` the compiler reports “unresolved reference”, because it does not know whether `T` has `compareTo`." },
        { text: "`T` on its own allows `null`: it means the same as `T : Any?`, so `repeatItem(null, 2)` is correct. To exclude `null`, write `<T : Any>`." },
        { text: "You can pass a `List<Dog>` where a `List<Animal>` is expected, because read-only lists are covariant. A `MutableList<Dog>` as a `MutableList<Animal>` is not accepted, because then a cat could be added to it." }
    ],
    extras: [
        {
            lang: "cpp",
            title: "Templates (template)",
            text: "The C++ equivalent is templates. The compiler creates a separate version of the code for each type used (`Stack<int>`, `Stack<string>`) and only then checks whether the type has the operations needed, e.g. `<`. You don't have to write a constraint in the declaration, but the error for a wrong type points inside the template and can be very long. In Kotlin and Java there is one class, and the type is checked against the constraint at the call site.",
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
T limit(T value, T low, T high) {      // no constraint: T only has to have <
    if (value < low) return low;
    if (high < value) return high;
    return value;
}

int main() {
    Stack<std::string> words;          // the compiler creates a version for string
    words.push("hello");
    words.push("world");
    std::cout << words.pop() << ", " << words.size() << " left\\n";
    std::cout << limit(15, 0, 10) << "\\n";                    // version for int
    std::cout << limit<std::string>("m", "a", "k") << "\\n";   // k
}`
        },
        {
            lang: "py",
            title: "Stack[T] in Python",
            text: "Since Python 3.12, type parameters are written in a similar way: `class Stack[T]`. These are only hints for tools such as mypy, though: nothing is checked at runtime, so `push(42)` onto a stack of strings goes through without an error.",
            code: `class Stack[T]:                         # Python 3.12+: type parameter
    def __init__(self) -> None:
        self.items: list[T] = []

    def push(self, item: T) -> None:
        self.items.append(item)

    def pop(self) -> T | None:
        return self.items.pop() if self.items else None

words: Stack[str] = Stack()
words.push("hello")
words.push(42)                          # works! types are only a hint
print(words.pop(), words.pop())         # 42 hello`
        }
    ],
    exercise: {
        task: "Turn the class `Duo` into a generic `Duo<A, B>` and add a method `swap()` that returns a new pair with the elements swapped. Pay attention to the return type of `swap()`.",
        expected: "(Ala, 21)\n(21, Ala)\ntrue",
        starter: `// add type parameters A and B instead of String and Int
// and a method swap() that returns a pair with the elements swapped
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
        { from: "java", src: "<T extends Comparable<T>>", kt: "<T : Comparable<T>>", note: "type constraint" },
        { from: "java", src: "List<Integer>", kt: "List<Int>", note: "" },
        { from: "java", src: "new Stack<>()", kt: "Stack<String>()", note: "the type is inferred if the context makes it clear" },
        { from: "java", src: "<T extends A & B>", kt: "where T : A, T : B", note: "" },
        { from: "py", src: "class Stack[T]:", kt: "class Stack<T>", note: "in Kotlin the compiler checks it" },
        { from: "py", src: "TypeVar('T')", kt: "<T>", note: "" }
    ],
    keywords: "generics generic types type parameter T template Comparable constraint bound extends where type erasure covariance variance"
});
