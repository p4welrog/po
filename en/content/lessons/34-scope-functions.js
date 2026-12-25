LESSONS.push({
    id: "scope-functions",
    track: "oop",
    title: "Scope functions",
    lecture: "VI",
    labs: "project",
    atom: ["Scope Functions"],
    intro: "Scope functions (`apply`, `also`, `let`, `run`, `with`) run a block of code in the context of one object. They let you configure an object in a single expression, add a side effect without a helper variable, or do something only when a value is not `null`. They differ in two things: what the object is called inside the block and what the whole expression returns.",
    java: `import java.util.ArrayList;
import java.util.List;

class Message {
    private String to = "";
    private String subject = "";
    private final List<String> lines = new ArrayList<>();

    public String getTo() { return to; }
    public void setTo(String to) { this.to = to; }
    public void setSubject(String subject) { this.subject = subject; }
    public List<String> getLines() { return lines; }
    public String render() {
        return "To: " + to + " | Subject: " + subject + " | " + String.join("; ", lines);
    }
}

public class Main {
    public static void main(String[] args) {
        Message msg = new Message();             // instead of apply: a variable and a series of calls
        msg.setTo("ala@uni.pl");
        msg.setSubject("Exam");
        msg.getLines().add("Date: Friday");
        msg.getLines().add("Room: 102");
        System.out.println("created a message to " + msg.getTo());

        int count = msg.getLines().size() + 2;
        System.out.println(count);

        System.out.println(msg.render().toUpperCase());

        String input = "  Ola.Kot@Uni.PL ";
        String email = input != null ? input.trim().toLowerCase() : "no address";
        System.out.println(email);

        String missing = null;
        System.out.println(missing != null ? missing.trim() : "no address");
    }
}`,
    kt: `// Scope/Message.kt

class Message {
    var to = ""
    var subject = ""
    val lines = mutableListOf<String>()
    fun render() = "To: $to | Subject: $subject | \${lines.joinToString("; ")}"
}

fun main() {
    val msg = Message().apply {              // this = the new object, returns the object
        to = "ala@uni.pl"
        subject = "Exam"
        lines += "Date: Friday"
        lines += "Room: 102"
    }.also { println("created a message to \${it.to}") }   // it = the object, returns the object

    val count = with(msg) { lines.size + 2 }  // this = msg, returns the result of the block
    println(count)

    val text = msg.run { render().uppercase() }   // like with, but called on the object
    println(text)

    val input: String? = "  Ola.Kot@Uni.PL "
    val email = input?.let { it.trim().lowercase() } ?: "no address"  // let: only when not null
    println(email)

    val missing: String? = null
    println(missing?.let { it.trim() } ?: "no address")
}
/* Output:
created a message to ala@uni.pl
4
TO: ALA@UNI.PL | SUBJECT: EXAM | DATE: FRIDAY; ROOM: 102
ola.kot@uni.pl
no address
*/`,
    changes: [
        "`apply { ... }`: in the block the object is `this` (you can write `to = ...` without the variable name), and the result is the object itself. Typical use: configuring a new object.",
        "`also { ... }`: the object is `it`, the result is the object. For side effects in a chain of calls: printing, logging, adding to a list.",
        "`let { ... }`: the object is `it`, the result is the value of the last expression in the block. Most often used with a safe call: `x?.let { ... }` runs the block only for an `x` other than `null`.",
        "`run { ... }`: the object is `this`, the result is the value of the block. `with(obj) { ... }` does the same, but you pass the object as an argument rather than before a dot.",
        "Summary: `this` and the object → `apply`; `it` and the object → `also`; `it` and the result → `let`; `this` and the result → `run` / `with`.",
        "Java has no equivalents: you configure an object with a series of calls on a variable, and check for `null` with an `if` or the `?:` operator with a condition."
    ],
    traps: [
        { text: "Nested `apply` and `with` blocks have several `this` objects at once. It is then easy to assign a property of the wrong object. When nesting, prefer `let` or `also` with a named parameter, e.g. `also { msg -> ... }`." },
        { text: "`apply` returns the object, while `run` returns the result of the block. `val n = list.apply { size }` is a list, not a number." },
        { text: "Kotlin's `with(obj) { ... }` has nothing to do with Python's `with open(...)`. The equivalent of the latter is `use` (lecture V)." },
        { text: "Scope functions are meant to shorten code, not to hide it. A long chain `?.let { ... }?.run { ... }?.also { ... }` can be less readable than a plain `if`." }
    ],
    extras: [

    ],
    exercise: {
        task: "Rewrite the creation of the pizza as a single expression: `Pizza().apply { ... }` sets the size and the toppings, and an added `.also { ... }` prints a message about the order.",
        expected: "Ordered: large\ncheese, mushrooms",
        starter: `class Pizza {
    var size = "medium"
    val toppings = mutableListOf<String>()
}

fun main() {
    // rewrite the creation of the pizza as one expression: Pizza().apply { ... }.also { ... }
    val pizza = Pizza()
    pizza.size = "large"
    pizza.toppings += "cheese"
    pizza.toppings += "mushrooms"
    println("Ordered: \${pizza.size}")

    println(pizza.toppings.joinToString())
}`,
        solution: `class Pizza {
    var size = "medium"
    val toppings = mutableListOf<String>()
}

fun main() {
    val pizza = Pizza().apply {
        size = "large"
        toppings += "cheese"
        toppings += "mushrooms"
    }.also { println("Ordered: \${it.size}") }

    println(pizza.toppings.joinToString())
}`
    },
    cheats: [
        { from: "java", src: "Obj o = new Obj(); o.setA(1); o.setB(2);", kt: "val o = Obj().apply { a = 1; b = 2 }", note: "" },
        { from: "java", src: "if (x != null) { use(x); }", kt: "x?.let { use(it) }", note: "" },
        { from: "java", src: "x != null ? f(x) : def", kt: "x?.let { f(it) } ?: def", note: "" },
        { from: "py", src: "obj.a = 1; obj.b = 2", kt: "obj.apply { a = 1; b = 2 }", note: "" },
        { from: "py", src: "if x is not None: f(x)", kt: "x?.let { f(it) }", note: "" }
    ],
    keywords: "scope functions apply also let run with this it configuring object null builder chain"
});
