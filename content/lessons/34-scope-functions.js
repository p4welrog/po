LESSONS.push({
    id: "scope-functions",
    track: "oop",
    title: "Funkcje zakresu",
    lecture: "VI",
    labs: "projekt",
    atom: ["Scope Functions"],
    intro: "Funkcje zakresu (`apply`, `also`, `let`, `run`, `with`) wykonują blok kodu w kontekście jednego obiektu. Pozwalają skonfigurować obiekt w jednym wyrażeniu, dopisać efekt uboczny bez zmiennej pomocniczej albo wykonać coś tylko wtedy, gdy wartość nie jest `null`. Różnią się dwoma rzeczami: jak w bloku nazywa się obiekt i co zwraca całe wyrażenie.",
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
        return "Do: " + to + " | Temat: " + subject + " | " + String.join("; ", lines);
    }
}

public class Main {
    public static void main(String[] args) {
        Message msg = new Message();             // zamiast apply: zmienna i seria wywołań
        msg.setTo("ala@uni.pl");
        msg.setSubject("Zaliczenie");
        msg.getLines().add("Termin: piątek");
        msg.getLines().add("Sala: 102");
        System.out.println("utworzono wiadomość do " + msg.getTo());

        int count = msg.getLines().size() + 2;
        System.out.println(count);

        System.out.println(msg.render().toUpperCase());

        String input = "  Ola.Kot@Uni.PL ";
        String email = input != null ? input.trim().toLowerCase() : "brak adresu";
        System.out.println(email);

        String missing = null;
        System.out.println(missing != null ? missing.trim() : "brak adresu");
    }
}`,
    kt: `// Zakres/Message.kt

class Message {
    var to = ""
    var subject = ""
    val lines = mutableListOf<String>()
    fun render() = "Do: $to | Temat: $subject | \${lines.joinToString("; ")}"
}

fun main() {
    val msg = Message().apply {              // this = nowy obiekt, zwraca obiekt
        to = "ala@uni.pl"
        subject = "Zaliczenie"
        lines += "Termin: piątek"
        lines += "Sala: 102"
    }.also { println("utworzono wiadomość do \${it.to}") }   // it = obiekt, zwraca obiekt

    val count = with(msg) { lines.size + 2 }  // this = msg, zwraca wynik bloku
    println(count)

    val text = msg.run { render().uppercase() }   // jak with, ale wołane na obiekcie
    println(text)

    val input: String? = "  Ola.Kot@Uni.PL "
    val email = input?.let { it.trim().lowercase() } ?: "brak adresu"  // let: tylko gdy nie null
    println(email)

    val missing: String? = null
    println(missing?.let { it.trim() } ?: "brak adresu")
}
/* Output:
utworzono wiadomość do ala@uni.pl
4
DO: ALA@UNI.PL | TEMAT: ZALICZENIE | TERMIN: PIĄTEK; SALA: 102
ola.kot@uni.pl
brak adresu
*/`,
    changes: [
        "`apply { ... }`: w bloku obiekt to `this` (można pisać `to = ...` bez nazwy zmiennej), a wynikiem jest sam obiekt. Typowe użycie: konfiguracja nowego obiektu.",
        "`also { ... }`: obiekt to `it`, wynikiem jest obiekt. Do efektów ubocznych w łańcuchu wywołań: wypisania, zalogowania, dodania do listy.",
        "`let { ... }`: obiekt to `it`, wynikiem jest wartość ostatniego wyrażenia w bloku. Najczęściej z bezpiecznym wywołaniem: `x?.let { ... }` wykona blok tylko dla `x` różnego od `null`.",
        "`run { ... }`: obiekt to `this`, wynikiem jest wartość bloku. `with(obiekt) { ... }` robi to samo, ale obiekt podaje się jako argument, a nie przed kropką.",
        "Podsumowanie: `this` i obiekt → `apply`; `it` i obiekt → `also`; `it` i wynik → `let`; `this` i wynik → `run` / `with`.",
        "Java nie ma odpowiedników: obiekt konfiguruje się serią wywołań na zmiennej, a `null` sprawdza się przez `if` albo operator `?:` z warunkiem."
    ],
    traps: [
        { text: "Zagnieżdżone `apply` i `with` mają kilka `this` naraz. Łatwo wtedy przypisać właściwość nie temu obiektowi. Przy zagnieżdżaniu lepiej użyć `let` lub `also` z nazwanym parametrem, np. `also { msg -> ... }`." },
        { text: "`apply` zwraca obiekt, a `run` wynik bloku. `val n = list.apply { size }` to lista, a nie liczba." },
        { text: "Kotlinowe `with(obiekt) { ... }` nie ma nic wspólnego z Pythonowym `with open(...)`. Odpowiednikiem tego drugiego jest `use` (wykład V)." },
        { text: "Funkcje zakresu mają skracać kod, a nie go ukrywać. Długi łańcuch `?.let { ... }?.run { ... }?.also { ... }` bywa mniej czytelny niż zwykły `if`." }
    ],
    extras: [

    ],
    exercise: {
        task: "Przepisz tworzenie pizzy na jedno wyrażenie: `Pizza().apply { ... }` ustawia rozmiar i dodatki, a dopisane `.also { ... }` wypisuje komunikat o zamówieniu.",
        expected: "Zamówiono: duża\nser, pieczarki",
        starter: `class Pizza {
    var size = "średnia"
    val toppings = mutableListOf<String>()
}

fun main() {
    // przepisz tworzenie pizzy na jedno wyrażenie: Pizza().apply { ... }.also { ... }
    val pizza = Pizza()
    pizza.size = "duża"
    pizza.toppings += "ser"
    pizza.toppings += "pieczarki"
    println("Zamówiono: \${pizza.size}")

    println(pizza.toppings.joinToString())
}`,
        solution: `class Pizza {
    var size = "średnia"
    val toppings = mutableListOf<String>()
}

fun main() {
    val pizza = Pizza().apply {
        size = "duża"
        toppings += "ser"
        toppings += "pieczarki"
    }.also { println("Zamówiono: \${it.size}") }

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
    keywords: "funkcje zakresu scope functions apply also let run with this it konfiguracja obiektu null builder łańcuch"
});
