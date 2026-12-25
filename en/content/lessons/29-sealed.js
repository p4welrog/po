LESSONS.push({
    id: "sealed",
    track: "oop",
    title: "Sealed classes",
    lecture: "IVb",
    labs: "lab 9",
    atom: ["Sealed Classes", "Type Checking", "Downcasting"],
    intro: "Sometimes you know in advance what all the varieties of something are: a payment is cash, a card or a transfer. A sealed class (`sealed`) closes the list of subclasses, and a `when` with `is` can handle them without `else`. After a type check, the compiler itself treats the variable as the subclass.",
    java: `import java.util.List;

// Java 17+: sealed + permits, Java 21+: switch with patterns
sealed abstract class Payment permits Cash, Card, Transfer {
    private final int amount;
    protected Payment(int amount) { this.amount = amount; }
    public int getAmount() { return amount; }
}

final class Cash extends Payment {
    public Cash(int amount) { super(amount); }
}

final class Card extends Payment {
    private final String number;
    public Card(int amount, String number) { super(amount); this.number = number; }
    public String getNumber() { return number; }
}

final class Transfer extends Payment {
    private final int days;
    public Transfer(int amount, int days) { super(amount); this.days = days; }
    public int getDays() { return days; }
}

public class Main {
    static String describe(Payment p) {
        return switch (p) {
            case Cash c -> "cash: " + c.getAmount() + " EUR";
            case Card c -> "card **" + c.getNumber().substring(c.getNumber().length() - 4)
                + ": " + c.getAmount() + " EUR";
            case Transfer t -> "transfer (" + t.getDays() + " days): " + t.getAmount() + " EUR";
        };
    }

    static int fee(Payment p) {
        if (p instanceof Card c) return c.getAmount() / 100;   // a new variable c
        return 0;
    }

    public static void main(String[] args) {
        List<Payment> payments = List.of(
            new Cash(50), new Card(200, "1234567812345678"), new Transfer(1000, 2));
        for (Payment p : payments) System.out.println(describe(p));
        int sum = 0;
        for (Payment p : payments) sum += fee(p);
        System.out.println(sum);

        Card card = payments.get(1) instanceof Card c ? c : null;
        System.out.println(card != null ? card.getNumber().length() : null);
        System.out.println(payments.get(0) instanceof Card c ? c.getNumber() : null);
    }
}`,
    kt: `// Sealed/Payment.kt

sealed class Payment(val amount: Int)
class Cash(amount: Int) : Payment(amount)
class Card(amount: Int, val number: String) : Payment(amount)
class Transfer(amount: Int, val days: Int) : Payment(amount)

fun describe(p: Payment): String = when (p) {
    is Cash -> "cash: \${p.amount} EUR"
    is Card -> "card **\${p.number.takeLast(4)}: \${p.amount} EUR"   // here p is a Card
    is Transfer -> "transfer (\${p.days} days): \${p.amount} EUR"
}   // no else: the compiler knows all the subclasses

fun fee(p: Payment): Int {
    if (p is Card) return p.amount / 100        // smart cast in an if
    return 0
}

fun main() {
    val payments = listOf(Cash(50), Card(200, "1234567812345678"), Transfer(1000, 2))
    for (p in payments) println(describe(p))
    println(payments.sumOf { fee(it) })

    val card = payments[1] as? Card              // safe downcast
    println(card?.number?.length)
    println((payments[0] as? Card)?.number)      // not a card: null
}
/* Output:
cash: 50 EUR
card **5678: 200 EUR
transfer (2 days): 1000 EUR
2
16
null
*/`,
    changes: [
        "A `sealed class` has a known list of direct subclasses (the same package and module). In Java 17+ it corresponds to `sealed ... permits`.",
        "A `when` with `is` over a sealed class does not need `else`. When you add a new subclass, the compiler shows every incomplete `when`.",
        "Smart cast: after `is Card` the variable `p` has the type `Card` without explicit casting. In Java 16+ `instanceof Card c` introduces a new variable `c`.",
        "`is` corresponds to `instanceof`, and `!is` is the negation.",
        "`as` casts down and throws a `ClassCastException` on failure. `as?` gives `null` instead of an exception."
    ],
    traps: [
        { text: "Smart casts do not work for `var` properties (one could change between the check and the use). Copy it to a local `val` first." },
        { text: "An `else` in a `when` over a sealed class switches the protection off: a new subclass will end up in `else` without any warning." },
        { text: "A long chain `if (x is A) … else if (x is B) …` over an ordinary, open hierarchy usually means that a polymorphic method is missing (lesson 27)." }
    ],
    extras: [],
    exercise: {
        task: "Add the subclasses `Move(steps)`, `Turn(degrees)` and `Stop` of the sealed class `Command`, and a function `execute` that returns a description of the command. Use `when` with `is` and no `else`.",
        expected: "forward by 3\nturning by 90°\nforward by 1\nstop",
        starter: `sealed class Command
// add the subclasses: Move(steps: Int), Turn(degrees: Int), Stop

fun execute(c: Command): String = TODO()   // use when with is, no else

fun main() {
    val program = listOf(Move(3), Turn(90), Move(1), Stop())
    for (c in program) println(execute(c))
}`,
        solution: `sealed class Command
class Move(val steps: Int) : Command()
class Turn(val degrees: Int) : Command()
class Stop : Command()

fun execute(c: Command): String = when (c) {
    is Move -> "forward by \${c.steps}"
    is Turn -> "turning by \${c.degrees}°"
    is Stop -> "stop"
}

fun main() {
    val program = listOf(Move(3), Turn(90), Move(1), Stop())
    for (c in program) println(execute(c))
}`
    },
    cheats: [
        { from: "java", src: "sealed class A permits B, C", kt: "sealed class A", note: "subclasses in the same package" },
        { from: "java", src: "x instanceof Card", kt: "x is Card", note: "" },
        { from: "java", src: "if (x instanceof Card c) c.getNumber()", kt: "if (x is Card) x.number", note: "smart cast" },
        { from: "java", src: "(Card) x", kt: "x as Card", note: "" },
        { from: "java", src: "x instanceof Card c ? c : null", kt: "x as? Card", note: "" },
        { from: "py", src: "isinstance(x, Card)", kt: "x is Card", note: "" }
    ],
    keywords: "sealed is as as? instanceof smart cast downcasting type checking when isinstance"
});
