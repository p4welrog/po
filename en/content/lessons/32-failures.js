LESSONS.push({
    id: "failures",
    track: "oop",
    title: "Preventing failure",
    lecture: "V",
    labs: "lab 8, lab 9, project",
    atom: ["Check Instructions", "The Nothing Type", "Resource Cleanup", "Logging"],
    intro: "A program that has received bad data should stop at once with a clear message instead of computing further with wrong values. For this Kotlin has the short functions `require`, `check` and `error`. The function `use` closes resources even after an exception, and logging leaves a trace of what happened.",
    java: `import java.util.logging.Logger;

class Account {
    private static final Logger log = Logger.getLogger("bank");
    private final String owner;
    private int balance;

    public Account(String owner, int initial) {
        if (owner == null || owner.isBlank())
            throw new IllegalArgumentException("Owner must not be blank");
        if (initial < 0)
            throw new IllegalArgumentException("Negative initial balance: " + initial);
        this.owner = owner;
        this.balance = initial;
    }

    public int getBalance() { return balance; }

    public void withdraw(int amount) {
        if (amount <= 0)                     // instead of require
            throw new IllegalArgumentException("Amount must be positive: " + amount);
        if (balance < amount)                // instead of check
            throw new IllegalStateException("Insufficient funds: " + balance + " < " + amount);
        balance -= amount;
        log.info(owner + ": withdrawal " + amount);
    }
}

class Session implements AutoCloseable {
    final String name;
    Session(String name) { this.name = name; System.out.println("opened: " + name); }
    @Override public void close() { System.out.println("closed: " + name); }
}

public class Main {
    private static final Logger log = Logger.getLogger("bank");

    static int parseAmount(String text) {
        try {
            return Integer.parseInt(text);
        } catch (NumberFormatException e) {
            throw new IllegalStateException("Not a number: " + text);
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
            log.warning("withdrawal rejected: " + e.getMessage());
        }

        try (Session s = new Session("report")) {    // try-with-resources instead of use
            System.out.println("working: " + s.name);
            parseAmount("abc");
        } catch (IllegalStateException e) {
            System.out.println("error: " + e.getMessage());
        }
    }
}`,
    kt: `// Failures/Account.kt
import java.util.logging.Logger

private val log: Logger = Logger.getLogger("bank")

class Account(val owner: String, initial: Int) {
    var balance = initial
        private set

    init {
        require(owner.isNotBlank()) { "Owner must not be blank" }
        require(initial >= 0) { "Negative initial balance: $initial" }
    }

    fun withdraw(amount: Int) {
        require(amount > 0) { "Amount must be positive: $amount" }     // bad argument
        check(balance >= amount) { "Insufficient funds: $balance < $amount" }  // bad object state
        balance -= amount
        log.info("$owner: withdrawal $amount")
    }
}

fun parseAmount(text: String): Int =
    text.toIntOrNull() ?: error("Not a number: $text")   // error(...) has type Nothing

class Session(val name: String) : AutoCloseable {
    init { println("opened: $name") }
    override fun close() = println("closed: $name")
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
        log.warning("withdrawal rejected: \${e.message}")
    }

    try {
        Session("report").use {              // close() is always called
            println("working: \${it.name}")
            parseAmount("abc")
        }
    } catch (e: IllegalStateException) {
        println("error: \${e.message}")
    }
}
/* Output:
70
IllegalArgumentException: Amount must be positive: -5
IllegalStateException: Insufficient funds: 70 < 500
opened: report
working: report
closed: report
error: Not a number: abc
(log messages go to standard error)
*/`,
    changes: [
        "`require(condition) { \"message\" }` checks arguments and data from outside. When the condition is not met, it throws an `IllegalArgumentException` with the given message. In Java: `if (...) throw new IllegalArgumentException(...)`.",
        "`check(condition) { ... }` checks the state of the object and throws an `IllegalStateException`. The distinction hints at whose fault it is: `require` means a mistake by the caller, while `check` means a call at the wrong moment (here: not enough money in the account).",
        "`error(\"message\")` throws an `IllegalStateException` right away. It is handy after the Elvis operator: `text.toIntOrNull() ?: error(\"...\")`.",
        "`throw` and `error(...)` have the type `Nothing`: such an expression never returns a value. That is why they fit in place of any type, e.g. after `?:` in a function returning `Int`. Your own function that always throws an exception can also declare the type `Nothing`. Java has no such type.",
        "`resource.use { ... }` calls `close()` at the end of the block, also after an exception. It works for every `AutoCloseable` class (files, connections, streams). In Java this is try-with-resources: `try (Session s = new Session(...)) { ... }`.",
        "Logging with `java.util.logging.Logger` (or `System.getLogger`) needs no additional libraries. Levels: `info` for ordinary events, `warning` for rejected operations, `severe` for unexpected errors. By default the messages go to standard error; you direct them to a file with a `FileHandler`."
    ],
    traps: [
        { text: "Do not catch a general `Exception` to “silence” `require` or `check`. An exception with a good message tells you where the error is. Catch it where you know what to do with it, e.g. in a menu, to ask for the data again." },
        { text: "`assert(...)` from Java and from Kotlin on the JVM works only when the program is run with the `-ea` flag, so without it nothing is checked. Use `require` and `check` to check data." },
        { text: "A resource opened without `use` and closed by hand at the end of a function will not be closed if an exception is thrown earlier. `use` (or `finally`) always closes it." },
        { text: "The message in `require` is a lambda: `require(x > 0) { \"...\" }`. The string is built only when the condition is not met, so it costs nothing for correct data." }
    ],
    extras: [
        {
            lang: "py",
            title: "with and raise",
            text: "Python's `with` corresponds to Kotlin's `use`: `__exit__` is called at the end of the block, also after an exception. The equivalent of `require` is a plain `raise ValueError(...)` after checking a condition. Note: Kotlin's `with` is something completely different (a scope function from lecture VI).",
            code: `class Session:
    def __init__(self, name):
        self.name = name

    def __enter__(self):                 # start of the with block
        print("opened:", self.name)
        return self

    def __exit__(self, exc_type, exc, tb):   # end of the block, also after an exception
        print("closed:", self.name)
        return False                     # False: the exception travels on

def withdraw(balance, amount):
    if amount <= 0:                      # instead of require
        raise ValueError(f"Amount must be positive: {amount}")
    return balance - amount

try:
    with Session("report") as s:
        print("working:", s.name)
        withdraw(100, -5)
except ValueError as e:
    print("error:", e)`
        },
        {
            lang: "cpp",
            title: "RAII: cleanup in the destructor",
            text: "C++ has neither `use` nor `finally`. Cleanup is done by the destructor, which is called automatically when an object goes out of scope, also on an exception. This idiom is called RAII and is the forerunner of try-with-resources in Java and `use` in Kotlin.",
            code: `#include <iostream>
#include <stdexcept>
#include <string>

class Session {
    std::string name;
public:
    explicit Session(std::string n) : name(std::move(n)) { std::cout << "opened: " << name << "\\n"; }
    ~Session() { std::cout << "closed: " << name << "\\n"; }   // destructor: cleanup
};

int main() {
    try {
        Session s("report");               // end of the block = destructor call
        std::cout << "working\\n";
        throw std::runtime_error("failure");
    } catch (const std::exception& e) {
        std::cout << "error: " << e.what() << "\\n";
    }
}
// opened: report / working / closed: report / error: failure`
        }
    ],
    exercise: {
        task: "Add two `require` conditions with the given messages to the function `percent`. Without them, the first bad case ends the program with an `ArithmeticException` (division by zero), and the second gives the nonsensical result 125.",
        expected: "25\nError: whole must be positive: 0\nError: part out of range: 5",
        starter: `fun percent(part: Int, whole: Int): Int {
    // add two require conditions:
    //   whole > 0           with the message "whole must be positive: $whole"
    //   part in 0..whole    with the message "part out of range: $part"
    return part * 100 / whole
}

fun main() {
    println(percent(1, 4))
    for ((part, whole) in listOf(1 to 0, 5 to 4)) {
        try {
            percent(part, whole)
        } catch (e: IllegalArgumentException) {
            println("Error: \${e.message}")
        }
    }
}`,
        solution: `fun percent(part: Int, whole: Int): Int {
    require(whole > 0) { "whole must be positive: $whole" }
    require(part in 0..whole) { "part out of range: $part" }
    return part * 100 / whole
}

fun main() {
    println(percent(1, 4))
    for ((part, whole) in listOf(1 to 0, 5 to 4)) {
        try {
            percent(part, whole)
        } catch (e: IllegalArgumentException) {
            println("Error: \${e.message}")
        }
    }
}`
    },
    cheats: [
        { from: "java", src: "if (x < 0) throw new IllegalArgumentException(...)", kt: "require(x >= 0) { \"...\" }", note: "" },
        { from: "java", src: "if (!ready) throw new IllegalStateException(...)", kt: "check(ready) { \"...\" }", note: "" },
        { from: "java", src: "throw new IllegalStateException(\"...\")", kt: "error(\"...\")", note: "type Nothing" },
        { from: "java", src: "Objects.requireNonNull(x)", kt: "requireNotNull(x)", note: "" },
        { from: "java", src: "try (var r = open()) { ... }", kt: "open().use { r -> ... }", note: "try-with-resources" },
        { from: "java", src: "Logger.getLogger(\"app\")", kt: "Logger.getLogger(\"app\")", note: "java.util.logging" },
        { from: "py", src: "raise ValueError(...)", kt: "require(...) { \"...\" }", note: "" },
        { from: "py", src: "with open(...) as f:", kt: "File(...).bufferedReader().use { f -> ... }", note: "" },
        { from: "py", src: "logging.warning(...)", kt: "log.warning(...)", note: "" }
    ],
    keywords: "require check error requireNotNull Nothing use AutoCloseable close try-with-resources with logging Logger precondition validation assert RAII resource cleanup"
});
