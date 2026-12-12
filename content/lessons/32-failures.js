LESSONS.push({
    id: "failures",
    track: "oop",
    title: "Zapobieganie awariom",
    lecture: "V",
    labs: "lab 8, lab 9, projekt",
    atom: ["Check Instructions", "The Nothing Type", "Resource Cleanup", "Logging"],
    intro: "Program, który dostał złe dane, powinien zatrzymać się od razu, z czytelnym komunikatem, a nie liczyć dalej na błędnych wartościach. Kotlin ma do tego krótkie funkcje `require`, `check` i `error`. Funkcja `use` zamyka zasoby nawet po wyjątku, a logowanie zostawia ślad tego, co się stało.",
    java: `import java.util.logging.Logger;

class Account {
    private static final Logger log = Logger.getLogger("bank");
    private final String owner;
    private int balance;

    public Account(String owner, int initial) {
        if (owner == null || owner.isBlank())
            throw new IllegalArgumentException("Właściciel nie może być pusty");
        if (initial < 0)
            throw new IllegalArgumentException("Saldo początkowe ujemne: " + initial);
        this.owner = owner;
        this.balance = initial;
    }

    public int getBalance() { return balance; }

    public void withdraw(int amount) {
        if (amount <= 0)                     // zamiast require
            throw new IllegalArgumentException("Kwota musi być dodatnia: " + amount);
        if (balance < amount)                // zamiast check
            throw new IllegalStateException("Brak środków: " + balance + " < " + amount);
        balance -= amount;
        log.info(owner + ": wypłata " + amount);
    }
}

class Session implements AutoCloseable {
    final String name;
    Session(String name) { this.name = name; System.out.println("otwarte: " + name); }
    @Override public void close() { System.out.println("zamknięte: " + name); }
}

public class Main {
    private static final Logger log = Logger.getLogger("bank");

    static int parseAmount(String text) {
        try {
            return Integer.parseInt(text);
        } catch (NumberFormatException e) {
            throw new IllegalStateException("To nie jest liczba: " + text);
        }
    }

    public static void main(String[] args) {
        Account acc = new Account("Ala", 100);
        acc.withdraw(parseAmount("30"));
        System.out.println(acc.getBalance());

        try {
            acc.withdraw(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("IllegalArgumentException: " + e.getMessage());
        }
        try {
            acc.withdraw(500);
        } catch (IllegalStateException e) {
            System.out.println("IllegalStateException: " + e.getMessage());
            log.warning("odrzucona wypłata: " + e.getMessage());
        }

        try (Session s = new Session("raport")) {    // try-with-resources zamiast use
            System.out.println("pracuję: " + s.name);
            parseAmount("abc");
        } catch (IllegalStateException e) {
            System.out.println("błąd: " + e.getMessage());
        }
    }
}`,
    kt: `// Awarie/Account.kt
import java.util.logging.Logger

private val log: Logger = Logger.getLogger("bank")

class Account(val owner: String, initial: Int) {
    var balance = initial
        private set

    init {
        require(owner.isNotBlank()) { "Właściciel nie może być pusty" }
        require(initial >= 0) { "Saldo początkowe ujemne: $initial" }
    }

    fun withdraw(amount: Int) {
        require(amount > 0) { "Kwota musi być dodatnia: $amount" }     // zły argument
        check(balance >= amount) { "Brak środków: $balance < $amount" }  // zły stan obiektu
        balance -= amount
        log.info("$owner: wypłata $amount")
    }
}

fun parseAmount(text: String): Int =
    text.toIntOrNull() ?: error("To nie jest liczba: $text")   // error(...) ma typ Nothing

class Session(val name: String) : AutoCloseable {
    init { println("otwarte: $name") }
    override fun close() = println("zamknięte: $name")
}

fun main() {
    val acc = Account("Ala", 100)
    acc.withdraw(parseAmount("30"))
    println(acc.balance)

    try {
        acc.withdraw(-5)
    } catch (e: IllegalArgumentException) {
        println("IllegalArgumentException: \${e.message}")
    }
    try {
        acc.withdraw(500)
    } catch (e: IllegalStateException) {
        println("IllegalStateException: \${e.message}")
        log.warning("odrzucona wypłata: \${e.message}")
    }

    try {
        Session("raport").use {              // close() wywoła się zawsze
            println("pracuję: \${it.name}")
            parseAmount("abc")
        }
    } catch (e: IllegalStateException) {
        println("błąd: \${e.message}")
    }
}
/* Output:
70
IllegalArgumentException: Kwota musi być dodatnia: -5
IllegalStateException: Brak środków: 70 < 500
otwarte: raport
pracuję: raport
zamknięte: raport
błąd: To nie jest liczba: abc
(komunikaty dziennika trafiają na standardowe wyjście błędów)
*/`,
    changes: [
        "`require(warunek) { \"komunikat\" }` sprawdza argumenty i dane z zewnątrz. Gdy warunek nie jest spełniony, rzuca `IllegalArgumentException` z podanym komunikatem. W Javie: `if (...) throw new IllegalArgumentException(...)`.",
        "`check(warunek) { ... }` sprawdza stan obiektu i rzuca `IllegalStateException`. Rozróżnienie podpowiada, czyja to wina: `require` oznacza błąd wywołującego, a `check` wywołanie w niewłaściwym momencie (tu: za mało pieniędzy na koncie).",
        "`error(\"komunikat\")` od razu rzuca `IllegalStateException`. Jest wygodne po operatorze Elvis: `text.toIntOrNull() ?: error(\"...\")`.",
        "`throw` i `error(...)` mają typ `Nothing`: takie wyrażenie nigdy nie zwraca wartości. Dlatego pasują w miejsce dowolnego typu, np. po `?:` w funkcji zwracającej `Int`. Własna funkcja, która zawsze rzuca wyjątek, też może deklarować typ `Nothing`. Java nie ma takiego typu.",
        "`zasób.use { ... }` wywołuje `close()` na końcu bloku, także po wyjątku. Działa dla każdej klasy `AutoCloseable` (pliki, połączenia, strumienie). W Javie to try-with-resources: `try (Session s = new Session(...)) { ... }`.",
        "Logowanie przez `java.util.logging.Logger` (albo `System.getLogger`) nie wymaga dodatkowych bibliotek. Poziomy: `info` dla zwykłych zdarzeń, `warning` dla odrzuconych operacji, `severe` dla nieoczekiwanych błędów. Domyślnie komunikaty trafiają na standardowe wyjście błędów; do pliku kieruje się je przez `FileHandler`."
    ],
    traps: [
        { text: "Nie łap ogólnego `Exception`, żeby „uciszyć” `require` lub `check`. Wyjątek z dobrym komunikatem to informacja, gdzie jest błąd. Złap go tam, gdzie umiesz coś z nim zrobić, np. w menu poprosić o dane jeszcze raz." },
        { text: "`assert(...)` z Javy i Kotlina na JVM działa tylko po uruchomieniu z flagą `-ea`, więc bez niej nic nie sprawdza. Do sprawdzania danych używaj `require` i `check`." },
        { text: "Zasób otwarty bez `use` i zamykany ręcznie na końcu funkcji nie zostanie zamknięty, jeśli wcześniej poleci wyjątek. `use` (albo `finally`) zamyka go zawsze." },
        { text: "Komunikat w `require` jest lambdą: `require(x > 0) { \"...\" }`. Napis jest budowany dopiero, gdy warunek nie jest spełniony, więc nie kosztuje nic przy poprawnych danych." }
    ],
    extras: [
        {
            lang: "py",
            title: "with i raise",
            text: "Pythonowe `with` odpowiada Kotlinowemu `use`: `__exit__` wywołuje się na końcu bloku, także po wyjątku. Odpowiednikiem `require` jest zwykły `raise ValueError(...)` po sprawdzeniu warunku. Uwaga: Kotlinowe `with` to coś zupełnie innego (funkcja zakresu z wykładu VI).",
            code: `class Session:
    def __init__(self, name):
        self.name = name

    def __enter__(self):                 # początek bloku with
        print("otwarte:", self.name)
        return self

    def __exit__(self, exc_type, exc, tb):   # koniec bloku, także po wyjątku
        print("zamknięte:", self.name)
        return False                     # False: wyjątek leci dalej

def withdraw(balance, amount):
    if amount <= 0:                      # zamiast require
        raise ValueError(f"Kwota musi być dodatnia: {amount}")
    return balance - amount

try:
    with Session("raport") as s:
        print("pracuję:", s.name)
        withdraw(100, -5)
except ValueError as e:
    print("błąd:", e)`
        },
        {
            lang: "cpp",
            title: "RAII: sprzątanie w destruktorze",
            text: "C++ nie ma `use` ani `finally`. Sprzątanie robi destruktor, wywoływany automatycznie, gdy obiekt wychodzi z zakresu, także przy wyjątku. Ten idiom nazywa się RAII i jest pierwowzorem try-with-resources w Javie i `use` w Kotlinie.",
            code: `#include <iostream>
#include <stdexcept>
#include <string>

class Session {
    std::string name;
public:
    explicit Session(std::string n) : name(std::move(n)) { std::cout << "otwarte: " << name << "\\n"; }
    ~Session() { std::cout << "zamknięte: " << name << "\\n"; }   // destruktor: sprzątanie
};

int main() {
    try {
        Session s("raport");               // koniec bloku = wywołanie destruktora
        std::cout << "pracuję\\n";
        throw std::runtime_error("awaria");
    } catch (const std::exception& e) {
        std::cout << "błąd: " << e.what() << "\\n";
    }
}
// otwarte: raport / pracuję / zamknięte: raport / błąd: awaria`
        }
    ],
    exercise: {
        task: "Dopisz w funkcji `percent` dwa warunki `require` z podanymi komunikatami. Bez nich pierwszy błędny przypadek kończy program wyjątkiem `ArithmeticException` (dzielenie przez zero), a drugi daje bezsensowny wynik 125.",
        expected: "25\nBłąd: whole musi być dodatnie: 0\nBłąd: part poza zakresem: 5",
        starter: `fun percent(part: Int, whole: Int): Int {
    // dopisz dwa warunki require:
    //   whole > 0           z komunikatem "whole musi być dodatnie: $whole"
    //   part w 0..whole     z komunikatem "part poza zakresem: $part"
    return part * 100 / whole
}

fun main() {
    println(percent(1, 4))
    for ((part, whole) in listOf(1 to 0, 5 to 4)) {
        try {
            percent(part, whole)
        } catch (e: IllegalArgumentException) {
            println("Błąd: \${e.message}")
        }
    }
}`,
        solution: `fun percent(part: Int, whole: Int): Int {
    require(whole > 0) { "whole musi być dodatnie: $whole" }
    require(part in 0..whole) { "part poza zakresem: $part" }
    return part * 100 / whole
}

fun main() {
    println(percent(1, 4))
    for ((part, whole) in listOf(1 to 0, 5 to 4)) {
        try {
            percent(part, whole)
        } catch (e: IllegalArgumentException) {
            println("Błąd: \${e.message}")
        }
    }
}`
    },
    cheats: [
        { from: "java", src: "if (x < 0) throw new IllegalArgumentException(...)", kt: "require(x >= 0) { \"...\" }", note: "" },
        { from: "java", src: "if (!ready) throw new IllegalStateException(...)", kt: "check(ready) { \"...\" }", note: "" },
        { from: "java", src: "throw new IllegalStateException(\"...\")", kt: "error(\"...\")", note: "typ Nothing" },
        { from: "java", src: "Objects.requireNonNull(x)", kt: "requireNotNull(x)", note: "" },
        { from: "java", src: "try (var r = open()) { ... }", kt: "open().use { r -> ... }", note: "try-with-resources" },
        { from: "java", src: "Logger.getLogger(\"app\")", kt: "Logger.getLogger(\"app\")", note: "java.util.logging" },
        { from: "py", src: "raise ValueError(...)", kt: "require(...) { \"...\" }", note: "" },
        { from: "py", src: "with open(...) as f:", kt: "File(...).bufferedReader().use { f -> ... }", note: "" },
        { from: "py", src: "logging.warning(...)", kt: "log.warning(...)", note: "" }
    ],
    keywords: "require check error requireNotNull Nothing use AutoCloseable close try-with-resources with logowanie logging Logger warunek wstępny walidacja assert RAII"
});
