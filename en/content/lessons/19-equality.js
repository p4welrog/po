LESSONS.push({
    id: "equality",
    track: "oop",
    title: "Object equality",
    lecture: "IIa",
    labs: "lab 6",
    atom: [],
    intro: "When are two objects “the same”? Sometimes we mean the same object in memory (identity), and sometimes objects with the same data (equality). Kotlin has two operators for this: `===` and `==`. What “the same data” means is decided by the class, by overriding `equals` and `hashCode`.",
    java: `import java.util.HashSet;
import java.util.List;
import java.util.Objects;

class Book {
    private final String isbn;
    private final String title;

    public Book(String isbn, String title) {
        this.isbn = isbn;
        this.title = title;
    }

    @Override
    public boolean equals(Object o) {           // parameter of type Object, not Book
        if (this == o) return true;
        if (!(o instanceof Book)) return false;
        Book other = (Book) o;
        return isbn.equals(other.isbn);
    }

    @Override
    public int hashCode() { return isbn.hashCode(); }

    @Override
    public String toString() { return "Book(" + isbn + ", " + title + ")"; }
}

class Ticket {
    private final int number;
    public Ticket(int number) { this.number = number; }
}

public class Main {
    public static void main(String[] args) {
        Book a = new Book("978-83-08-06150-6", "Solaris");
        Book b = new Book("978-83-08-06150-6", "Solaris, 2nd ed.");
        System.out.println(a.equals(b));
        System.out.println(a == b);                     // in Java == compares references
        System.out.println(new HashSet<>(List.of(a, b)).size());
        System.out.println(List.of(b).contains(a));

        Ticket t1 = new Ticket(7);
        Ticket t2 = new Ticket(7);
        System.out.println(t1.equals(t2));
        System.out.println(t1.equals(t1));

        Book none = null;
        System.out.println(Objects.equals(none, a));    // none.equals(a) would throw an NPE
    }
}`,
    kt: `// Equality/Book.kt

class Book(val isbn: String, val title: String) {
    override fun equals(other: Any?): Boolean =
        other is Book && other.isbn == isbn     // same book = same ISBN

    override fun hashCode(): Int = isbn.hashCode()   // consistent with equals

    override fun toString() = "Book($isbn, $title)"
}

class Ticket(val number: Int)                   // no equals: reference comparison

fun main() {
    val a = Book("978-83-08-06150-6", "Solaris")
    val b = Book("978-83-08-06150-6", "Solaris, 2nd ed.")
    println(a == b)                    // equals: the same ISBN
    println(a === b)                   // identity: two different objects
    println(hashSetOf(a, b).size)      // the set sees one book
    println(a in listOf(b))            // in and contains use equals too

    val t1 = Ticket(7)
    val t2 = Ticket(7)
    println(t1 == t2)                  // equals from Any: is it the same object
    println(t1 == t1)

    val none: Book? = null
    println(none == a)                 // == is null-safe
}
/* Output:
true
false
1
true
false
true
false
*/`,
    changes: [
        "`==` in Kotlin calls `equals`, that is, it compares values. In Java `==` on objects compares references, and you compare values with `a.equals(b)`.",
        "`===` checks identity: whether both variables point to the same object. It is the equivalent of Java's `==` on objects and Python's `is`.",
        "A class without its own `equals` inherits it from `Any`, and that version compares references. That is why two `Ticket(7)` objects are different.",
        "`equals` takes `Any?`, because you can compare with anything. `other is Book` checks the type, and after it the compiler lets you use `other.isbn` without casting (a smart cast).",
        "The contract: objects that are equal according to `equals` must have the same `hashCode`. `HashSet` and `HashMap` first search by `hashCode` and only then check `equals`.",
        "`hashCode` is computed from the same properties as `equals`. For several properties you can use `Objects.hash(a, b)` or `31 * a.hashCode() + b.hashCode()`.",
        "`a == b` is null-safe: it works like `a?.equals(b) ?: (b === null)`. In Java, `a.equals(b)` with `a == null` throws a `NullPointerException`; the safe version is `Objects.equals(a, b)`.",
        "A data class (`data class`, lecture IIIb) generates `equals` and `hashCode` from all the properties of the primary constructor. When equality should depend on only part of the data, as with the ISBN here, we write them ourselves."
    ],
    traps: [
        { text: "`equals` without `hashCode`: `a == b` gives `true`, but `hashSetOf(a, b).size` gives 2, because the objects land in different “buckets” of the set. Always override both methods together." },
        { text: "`fun equals(other: Book)` without `override` and with a `Book` parameter is an overload, not an override. `a.equals(b)` will call it, but `==`, sets and lists will still use `equals(Any?)` from `Any`. The parameter must be of type `Any?`." },
        { text: "Do not base `equals` and `hashCode` on `var` properties. An object changed after being put into a `HashSet`, or after being used as a `HashMap` key, can no longer be found there." },
        { text: "In Java, `==` on strings sometimes “works”, because the compiler shares identical constants. For strings that are read in or built at runtime it gives `false`. In Kotlin, `==` on strings always compares the contents." }
    ],
    extras: [
        {
            lang: "py",
            title: "__eq__ and __hash__",
            text: "In Python, `==` calls `__eq__`, while `is` checks identity, just like `===`. A curiosity: a class that defines `__eq__` but not `__hash__` gets `__hash__ = None` and cannot be put into a set. So Python enforces the contract that the Kotlin compiler does not check (only IntelliJ warns about it).",
            code: `class Book:
    def __init__(self, isbn, title):
        self.isbn = isbn
        self.title = title

    def __eq__(self, other):            # ==
        return isinstance(other, Book) and other.isbn == self.isbn

    def __hash__(self):                 # without this a Book cannot go into a set
        return hash(self.isbn)

a = Book("978-83-08-06150-6", "Solaris")
b = Book("978-83-08-06150-6", "Solaris, 2nd ed.")
print(a == b, a is b)                   # True False
print(len({a, b}))                      # 1

class OnlyEq:
    def __init__(self, x): self.x = x
    def __eq__(self, other): return self.x == other.x

print(OnlyEq.__hash__)                  # None
# {OnlyEq(1)}                           # TypeError: unhashable type: 'OnlyEq'`
        }
    ],
    exercise: {
        task: "Add the methods `equals` and `hashCode` to the class `Email` so that addresses that differ only in letter case are equal. Remember that `hashCode` must be consistent with `equals`.",
        expected: "true\n1",
        starter: `// add equals and hashCode: addresses are equal regardless of letter case
class Email(val address: String)

fun main() {
    val a = Email("Ala.Kot@Uni.pl")
    val b = Email("ala.kot@uni.pl")
    println(a == b)
    println(hashSetOf(a, b).size)
}`,
        solution: `class Email(val address: String) {
    override fun equals(other: Any?) =
        other is Email && other.address.lowercase() == address.lowercase()

    override fun hashCode() = address.lowercase().hashCode()
}

fun main() {
    val a = Email("Ala.Kot@Uni.pl")
    val b = Email("ala.kot@uni.pl")
    println(a == b)
    println(hashSetOf(a, b).size)
}`
    },
    cheats: [
        { from: "java", src: "@Override public String toString()", kt: "override fun toString(): String", note: "" },
        { from: "py", src: "__str__ / __repr__", kt: "override fun toString()", note: "" },
        { from: "java", src: "a.equals(b)", kt: "a == b", note: "null-safe" },
        { from: "java", src: "a == b  (objects)", kt: "a === b", note: "identity" },
        { from: "java", src: "public boolean equals(Object o)", kt: "override fun equals(other: Any?): Boolean", note: "" },
        { from: "java", src: "public int hashCode()", kt: "override fun hashCode(): Int", note: "" },
        { from: "java", src: "Objects.equals(a, b)", kt: "a == b", note: "" },
        { from: "java", src: "o instanceof Book", kt: "other is Book", note: "with a smart cast" },
        { from: "py", src: "a is b", kt: "a === b", note: "" },
        { from: "py", src: "__eq__", kt: "override fun equals", note: "" },
        { from: "py", src: "__hash__", kt: "override fun hashCode", note: "" }
    ],
    keywords: "equality identity equals hashCode == === is reference comparing objects HashSet contract"
});
