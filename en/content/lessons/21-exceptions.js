LESSONS.push({
    id: "exceptions",
    track: "oop",
    title: "Exceptions",
    lecture: "IIb",
    labs: "lab 3, lab 7",
    atom: ["Exceptions", "Exception Handling"],
    intro: "An exception interrupts the normal flow of a program when something goes wrong and travels up the calls until it meets a matching `catch`. The syntax is almost the same as in Java. The most important difference: Kotlin has no checked exceptions, so the compiler does not force you to catch them.",
    java: `// checked exception: inherits from Exception, not from RuntimeException
class InsufficientFundsException extends Exception {
    private final int missing;

    public InsufficientFundsException(int missing) {
        super("Missing " + missing + " EUR");
        this.missing = missing;
    }

    public int getMissing() { return missing; }
}

class Wallet {
    private int money;

    public Wallet(int money) {
        if (money < 0) throw new IllegalArgumentException("Negative balance: " + money);
        this.money = money;
    }

    public int getMoney() { return money; }

    // "throws" is mandatory for a checked exception
    public void pay(int amount) throws InsufficientFundsException {
        if (amount > money) throw new InsufficientFundsException(amount - money);
        money -= amount;
    }
}

public class Main {
    static int parsePrice(String text) {
        try {
            return Integer.parseInt(text);
        } catch (NumberFormatException e) {
            return 0;
        }
    }

    public static void main(String[] args) {
        Wallet w = new Wallet(100);
        try {
            w.pay(30);              // without try/catch the code does not compile
        } catch (InsufficientFundsException e) {
            throw new IllegalStateException(e);
        }
        System.out.println(w.getMoney());
        try {
            w.pay(200);
            System.out.println("you won't see this");
        } catch (InsufficientFundsException e) {
            System.out.println(e.getMessage() + " (missing = " + e.getMissing() + ")");
        } finally {
            System.out.println("finally always runs");
        }
        try {
            new Wallet(-5);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
        System.out.println(parsePrice("42") + parsePrice("abc"));
    }
}`,
    kt: `// Exceptions/Wallet.kt

class InsufficientFundsException(val missing: Int) :
    Exception("Missing $missing EUR")             // custom exception

class Wallet(var money: Int) {
    init {
        if (money < 0) throw IllegalArgumentException("Negative balance: $money")
    }

    fun pay(amount: Int) {                         // no "throws"
        if (amount > money) throw InsufficientFundsException(amount - money)
        money -= amount
    }
}

fun parsePrice(text: String): Int =
    try {                                          // try is an expression
        text.toInt()
    } catch (e: NumberFormatException) {
        0
    }

fun main() {
    val w = Wallet(100)
    w.pay(30)                                      // the compiler does not require try
    println(w.money)
    try {
        w.pay(200)
        println("you won't see this")
    } catch (e: InsufficientFundsException) {
        println("\${e.message} (missing = \${e.missing})")
    } finally {
        println("finally always runs")
    }
    try {
        Wallet(-5)
    } catch (e: IllegalArgumentException) {
        println(e.message)
    }
    println(parsePrice("42") + parsePrice("abc"))
}
/* Output:
70
Missing 130 EUR (missing = 130)
finally always runs
Negative balance: -5
42
*/`,
    changes: [
        "`throw IllegalArgumentException(\"...\")` is as in Java, just without `new`. It is often thrown in `init` when the constructor receives invalid data.",
        "Kotlin has no checked exceptions and no `throws` keyword. In Java, an exception that inherits from `Exception` (and not from `RuntimeException`) must be caught or declared in the method header.",
        "`try` is an expression: its value is the last expression of the `try` block or of the `catch` block.",
        "`finally` always runs, also after `return` and after an unhandled exception.",
        "A custom exception is a class that inherits from `Exception` or another exception. It can have additional properties, e.g. `missing`. Inheritance: lesson 27."
    ],
    traps: [
        { text: "`catch` blocks are checked in order. A `catch (e: Exception)` at the beginning catches everything, and the later blocks never run." },
        { text: "The lack of checked exceptions does not free you from thinking: describe in the documentation (`@throws` in KDoc) what a function may throw." },
        { text: "Do not use exceptions for ordinary control flow: instead of a `try` around `toInt()`, prefer `toIntOrNull()` with `?:` (the lesson “Null safety”)." }
    ],
    extras: [],
    exercise: {
        task: "Make `checkAge` throw an `IllegalArgumentException` with a message when the age is outside the range 0..150. In `main`, catch the exception and print its message.",
        expected: "20\nInvalid age: -3\nInvalid age: 200",
        starter: `// the function should throw IllegalArgumentException when the age is outside 0..150
fun checkAge(age: Int): Int {
    return age
}

fun main() {
    for (age in listOf(20, -3, 200)) {
        // call checkAge, and if there is an exception print its message
        println(checkAge(age))
    }
}`,
        solution: `fun checkAge(age: Int): Int {
    if (age !in 0..150) throw IllegalArgumentException("Invalid age: $age")
    return age
}

fun main() {
    for (age in listOf(20, -3, 200)) {
        try {
            println(checkAge(age))
        } catch (e: IllegalArgumentException) {
            println(e.message)
        }
    }
}`
    },
    cheats: [
        { from: "java", src: "throw new IllegalArgumentException(\"...\")", kt: "throw IllegalArgumentException(\"...\")", note: "" },
        { from: "java", src: "void pay() throws MyException", kt: "fun pay()", note: "no checked exceptions" },
        { from: "java", src: "class MyException extends Exception", kt: "class MyException(msg: String) : Exception(msg)", note: "" },
        { from: "java", src: "e.getMessage()", kt: "e.message", note: "type String?" },
        { from: "py", src: "raise ValueError(\"...\")", kt: "throw IllegalArgumentException(\"...\")", note: "" },
        { from: "py", src: "except ValueError as e:", kt: "catch (e: IllegalArgumentException)", note: "" }
    ],
    keywords: "exception throw throws try catch finally raise except checked error IllegalArgumentException"
});
