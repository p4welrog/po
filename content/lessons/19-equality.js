LESSONS.push({
    id: "equality",
    track: "oop",
    title: "Równość obiektów",
    lecture: "IIa",
    labs: "lab 6",
    atom: [],
    intro: "Kiedy dwa obiekty są „takie same”? Czasem chodzi o ten sam obiekt w pamięci (tożsamość), a czasem o obiekty z tymi samymi danymi (równość). Kotlin ma na to dwa operatory: `===` i `==`. Co znaczy „te same dane”, decyduje klasa, nadpisując `equals` i `hashCode`.",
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
    public boolean equals(Object o) {           // parametr typu Object, nie Book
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
        Book b = new Book("978-83-08-06150-6", "Solaris, wyd. 2");
        System.out.println(a.equals(b));
        System.out.println(a == b);                     // w Javie == porównuje referencje
        System.out.println(new HashSet<>(List.of(a, b)).size());
        System.out.println(List.of(b).contains(a));

        Ticket t1 = new Ticket(7);
        Ticket t2 = new Ticket(7);
        System.out.println(t1.equals(t2));
        System.out.println(t1.equals(t1));

        Book none = null;
        System.out.println(Objects.equals(none, a));    // none.equals(a) rzuciłoby NPE
    }
}`,
    kt: `// Rownosc/Book.kt

class Book(val isbn: String, val title: String) {
    override fun equals(other: Any?): Boolean =
        other is Book && other.isbn == isbn     // ta sama książka = ten sam ISBN

    override fun hashCode(): Int = isbn.hashCode()   // zgodny z equals

    override fun toString() = "Book($isbn, $title)"
}

class Ticket(val number: Int)                   // bez equals: porównanie referencji

fun main() {
    val a = Book("978-83-08-06150-6", "Solaris")
    val b = Book("978-83-08-06150-6", "Solaris, wyd. 2")
    println(a == b)                    // equals: ten sam ISBN
    println(a === b)                   // tożsamość: dwa różne obiekty
    println(hashSetOf(a, b).size)      // zbiór widzi jedną książkę
    println(a in listOf(b))            // in i contains też używają equals

    val t1 = Ticket(7)
    val t2 = Ticket(7)
    println(t1 == t2)                  // equals z Any: czy to ten sam obiekt
    println(t1 == t1)

    val none: Book? = null
    println(none == a)                 // == jest bezpieczne dla null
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
        "`==` w Kotlinie wywołuje `equals`, czyli porównuje wartości. W Javie `==` dla obiektów porównuje referencje, a wartości porównuje się przez `a.equals(b)`.",
        "`===` sprawdza tożsamość: czy obie zmienne wskazują ten sam obiekt. To odpowiednik Javowego `==` dla obiektów i Pythonowego `is`.",
        "Klasa bez własnego `equals` dziedziczy go z `Any`, a ta wersja porównuje referencje. Dlatego dwa obiekty `Ticket(7)` są różne.",
        "`equals` przyjmuje `Any?`, bo porównać można z czymkolwiek. `other is Book` sprawdza typ, a po nim kompilator pozwala używać `other.isbn` bez rzutowania (inteligentne rzutowanie, smart cast).",
        "Kontrakt: obiekty równe według `equals` muszą mieć ten sam `hashCode`. `HashSet` i `HashMap` najpierw szukają po `hashCode`, a dopiero potem sprawdzają `equals`.",
        "`hashCode` liczy się z tych samych właściwości co `equals`. Przy kilku właściwościach można użyć `Objects.hash(a, b)` albo `31 * a.hashCode() + b.hashCode()`.",
        "`a == b` jest bezpieczne dla `null`: działa jak `a?.equals(b) ?: (b === null)`. W Javie `a.equals(b)` przy `a == null` rzuca `NullPointerException`; bezpieczna wersja to `Objects.equals(a, b)`.",
        "Klasa danych (`data class`, wykład IIIb) generuje `equals` i `hashCode` ze wszystkich właściwości konstruktora głównego. Gdy równość ma zależeć tylko od części danych, jak tu od ISBN, piszemy je sami."
    ],
    traps: [
        { text: "`equals` bez `hashCode`: `a == b` daje `true`, ale `hashSetOf(a, b).size` daje 2, bo obiekty trafiają do różnych „szufladek” zbioru. Nadpisuj zawsze obie metody naraz." },
        { text: "`fun equals(other: Book)` bez `override` i z parametrem `Book` to przeciążenie, nie nadpisanie. `a.equals(b)` je wywoła, ale `==`, zbiory i listy użyją nadal `equals(Any?)` z `Any`. Parametr musi być typu `Any?`." },
        { text: "Do `equals` i `hashCode` nie bierz właściwości `var`. Obiekt zmieniony po włożeniu do `HashSet` lub po użyciu jako klucz `HashMap` przestaje być w nim odnajdywany." },
        { text: "W Javie `==` na napisach czasem „działa”, bo kompilator współdzieli identyczne stałe. Dla napisów wczytanych lub zbudowanych w trakcie działania daje `false`. W Kotlinie `==` na napisach zawsze porównuje treść." }
    ],
    extras: [
        {
            lang: "py",
            title: "__eq__ i __hash__",
            text: "W Pythonie `==` wywołuje `__eq__`, a `is` sprawdza tożsamość, tak jak `===`. Ciekawostka: klasa, która definiuje `__eq__`, a nie definiuje `__hash__`, dostaje `__hash__ = None` i nie da się jej włożyć do zbioru. Python pilnuje więc kontraktu, którego kompilator Kotlina nie sprawdza (ostrzega tylko IntelliJ).",
            code: `class Book:
    def __init__(self, isbn, title):
        self.isbn = isbn
        self.title = title

    def __eq__(self, other):            # ==
        return isinstance(other, Book) and other.isbn == self.isbn

    def __hash__(self):                 # bez tego Book nie trafi do zbioru
        return hash(self.isbn)

a = Book("978-83-08-06150-6", "Solaris")
b = Book("978-83-08-06150-6", "Solaris, wyd. 2")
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
        task: "Dopisz w klasie `Email` metody `equals` i `hashCode` tak, aby adresy różniące się tylko wielkością liter były równe. Pamiętaj, że `hashCode` musi być zgodny z `equals`.",
        expected: "true\n1",
        starter: `// dopisz equals i hashCode: adresy równe bez względu na wielkość liter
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
        { from: "java", src: "a.equals(b)", kt: "a == b", note: "bezpieczne dla null" },
        { from: "java", src: "a == b  (obiekty)", kt: "a === b", note: "tożsamość" },
        { from: "java", src: "public boolean equals(Object o)", kt: "override fun equals(other: Any?): Boolean", note: "" },
        { from: "java", src: "public int hashCode()", kt: "override fun hashCode(): Int", note: "" },
        { from: "java", src: "Objects.equals(a, b)", kt: "a == b", note: "" },
        { from: "java", src: "o instanceof Book", kt: "other is Book", note: "z inteligentnym rzutowaniem" },
        { from: "py", src: "a is b", kt: "a === b", note: "" },
        { from: "py", src: "__eq__", kt: "override fun equals", note: "" },
        { from: "py", src: "__hash__", kt: "override fun hashCode", note: "" }
    ],
    keywords: "równość tożsamość equals hashCode == === is identity referencja porównanie obiektów HashSet kontrakt"
});
